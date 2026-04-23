<?php
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $pdo = get_db();

    $cats = $pdo->query("SELECT * FROM categories ORDER BY created_at ASC")->fetchAll();
    $items = $pdo->query("SELECT * FROM budget_items ORDER BY created_at ASC")->fetchAll();

    $items_by_cat = [];
    foreach ($items as $item) {
        $items_by_cat[$item['category_id']][] = [
            'id'             => $item['id'],
            'categoryId'     => $item['category_id'],
            'name'           => $item['name'],
            'quantity'       => (float) $item['quantity'],
            'unit'           => $item['unit'],
            'predictedPrice' => (float) $item['predicted_price'],
            'actualPrice'    => (float) $item['actual_price'],
            'isUnexpected'   => (bool) $item['is_unexpected'],
            'isPaid'         => (bool) $item['is_paid'],
            'phase'          => (int) ($item['phase'] ?? 1),
            'notes'          => $item['notes'],
            'createdAt'      => $item['created_at'],
        ];
    }

    $result = [];
    foreach ($cats as $cat) {
        $result[] = [
            'id'          => $cat['id'],
            'name'        => $cat['name'],
            'description' => $cat['description'],
            'createdAt'   => $cat['created_at'],
            'items'       => $items_by_cat[$cat['id']] ?? [],
        ];
    }

    echo json_encode($result);

} elseif ($method === 'POST' && ($_GET['action'] ?? '') === 'update') {
    $body = json_decode(file_get_contents('php://input'), true);
    $pdo  = get_db();

    $pdo->prepare("UPDATE categories SET name = ?, description = ? WHERE id = ?")
        ->execute([$body['name'], $body['description'] ?? null, $body['id']]);

    echo json_encode(['ok' => true]);

} elseif ($method === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    $pdo  = get_db();

    $pdo->prepare("INSERT INTO categories (id, name, description, created_at) VALUES (?, ?, ?, ?)")
        ->execute([$body['id'], $body['name'], $body['description'] ?? null, $body['createdAt']]);

    echo json_encode(['ok' => true]);

} elseif ($method === 'DELETE') {
    $id  = $_GET['id'] ?? '';
    $pdo = get_db();

    $pdo->prepare("DELETE FROM categories WHERE id = ?")->execute([$id]);

    echo json_encode(['ok' => true]);

} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
