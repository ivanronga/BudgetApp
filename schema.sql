CREATE TABLE categories (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at DATETIME NOT NULL
);

CREATE TABLE budget_items (
  id VARCHAR(64) PRIMARY KEY,
  category_id VARCHAR(64) NOT NULL,
  name VARCHAR(255) NOT NULL,
  quantity DECIMAL(10,4) NOT NULL DEFAULT 1,
  unit VARCHAR(50),
  predicted_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  actual_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  is_unexpected TINYINT(1) NOT NULL DEFAULT 0,
  notes TEXT,
  created_at DATETIME NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);
