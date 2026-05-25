<?php
require '../includes/cors.php';
require '../includes/db_connect.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
    exit();
}

$data = json_decode(file_get_contents("php://input"));

// Validate input
if (!isset($data->id) || !isset($data->email)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing user ID or email."]);
    exit();
}

try {
    // Update email
    $stmt = $pdo->prepare("UPDATE accounts SET email = ? WHERE id = ?");
    
    if ($stmt->execute([$data->email, $data->id])) {
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Your email has been updated."]);
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Profile could not be updated."]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database error."]);
}
?>