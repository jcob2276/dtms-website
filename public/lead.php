<?php
// Przyjmuje zgłoszenie z /zapis/: zapisuje kopię poza katalogiem WWW i wysyła e-mail.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const TO = 'fhudtms@poczta.fm';
const FROM = 'formularz@szkoleniadtms.pl';
const LABELS = [
    'sprzet' => ['wozek' => 'Wózek widłowy I/II WJO', 'podest' => 'Podest ruchomy', 'zuraw' => 'Żuraw / HDS', 'suwnica' => 'Suwnica', 'gazy' => 'Napełnianie gazów', 'nie-wiem' => 'Nie wie'],
];

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

function clean($value, int $max): string
{
    $text = is_string($value) ? trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value)) : '';
    return function_exists('mb_substr') ? mb_substr($text, 0, $max) : substr($text, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(405, ['ok' => false]);
}
$input = json_decode((string) file_get_contents('php://input', false, null, 0, 4096), true);
if (!is_array($input)) respond(400, ['ok' => false]);
if (!empty($input['www'])) respond(200, ['ok' => true]);

$lead = [];
foreach (LABELS as $key => $options) {
    $value = $input[$key] ?? '';
    if (!is_string($value) || !isset($options[$value])) respond(400, ['ok' => false]);
    $lead[$key] = $value;
}
$name = clean($input['imie'] ?? '', 60);
$phone = preg_replace('/[^0-9+]/', '', clean($input['telefon'] ?? '', 20));
if ($name === '' || !preg_match('/^\+?[0-9]{9,15}$/', $phone) || ($input['pelnoletni'] ?? '') !== 'tak') {
    respond(400, ['ok' => false]);
}

// Najwyżej 5 zgłoszeń na godzinę z jednego adresu.
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
$bucket = sys_get_temp_dir() . '/dtms-lead-' . hash('sha256', $ip . date('YmdH'));
$hits = (int) @file_get_contents($bucket);
if ($hits >= 5) respond(429, ['ok' => false]);
@file_put_contents($bucket, (string) ($hits + 1), LOCK_EX);

$row = [date('Y-m-d H:i'), $name, $phone];
foreach (LABELS as $key => $options) $row[] = $options[$lead[$key]];
$row[] = clean($input['reklama'] ?? '', 80);

$dir = dirname($_SERVER['DOCUMENT_ROOT']) . '/dtms-leady';
if ((is_dir($dir) || @mkdir($dir, 0700)) && ($file = @fopen($dir . '/leady.csv', 'a'))) {
    flock($file, LOCK_EX);
    // Apostrof blokuje wykonanie formuł po otwarciu w Excelu.
    fputcsv($file, array_map(fn($v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v, $row), ';', '"', '');
    fclose($file);
}

$subject = sprintf('Oddzwoń: %s, %s', $name, $phone);
$body = "Zadzwoń: $phone\nImię: $name\n\n"
    . 'Sprzęt: ' . LABELS['sprzet'][$lead['sprzet']] . "\n"
    . 'Reklama: ' . end($row) . "\n";
$sent = mail(
    TO,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    "From: DTMS formularz <" . FROM . ">\r\nContent-Type: text/plain; charset=utf-8"
);

if (!$sent) respond(500, ['ok' => false]);
respond(200, ['ok' => true]);
