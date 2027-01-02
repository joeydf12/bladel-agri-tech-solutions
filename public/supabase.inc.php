<?php
// Openbare (alleen-lezen) sleutel, dezelfde als in de website zelf.
const SITE = 'https://www.vofvanbladel.nl';

/** Haalt rijen op uit het aanbod; null als de database niet bereikbaar is. */
function aanbod(string $query): ?array {
    $base = getenv('VOF_API') ?: 'https://ycnhujswvtyoldnqesig.supabase.co';
    $key = 'sb_publishable_0bmqQQLXlfEDmf7wL7oGIg_IwvXNGkl';
    $url = "$base/rest/v1/tractors?is_available=eq.true&$query";
    $headers = ["apikey: $key", "Authorization: Bearer $key"];
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_TIMEOUT => 4]);
        $body = curl_exec($c);
        if (curl_getinfo($c, CURLINFO_HTTP_CODE) !== 200) return null;
    } else {
        $body = @file_get_contents($url, false, stream_context_create(['http' => ['header' => $headers, 'timeout' => 4]]));
    }
    $rows = $body === false ? null : json_decode($body, true);
    return is_array($rows) ? $rows : null;
}

/** Verkochte machines blijven 4 weken staan, net als op de website. */
function zichtbaar(array $m): bool {
    return empty($m['is_sold']) || empty($m['sold_at']) || time() - strtotime($m['sold_at']) < 28 * 86400;
}
