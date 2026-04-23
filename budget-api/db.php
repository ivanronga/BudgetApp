<?php
// Fill in your MySQL credentials here
$db_config = [
    'host'     => 'localhost',
    'dbname'   => 'neparnet_budget',
    'user'     => 'neparnet_ronga',
    'password' => 'RongaJakov*101',
    'charset'  => 'utf8mb4',
];

function get_db(): PDO {
    global $db_config;
    static $pdo = null;
    if ($pdo === null) {
        $dsn = "mysql:host={$db_config['host']};dbname={$db_config['dbname']};charset={$db_config['charset']}";
        $pdo = new PDO($dsn, $db_config['user'], $db_config['password'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }
    return $pdo;
}
