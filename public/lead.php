<?php
// Softlogic Energy website: receives the enquiry form and emails it to the sales inbox.
// The form still opens WhatsApp or email for the visitor; this copy means an enquiry is not
// lost if they do not press send there. Nothing is stored on the server.
//
// Optional: lead-config.php beside this file also creates the lead in the CRM.
// See lead-config.sample.php for the steps.

const LEAD_TO = 'info@softlogicenergy.lk';
const LEAD_FROM = 'website@softlogicenergy.lk';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function done(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }

// lead.php?check=1 reports whether the pieces are in place. It creates nothing and shows no enquiry details.
$statusFile = sys_get_temp_dir() . '/sle-lead-status-' . substr(hash('sha256', __DIR__), 0, 16);
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET' && isset($_GET['check'])) {
  $cfg = is_file(__DIR__ . '/lead-config.php') ? @include __DIR__ . '/lead-config.php' : null;
  $ready = is_array($cfg) && !empty($cfg['webform_url']) && !empty($cfg['publicid']) && strpos($cfg['publicid'], 'PASTE') === false;
  $reach = null; $http = null;
  if ($ready && function_exists('curl_init')) {
    $ch = curl_init($cfg['webform_url']);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_NOBODY => false]);
    curl_exec($ch);
    $http = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $reach = curl_errno($ch) ? curl_error($ch) : true;
    curl_close($ch);
  }
  done(200, [
    'mail_function' => function_exists('mail'), 'curl' => function_exists('curl_init'),
    'config_file' => is_file(__DIR__ . '/lead-config.php'), 'config_filled_in' => $ready,
    'crm_reachable' => $reach, 'crm_http' => $http,
    'last_enquiry' => json_decode((string) @file_get_contents($statusFile), true),
  ]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, ['ok' => false, 'error' => 'method']);

// Only accept the form when it is sent from this website.
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = parse_url($origin, PHP_URL_HOST) ?: '';
$self = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
if ($host === '' || strcasecmp(preg_replace('/^www\./i', '', $host), preg_replace('/^www\./i', '', $self)) !== 0) done(403, ['ok' => false, 'error' => 'origin']);

// One line of plain text per field: no control characters, limited length.
function field(string $key, int $max): string {
  $v = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
  $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
  if ($key !== 'message') $v = preg_replace('/\s+/u', ' ', $v) ?? '';
  return mb_substr(trim($v), 0, $max);
}

// A hidden field people never see. Anything in it means a bot filled the form.
if (field('website', 200) !== '') done(200, ['ok' => true]);

$lead = [
  'name' => field('name', 100), 'phone' => field('phone', 40), 'city' => field('city', 80),
  'type' => field('type', 60), 'system' => field('system', 80), 'bill' => field('bill', 12),
  'message' => field('message', 1500), 'page' => field('page', 200), 'lang' => field('lang', 5),
];
if ($lead['name'] === '' || $lead['city'] === '' || !preg_match('/^[0-9+() \-]{7,20}$/', $lead['phone'])) done(422, ['ok' => false, 'error' => 'fields']);
if ($lead['bill'] !== '' && !ctype_digit($lead['bill'])) $lead['bill'] = '';

// At most five enquiries from one address in ten minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$gate = sys_get_temp_dir() . '/sle-lead-' . hash('sha256', $ip);
$now = time();
$hits = array_filter(array_map('intval', @file($gate, FILE_IGNORE_NEW_LINES) ?: []), fn ($t) => $t > $now - 600);
if (count($hits) >= 5) done(429, ['ok' => false, 'error' => 'rate']);
$hits[] = $now;
@file_put_contents($gate, implode("\n", $hits), LOCK_EX);

