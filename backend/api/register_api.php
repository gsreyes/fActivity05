<?php
require '../includes/cors.php';
require '../includes/db_connect.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405); // Method Not Allowed
    echo json_encode(["error" => "Invalid request method. Only POST allowed."]);
    exit();
}

// 1. read raw JSON
$raw_json = file_get_contents("php://input");
// 2. decode JSON into PHP object
$data = json_decode($raw_json);
// 3. validate input
if (!isset($data->username) || !isset($data->email) || !isset($data->password)) {
    http_response_code(400); // Bad Request
    echo json_encode(["error" => "Missing required fields: username, email, password."]);
    exit();
}

// 4. extract and hash 
$username = $data->username;
$email = $data->email;
$password = password_hash($data->password, PASSWORD_DEFAULT);

try {
    // 5. insert
    $stmt = $pdo->prepare("INSERT INTO accounts (username, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$username, $email, $password]);

    http_response_code(201); // Created
    echo json_encode(["status" => 'success', "message" => "Account created successfully."]);
} catch (PDOException $e) {
    http_response_code(500); // Internal Server Error
    echo json_encode(["error" => "An error occurred while creating the account."]);
}
?>