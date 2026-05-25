<?php
require '../includes/cors.php';
require '../includes/db_connect.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") exit();

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing credentials."]);
    exit();
}

try {
    $stmt = $pdo->prepare("SELECT id, username, password, account_type, status FROM accounts WHERE email = ?");
    $stmt->execute([$data->email]);
    $user = $stmt->fetch();

    if ($user && $user['status'] === 'suspended') {
        http_response_code(403);
        echo json_encode(["error" => "Account is suspended."]);
    } else if ($user && password_verify($data->password, $user['password'])) {
        unset($user['password']);
        http_response_code(200);
        echo json_encode(["status" => "success", "user" => $user]);
    } else {
        http_response_code(401);
        echo json_encode(["error" => "Invalid email or password."]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error."]);
}
?>