<?php
/**
 * One-time migration: import localStorage JSON into MySQL.
 * POST the raw localStorage JSON string as the request body.
 * DELETE this file from the server after migration is complete.
 */
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'POST only']);
    exit;
}

$categories = json_decode(file_get_contents('php://input'), true);
if (!is_array($categories)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

$pdo = get_db();
$pdo->beginTransaction();

try {
    $pdo->exec("DELETE FROM budget_items");
    $pdo->exec("DELETE FROM categories");

    $ins_cat  = $pdo->prepare("INSERT INTO categories (id, name, description, created_at) VALUES (?, ?, ?, ?)");
    $ins_item = $pdo->prepare("
        INSERT INTO budget_items
            (id, category_id, name, quantity, unit, predicted_price, actual_price, is_unexpected, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    foreach ($categories as $cat) {
        $ins_cat->execute([
            $cat['id'],
            $cat['name'],
            $cat['description'] ?? null,
            $cat['createdAt'],
        ]);
        foreach ($cat['items'] ?? [] as $item) {
            $ins_item->execute([
                $item['id'],
                $cat['id'],
                $item['name'],
                $item['quantity'] ?? 1,
                $item['unit'] ?? null,
                $item['predictedPrice'] ?? 0,
                $item['actualPrice'] ?? 0,
                $item['isUnexpected'] ? 1 : 0,
                $item['notes'] ?? null,
                $item['createdAt'],
            ]);
        }
    }

    $pdo->commit();
    echo json_encode(['ok' => true, 'categories' => count($categories)]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
