<?php
include 'db.php';

$useRedis = false;
$redis = null;
$cacheKey = 'calendar_orders';
$cacheExpiry = 3600; 

if (class_exists('Redis')) {
    try {
        $redisClass = 'Redis';
        $redis = new $redisClass();
        $redis->connect('127.0.0.1', 6379, 2.5);
        $useRedis = true;
    } catch (Exception $e) {
        $useRedis = false;
    }
}

if ($useRedis) {
    $cachedData = $redis->get($cacheKey);
    if ($cachedData !== false) {
        header('Content-Type: application/json');
        header('X-Cache: HIT');
        echo $cachedData;
        exit;
    }
}

$sql = "
SELECT
    o.OrderID,
    c.CompanyName,
    DATE_FORMAT(o.OrderDate, '%Y-%m-%d') AS order_date,
    SUM(od.UnitPrice * od.Quantity * (1 - od.Discount)) AS total_value
FROM orders o
JOIN customers c ON o.CustomerID = c.CustomerID
JOIN order_details od ON o.OrderID = od.OrderID
GROUP BY o.OrderID, c.CompanyName, order_date
ORDER BY o.OrderDate ASC";

$result = $conn->query($sql);

$events = [];
while ($row = $result->fetch_assoc()) {
    $events[] = [
        'id' => $row['OrderID'],
        'title' => $row['CompanyName'] . ' - $' . number_format((float) $row['total_value'], 2),
        'start' => $row['order_date'],
        'customer' => $row['CompanyName'],
        'total_value' => (float) $row['total_value']
    ];
}

$json = json_encode($events);
if ($useRedis) {
    $redis->setex($cacheKey, $cacheExpiry, $json);
    header('X-Cache: MISS');
} else {
    header('X-Cache: BYPASS');
}

header('Content-Type: application/json');
echo $json;
