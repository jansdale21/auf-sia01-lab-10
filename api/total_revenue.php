<?php
include 'db.php';

$sql = "
SELECT 
    YEAR(o.OrderDate) AS year,
    SUM(od.UnitPrice * od.Quantity * (1 - od.Discount)) AS total_revenue
FROM orders o
JOIN order_details od ON o.OrderID = od.OrderID
GROUP BY YEAR(o.OrderDate)
ORDER BY year";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>
