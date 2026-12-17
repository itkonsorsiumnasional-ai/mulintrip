<?php
/*
 * Mulintrip - Penerbit satu klik.
 * Unggah file ini SEKALI ke folder public_html (satu folder dengan index.html).
 * Panel admin mengirim data ke sini, lalu file admin-data.js ditulis otomatis.
 *
 * Keamanan: butuh "kunci terbit" (disimpan di sini hanya sebagai hash), dibatasi
 * 5 kali salah per 15 menit, data divalidasi, dan yang ditulis hanya JSON (bukan kode bebas).
 */
declare(strict_types=1);

const KEY_HASH  = '5cfa420884359701beb72e9309db2bc3a16cabbc45031c139617bf22742281f1';
const MAX_BYTES = 14 * 1024 * 1024;
const MAX_FAILS = 5;
const LOCK_SEC  = 900;
const KEEP      = 20;
const DATA_FILE = 'admin-data.js';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function out(int $code, array $a): void {
    http_response_code($code);
    echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function bad(string $m): void { out(422, ['ok' => false, 'error' => $m]); }

$root = __DIR__;
$priv = $root . '/.mulintrip';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    out(200, ['ok' => true, 'service' => 'mulintrip-publish', 'writable' => is_writable($root)]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'Metode tidak diizinkan.']);

