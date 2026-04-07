<?php
include ("db.php");

$sql = "
SELECT
    DATE_FORMAT(o.OrderDate, '%Y-%m') AS month,
    SUM(od.UnitPrice * od.Quantity * (1 - od.Discount)) AS revenue
FROM orders o
JOIN order_details od ON o.OrderID = od.OrderID
GROUP BY month
ORDER BY month";

$result = $conn->query($sql);

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>