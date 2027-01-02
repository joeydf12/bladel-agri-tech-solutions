<?php
// Sitemap met daarin ook alle machines die nu online staan.
require __DIR__ . '/supabase.inc.php';
header('Content-Type: application/xml; charset=utf-8');

$xml = file_get_contents(__DIR__ . '/sitemap.xml');
$urls = '';
foreach (aanbod('select=id,is_sold,sold_at') ?? [] as $m) {
    if (zichtbaar($m)) $urls .= '  <url><loc>' . SITE . '/machines/' . htmlspecialchars($m['id']) . "</loc></url>\n";
}
echo str_replace('</urlset>', $urls . '</urlset>', $xml);
