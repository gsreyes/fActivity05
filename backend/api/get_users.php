<?php
require '../includes/cors.php';
require '../includes/db_connect.php';

$role = $_GET['role'] ?? 'client';
$user_id = $_GET['id'] ?? 0;

try {
    if ($role === 'admin') {
        // Admins - can see all users
        $stmt = $pdo->query("SELECT id, username, email, account_type, status, created_at FROM accounts");
        $users = $stmt->fetchAll();
    } elseif ($role === 'staff') {
        // Staff - can see clients only
        $stmt = $pdo->query("SELECT id, username, email, account_type, status, created_at FROM accounts WHERE account_type = 'client'");
        $users = $stmt->fetchAll();
    } else {
        // Clients - can see their profile only
        $stmt = $pdo->prepare("SELECT id, username, email, account_type, status, created_at FROM accounts WHERE id = ?");
        $stmt->execute([$user_id]);
        $users = $stmt->fetchAll();
    }
    
    http_response_code(200);
    echo json_encode($users);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "An error occurred."]);
}
?>