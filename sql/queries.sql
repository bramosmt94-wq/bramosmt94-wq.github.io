-- Current balances and reorder alerts
SELECT sku,name,stock,reorder_level FROM stock WHERE stock<=reorder_level ORDER BY stock;
-- Inventory valuation by category
SELECT category,SUM(stock*unit_cost) AS value_zar FROM stock GROUP BY category ORDER BY value_zar DESC;
-- Movement history
SELECT m.movement_date,p.name,m.quantity FROM movements m JOIN products p USING(sku) ORDER BY movement_date,id;
