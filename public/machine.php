<?php
// Machinepagina met eigen titel, foto en prijs, leesbaar zonder JavaScript
// (Google, WhatsApp-voorbeeld, AI-assistenten). De website zelf neemt het daarna over.
require __DIR__ . '/supabase.inc.php';

$page = file_get_contents(__DIR__ . '/app.html');
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');

$id = $_GET['id'] ?? '';
$rows = preg_match('/^[0-9a-f-]{36}$/i', $id) ? aanbod("id=eq.$id&select=*") : [];
if ($rows === null) { echo $page; exit; }            // database even niet bereikbaar
if (!$rows || !zichtbaar($rows[0])) { http_response_code(404); echo $page; exit; }

$m = $rows[0];
$e = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8');
$car = ($m['category'] ?? '') === 'Auto';
$name = trim("{$m['brand']} {$m['model']} {$m['year']}");
$usage = number_format((float) $m['hours'], 0, ',', '.') . ($car ? ' km' : ' uur');
$onRequest = !empty($m['price_on_request']) || empty($m['price']);
$price = $onRequest ? 'Prijs op aanvraag'
    : trim('€ ' . number_format((float) $m['price'], 0, ',', '.') . ' ' . ($m['vat_note'] ?? ''));
$title = "$name te koop in Herpt | VOF van Bladel";
$desc = "$name, $usage. $price. Bij VOF van Bladel in Herpt.";
$url = SITE . "/machines/$id";
$image = $m['image_url'] ?: SITE . '/images/delen.jpg';
if ($image[0] === '/') $image = SITE . $image;

$data = ['@context' => 'https://schema.org', '@type' => $car ? 'Car' : 'Product', 'name' => $m['title'],
    'brand' => ['@type' => 'Brand', 'name' => $m['brand']], 'model' => $m['model'], 'image' => $image];
if (!empty($m['description'])) $data['description'] = $m['description'];
if (!$onRequest) $data['offers'] = ['@type' => 'Offer', 'price' => (float) $m['price'], 'priceCurrency' => 'EUR',
    'availability' => 'https://schema.org/' . (!empty($m['is_sold']) ? 'SoldOut' : 'InStock'), 'url' => $url];

$head = "<title data-rh=\"true\">{$e($title)}</title>"
    . "<meta data-rh=\"true\" name=\"description\" content=\"{$e($desc)}\">"
    . "<link data-rh=\"true\" rel=\"canonical\" href=\"{$e($url)}\">"
    . "<meta data-rh=\"true\" property=\"og:title\" content=\"{$e($title)}\">"
    . "<meta data-rh=\"true\" property=\"og:description\" content=\"{$e($desc)}\">"
    . "<meta property=\"og:image\" content=\"{$e($image)}\">"
    . "<script type=\"application/ld+json\">" . json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP) . '</script>';

$body = "<main><h1>{$e($m['title'])}</h1><p>{$e($price)}</p><p>{$e("$name, $usage")}</p>"
    . '<p>' . nl2br($e($m['description'] ?? '')) . '</p><p><a href="/tractoren-te-koop">Bekijk het aanbod</a></p></main>';

// Standaardtitel, -omschrijving en -afbeelding vervangen
$page = preg_replace('~<title>.*?</title>|<meta\s+(name="(description|twitter:[a-z]+)"|property="og:(title|description|type|url|image|image:width|image:height)")[^>]*?/>~s', '', $page);
$page = str_replace('</head>', "$head</head>", $page);
echo str_replace('<div id="root"></div>', "<div id=\"root\">$body</div>", $page);
