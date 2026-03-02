<?php
session_start();
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? null;
$password = $data["password"] ?? null;

if (!$email || !$password) {
    echo json_encode(["status" => "error"]);
    exit();
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
$stmt->bind_param("ss", $email, $passwordHash);

if ($stmt->execute()) {
    $_SESSION["user_id"] = $stmt->insert_id;
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error"]);
}