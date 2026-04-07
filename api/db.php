<?php
$conn = mysqli_connect("localhost","root","","northwind");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>