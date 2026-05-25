<?php
// MySQL credentials
$host = "localhost";
$dbname = "account_management_db";
$username = "root";
$password = "";
// Data Source Name (DSN)
$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,  // crash loudly on SQL error
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,  // returns array, not objects
    PDO::ATTR_EMULATE_PREPARES => false,  // use real prepared statements
];

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (\PDOException $e) {
    // Handle connection error
    die("Database connection failed: " . $e->getMessage());
}

//$stmt = $pdo->query("SELECT * FROM accounts;");
//$allAccounts = $stmt->fetchAll();

//var_dump($allAccounts);

/* 3 Kinds of Statements
1. Statement - pdo->query or pdo->exec
2. Prepared Statement (variables) - pdo->prepare() or stmt->execute()
3. Callable Statement (stored procedures) - pdo->prepare('CALL procedure_name()') or stmt->execute()
*/
?>
