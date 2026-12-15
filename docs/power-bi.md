# Reproduce the analytics dashboards in Power BI Desktop
All data is synthetic. The browser dashboards are completed prototypes, not native Power BI files.
1. Get Data > Text/CSV; load `data/mining.csv` as Mining and `data/finance.csv` as Finance. Set month/site/department to text, numeric fields to whole number.
2. Create measures (one at a time):
```DAX
Total Tonnes = SUM(Mining[tonnes])
Target Tonnes = SUM(Mining[target])
Achievement % = DIVIDE([Total Tonnes], [Target Tonnes])
Downtime Hours = SUM(Mining[downtime_hours])
Cost Per Tonne = DIVIDE(SUM(Mining[cost_zar]), [Total Tonnes])
Revenue = SUM(Finance[revenue])
Actual Cost = SUM(Finance[actual_cost])
Budget Cost = SUM(Finance[budget_cost])
Profit = [Revenue] - [Actual Cost]
Profit Margin = DIVIDE([Profit], [Revenue])
Cost Variance = [Budget Cost] - [Actual Cost]
```
3. Mining: use cards for measures, clustered column chart for tonnes vs target by month, slicer for site. Finance: use cards, month chart for actual vs budget and department slicer. Format percentages as percentages and amounts as ZAR. Positive cost variance = favourable.
4. Check totals against browser demos; export or save PBIX locally if Power BI Desktop is installed.
Excel: import either CSV via Data > From Text/CSV; use PivotTables and SUM or SUMIFS to aggregate; divide aggregated totals rather than averaging ratios.
