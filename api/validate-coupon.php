<?php
session_start();
header("Content-Type: application/json");
require "db.php";

if (!isset($_SESSION['user'])) {
    echo json_encode(["valid" => false]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$code = strtoupper(trim($data['code'] ?? ''));

$stmt = $conn->prepare("
    SELECT * FROM coupons 
    WHERE UPPER(code) = ? AND active = 1
");
$stmt->bind_param("s", $code);
$stmt->execute();
$result = $stmt->get_result();

if ($coupon = $result->fetch_assoc()) {

    echo json_encode([
        "valid" => true,
        "discount_percent" => $coupon['discount_value']
    ]);
    exit;
}

echo json_encode(["valid" => false]);