// The same person pressing send again within ten minutes (a double click, or both buttons)
// is one enquiry: no second email, CRM lead or customer message.
$seen = sys_get_temp_dir() . '/sle-lead-seen-' . hash('sha256', __DIR__ . '|' . mb_strtolower($lead['name']) . '|' . preg_replace('/\D/', '', $lead['phone']));
if (is_file($seen) && filemtime($seen) > $now - 600) done(200, ['ok' => true]);
@touch($seen);

$lines = [
  'New enquiry from the website',
  '',
  'Name:          ' . $lead['name'],
  'Phone:         ' . $lead['phone'],
  'City:          ' . $lead['city'],
  'Property:      ' . $lead['type'],
  'Interested in: ' . $lead['system'],
  'Monthly bill:  ' . ($lead['bill'] !== '' ? 'Rs. ' . number_format((int) $lead['bill']) : 'not given'),
  'Note:          ' . ($lead['message'] !== '' ? $lead['message'] : 'none'),
  '',
  'Sent from:     ' . ($lead['page'] ?: 'unknown page') . ($lead['lang'] ? ' (' . $lead['lang'] . ')' : ''),
  'Time:          ' . gmdate('Y-m-d H:i') . ' UTC',
  '',
  'The visitor was also offered WhatsApp or email to send this themselves, so you may receive it twice.',
];
$subject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . $lead['name'] . ', ' . $lead['city']) . '?=';
$headers = ['From: Softlogic Energy website <' . LEAD_FROM . '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit'];
$mailed = @mail(LEAD_TO, $subject, implode("\r\n", $lines), implode("\r\n", $headers));

// Optional: create the lead in the CRM through a Vtiger webform (see lead-config.sample.php).
$crm = null;
$cfgFile = __DIR__ . '/lead-config.php';
if (is_file($cfgFile) && function_exists('curl_init')) {
  $cfg = include $cfgFile;
  if (is_array($cfg) && !empty($cfg['webform_url']) && !empty($cfg['publicid']) && strpos($cfg['publicid'], 'PASTE') === false) {
    $langs = ['en' => 'English', 'si' => 'Sinhala', 'ta' => 'Tamil'];
    $note = array_filter([
      'Website enquiry',
      $lead['type'] !== '' ? 'Property: ' . $lead['type'] : '',
      $lead['system'] !== '' ? 'Interested in: ' . $lead['system'] : '',
      $lead['bill'] !== '' ? 'Monthly bill: Rs. ' . number_format((int) $lead['bill']) : '',
      $lead['message'] !== '' ? 'Note: ' . $lead['message'] : '',
      'Sent from: ' . ($lead['page'] ?: 'unknown page'),
    ]);
    $ch = curl_init($cfg['webform_url']);
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_FOLLOWLOCATION => false,
      CURLOPT_POSTFIELDS => http_build_query([
        'publicid' => $cfg['publicid'], 'name' => $cfg['name'] ?? '',
        'lastname' => $lead['name'], 'mobile' => $lead['phone'], 'city' => $lead['city'],
        'description' => implode("\n", $note), 'leadsource' => 'Web Site',
        'cf_sl_lang' => $langs[$lead['lang']] ?? 'English',
      ])]);
    $out = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    // Vtiger answers with JSON, or with a redirect when the webform has a return URL.
    $crmNote = curl_errno($ch) ? curl_error($ch) : mb_substr(trim(strip_tags((string) $out)), 0, 160);
    $crm = !curl_errno($ch) && $code < 400 && !(is_string($out) && strpos($out, '"success":false') !== false);
    curl_close($ch);
    if (!$crm) error_log('lead.php: the CRM webform did not accept an enquiry (HTTP ' . $code . ')');
  }
}

@file_put_contents($statusFile, json_encode(['time_utc' => gmdate('Y-m-d H:i'), 'email_accepted' => (bool) $mailed, 'crm_accepted' => $crm, 'crm_http' => $code ?? null, 'crm_reply' => $crm === false ? ($crmNote ?? null) : null]), LOCK_EX);

done($mailed || $crm ? 200 : 502, ['ok' => (bool) ($mailed || $crm)]);