/* Hanya dari website sendiri, dan hanya JSON */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $oh = (string) parse_url($origin, PHP_URL_HOST);
    $hh = strtolower(explode(':', (string) ($_SERVER['HTTP_HOST'] ?? ''))[0]);
    if (strtolower($oh) !== $hh) out(403, ['ok' => false, 'error' => 'Asal permintaan tidak diizinkan.']);
}
if (stripos((string) ($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') !== 0) out(415, ['ok' => false, 'error' => 'Format harus JSON.']);
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BYTES) out(413, ['ok' => false, 'error' => 'Data terlalu besar. Kurangi jumlah atau ukuran foto.']);
$body = file_get_contents('php://input', false, null, 0, MAX_BYTES + 1);
if ($body === false || strlen($body) > MAX_BYTES) out(413, ['ok' => false, 'error' => 'Data terlalu besar. Kurangi jumlah atau ukuran foto.']);

/* Folder privat (kunci percobaan, cadangan) */
if (!is_dir($priv) && !@mkdir($priv, 0755, true)) out(500, ['ok' => false, 'error' => 'Folder tidak bisa dibuat. Periksa izin folder public_html di Hostinger.']);
@file_put_contents($priv . '/.htaccess', "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
@file_put_contents($priv . '/index.html', '');

/* Pembatas percobaan salah (per IP dan global) */
$fh = @fopen($priv . '/state.json', 'c+');
if (!$fh) out(500, ['ok' => false, 'error' => 'Tidak bisa menulis di folder website. Periksa izin folder.']);
flock($fh, LOCK_EX);
$raw = stream_get_contents($fh);
$st = json_decode($raw ?: '{}', true);
if (!is_array($st)) $st = [];
$save = function () use (&$st, $fh): void { ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($st)); fflush($fh); };
$now = time();
$ipk = substr(hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 16);
foreach (($st['ip'] ?? []) as $k => $e) { if (($e['u'] ?? 0) < $now && ($e['f'] ?? 0) === 0) unset($st['ip'][$k]); }
$e = $st['ip'][$ipk] ?? ['f' => 0, 'u' => 0];
$g = $st['g'] ?? ['f' => 0, 'w' => $now, 'u' => 0];
if (($e['u'] ?? 0) > $now || ($g['u'] ?? 0) > $now) {
    $wait = (int) ceil((max($e['u'] ?? 0, $g['u'] ?? 0) - $now) / 60);
    flock($fh, LOCK_UN); fclose($fh);
    out(429, ['ok' => false, 'error' => "Terlalu banyak percobaan salah. Coba lagi dalam $wait menit."]);
}

$in = json_decode($body);
$key = is_object($in) && isset($in->key) && is_string($in->key) ? trim($in->key) : '';
if (!hash_equals(KEY_HASH, hash('sha256', $key))) {
    $e['f'] = ($e['f'] ?? 0) + 1;
    if ($e['f'] >= MAX_FAILS) { $e = ['f' => 0, 'u' => $now + LOCK_SEC]; }
    if ($now - ($g['w'] ?? $now) > 3600) $g = ['f' => 0, 'w' => $now, 'u' => 0];
    $g['f'] = ($g['f'] ?? 0) + 1;
    if ($g['f'] >= 30) { $g['f'] = 0; $g['u'] = $now + LOCK_SEC; }
    $st['ip'][$ipk] = $e; $st['g'] = $g; $save();
    flock($fh, LOCK_UN); fclose($fh);
    usleep(500000);
    $left = $e['u'] > $now ? 0 : max(0, MAX_FAILS - $e['f']);
    out(401, ['ok' => false, 'error' => $left > 0 ? "Kunci terbit salah. Sisa percobaan: $left." : 'Kunci terbit salah. Akses dikunci 15 menit.']);
}
unset($st['ip'][$ipk]); $save();
flock($fh, LOCK_UN); fclose($fh);

/* Validasi data */
$d = $in->data ?? null;
if (!is_object($d)) bad('Data tidak ditemukan.');
if (!isset($d->site) || !is_object($d->site)) bad('Data tidak lengkap: pengaturan umum.');
if (!isset($d->packages) || !is_array($d->packages)) bad('Data tidak lengkap: paket.');
if (!isset($d->docs) || !is_array($d->docs)) bad('Data tidak lengkap: dokumentasi.');
if (!isset($d->text) || (!is_object($d->text) && !(is_array($d->text) && !$d->text))) $d->text = new stdClass();
if (is_array($d->text)) $d->text = new stdClass();
if (count($d->packages) > 300 || count($d->docs) > 1000) bad('Terlalu banyak data.');
$slugs = [];
foreach ($d->packages as $i => $p) {
    if (!is_object($p) || !isset($p->slug, $p->name) || !is_string($p->slug) || !is_string($p->name)) bad('Paket #' . ($i + 1) . ' tidak valid.');
    if (!preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/', $p->slug)) bad('Alamat paket "' . $p->name . '" tidak valid.');
    if (isset($slugs[$p->slug])) bad('Alamat paket "' . $p->slug . '" dipakai dua kali.');
    $slugs[$p->slug] = 1;
    foreach (['items', 'included', 'excluded', 'terms'] as $f) { if (!isset($p->$f) || !is_array($p->$f)) bad('Paket "' . $p->name . '" tidak lengkap (' . $f . ').'); }
}
foreach ($d->docs as $x) { if (!is_object($x) || !isset($x->src) || !is_string($x->src)) bad('Data foto dokumentasi tidak valid.'); }

/* Tulis (hanya JSON yang dikodekan ulang, bukan kode dari pengirim) */
$stamp = date('YmdHis') . '-' . bin2hex(random_bytes(3));
$js = '/* Diterbitkan lewat Panel Admin Mulintrip - v:' . $stamp . ' */' . "\n"
    . 'window.ADMIN_DATA = ' . json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) . ";\n";
$target = $root . '/' . DATA_FILE;
$backup = null;
if (is_file($target)) {
    @mkdir($priv . '/backup', 0755, true);
    $backup = 'admin-data-' . date('Ymd-His') . '.js';
    if (!@copy($target, $priv . '/backup/' . $backup)) $backup = null;
    $olds = glob($priv . '/backup/admin-data-*.js') ?: [];
    sort($olds);
    while (count($olds) > KEEP) @unlink(array_shift($olds));
}
$tmp = $target . '.tmp';
if (@file_put_contents($tmp, $js, LOCK_EX) === false) out(500, ['ok' => false, 'error' => 'Tidak bisa menulis admin-data.js. Periksa izin folder public_html (755).']);
if (!@rename($tmp, $target)) { @unlink($tmp); out(500, ['ok' => false, 'error' => 'Gagal mengganti admin-data.js. Periksa izin folder.']); }
if (function_exists('opcache_invalidate')) @opcache_invalidate($target, true);

/* Pastikan admin-data.js selalu dimuat ulang oleh pengunjung (tidak tertahan cache) */
$cacheRule = false;
$ht = $root . '/.htaccess';
$cur = is_file($ht) ? (string) @file_get_contents($ht) : '';
if (strpos($cur, '# BEGIN Mulintrip') === false) {
    $blk = "\n# BEGIN Mulintrip\n<IfModule mod_headers.c>\n<FilesMatch \"^admin-data\\.js$\">\nHeader set Cache-Control \"no-cache, must-revalidate\"\n</FilesMatch>\n</IfModule>\n# END Mulintrip\n";
    $cacheRule = @file_put_contents($ht, $cur . $blk, LOCK_EX) !== false;
} else { $cacheRule = true; }

out(200, ['ok' => true, 'stamp' => $stamp, 'bytes' => strlen($js), 'backup' => $backup, 'cacheRule' => $cacheRule, 'time' => date('c')]);
