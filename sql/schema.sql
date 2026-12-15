PRAGMA foreign_keys=ON;
CREATE TABLE products(sku TEXT PRIMARY KEY,name TEXT NOT NULL,category TEXT NOT NULL,reorder_level INTEGER CHECK(reorder_level>=0),unit_cost INTEGER CHECK(unit_cost>=0));
CREATE TABLE movements(id INTEGER PRIMARY KEY,sku TEXT NOT NULL REFERENCES products(sku),movement_date TEXT NOT NULL,quantity INTEGER NOT NULL CHECK(quantity<>0));
CREATE VIEW stock AS SELECT p.*, COALESCE(SUM(m.quantity),0) AS stock FROM products p LEFT JOIN movements m USING(sku) GROUP BY p.sku;
CREATE TRIGGER prevent_negative BEFORE INSERT ON movements WHEN COALESCE((SELECT SUM(quantity) FROM movements WHERE sku=NEW.sku),0)+NEW.quantity<0 BEGIN SELECT RAISE(ABORT,'Insufficient stock'); END;
