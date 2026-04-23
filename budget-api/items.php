<?php
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');
$method = $_SERVER['REQUEST_METHOD'];

$action = $_GET['action'] ?? '';

if ($method === 'POST' && $action === 'update') {
    $item = json_decode(file_get_contents('php://input'), true);
    $pdo  = get_db();

    $pdo->prepare("
        UPDATE budget_items SET
            name            = ?,
            quantity        = ?,
            unit            = ?,
            predicted_price = ?,
            actual_price    = ?,
            is_unexpected   = ?,
            is_paid         = ?,
            phase           = ?,
            notes           = ?
        WHERE id = ?
    ")->execute([
        $item['name'],
        $item['quantity'] ?? 1,
        $item['unit'] ?? null,
        $item['predictedPrice'] ?? 0,
        $item['actualPrice'] ?? 0,
        $item['isUnexpected'] ? 1 : 0,
        !empty($item['isPaid']) ? 1 : 0,
        ($item['phase'] ?? 1) === 2 ? 2 : 1,
        $item['notes'] ?? null,
        $item['id'],
    ]);

    echo json_encode(['ok' => true]);

} elseif ($method === 'POST') {
    $item = json_decode(file_get_contents('php://input'), true);
    $pdo  = get_db();

    $pdo->prepare("
        INSERT INTO budget_items
            (id, category_id, name, quantity, unit, predicted_price, actual_price, is_unexpected, is_paid, phase, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ")->execute([
        $item['id'],
        $item['categoryId'],
        $item['name'],
        $item['quantity'] ?? 1,
        $item['unit'] ?? null,
        $item['predictedPrice'] ?? 0,
        $item['actualPrice'] ?? 0,
        $item['isUnexpected'] ? 1 : 0,
        !empty($item['isPaid']) ? 1 : 0,
        ($item['phase'] ?? 1) === 2 ? 2 : 1,
        $item['notes'] ?? null,
        $item['createdAt'],
    ]);

    echo json_encode(['ok' => true]);

} elseif ($method === 'DELETE') {
    $id  = $_GET['id'] ?? '';
    $pdo = get_db();

    $pdo->prepare("DELETE FROM budget_items WHERE id = ?")->execute([$id]);

    echo json_encode(['ok' => true]);

} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
