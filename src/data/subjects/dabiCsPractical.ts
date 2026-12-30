import type { PracticalSubject } from '../../types/syllabus';

export const dabiCsPractical: PracticalSubject = {
  id: 'dabi-cs-prac',
  order: 7,
  code: 'DA&BI&CSP',
  shortName: 'DA&BI + CS Lab',
  name: 'DA&BI & Computer Security Practical',
  kind: 'practical',
  vertical: 'Major Practical',
  credits: 2,
  hours: 60,
  totalMarks: 50,
  internalMarks: 20,
  externalMarks: 30,
  examDuration: '2 Hours',
  paperPattern: 'Practical Slip — Q1: Mod 1 DA&BI (13M) • Q2: Mod 2 Computer Security (12M) • Q3: Journal & Viva (5M)',
  accentColor: '#0369a1',
  badgeColor: '#e0f2fe',
  summary: '10 Data Analytics & BI labs (Excel OLAP/What-If/Lookups, Python Decision Tree, K-Means, Linear & Logistic Regression, ROLAP/MOLAP/HOLAP, Power BI Sales & Netflix) + 16 Computer Security labs (exact Packet Tracer IPs & Cisco IOS CLI for OSPF MD5, AAA, ACLs, IPv6 ACL, ZPF, DAI, IPS, L2 Security, VPN, ASA, SysInternals, Nmap, Wireshark).',
  textbooks: [
    'Microsoft Excel 365 Bible — Michael Alexander & Richard Kusleika (Wiley)',
    'Python for Data Analysis — Wes McKinney (O’Reilly)',
    'Practical Business Intelligence with Power BI — Brett Powell (Apress)',
    'CCNA Security 2.0 Lab Manual (Cisco Networking Academy)',
  ],
  modules: [
    {
      moduleNumber: 1,
      title: 'Data Analytics & Business Intelligence (10 Practicals)',
      subtitle: 'Microsoft Excel, Python (scikit-learn), Dimensional Data Warehousing & Power BI',
      diagrams: [
        {
          id: 'prac-dabi-olap-cubes',
          title: 'OLAP Cube Storage Models: ROLAP vs MOLAP vs HOLAP',
          caption: 'Dimensional modeling architecture supporting Lab 8 fact & dimension table creation.',
        },
      ],
      items: [
        {
          id: 'dabi-lab-1',
          number: 1,
          title: 'Import Data Warehouse Data & OLAP Cube in Excel (PivotTable & PivotChart)',
          tool: 'Microsoft Excel',
          aim: 'Import Data Warehouse records and an OLAP Cube into Excel and build interactive PivotTables and PivotCharts with Slicers.',
          theoryBrief: 'OLAP (Online Analytical Processing) enables fast multi-dimensional slicing, dicing, drilling down, and rolling up across sales facts by Time, Region, and Product.',
          steps: [
            'Open Excel → Data tab → Get Data → From File → From Text/CSV (or From Database → SQL Server / Analysis Services for OLAP Cube `.odc` connection).',
            'Preview records in Power Query Editor, verify data types (Date, Currency, Text), click Close & Load.',
            'Select any cell inside the loaded table → Insert → PivotTable → New Worksheet.',
            'Drag Region to Rows, Quarter/Year to Columns, Sales Revenue to Values (Sum), and Category to Filters.',
            'Click PivotTable Analyze → Insert Slicer (select Year and City) for one-click interactive filtering.',
            'Insert PivotChart (Clustered Column) linked dynamically to the PivotTable and format title/axis labels.',
          ],
          codeBlocks: [
            {
              title: 'Sample OLAP Cube Connection Query (SQL View Source)',
              language: 'sql',
              code: `-- Create clean view feeding Excel PivotTable / Power Query
CREATE VIEW vw_SalesOLAP AS
SELECT
  t.Year, t.Quarter, c.Region, c.City, p.Category, p.ProductName,
  f.UnitsSold, f.UnitPrice, (f.UnitsSold * f.UnitPrice) AS TotalRevenue
FROM Fact_Sales f
JOIN Dim_Time t     ON f.TimeKey = t.TimeKey
JOIN Dim_Customer c ON f.CustomerKey = c.CustomerKey
JOIN Dim_Product p  ON f.ProductKey = p.ProductKey;`,
            },
          ],
          expectedOutput: 'Interactive PivotTable summarizing TotalRevenue by Region × Quarter with a synced Clustered Column PivotChart and clickable Slicers.',
          vivaQuestions: [
            { q: 'What is the difference between Slice and Dice in OLAP?', a: 'Slice fixes a single dimension value (e.g., Year = 2026); Dice selects a sub-cube across multiple dimensions (e.g., Year IN 2025–2026 AND Region = West).' },
            { q: 'What is Drill-down vs Roll-up?', a: 'Drill-down moves to finer detail (Year → Quarter → Month); Roll-up aggregates upward (City → State → Country).' },
          ],
        },
        {
          id: 'dabi-lab-2',
          number: 2,
          title: 'What-If Analysis (Goal Seek, Scenario Manager & Data Tables) in Excel',
          tool: 'Microsoft Excel',
          aim: 'Apply Excel What-If Analysis tools on business profit/sales data to generate decision reports and sensitivity charts.',
          theoryBrief: 'What-If Analysis tests how changes in input assumptions (price, units, interest rate) alter financial outcomes like Net Profit or EMI without rewriting core formulas.',
          steps: [
            'Build a profit model: B1 = Unit Price (500), B2 = Units Sold (1000), B3 = Variable Cost/Unit (300), B4 = Fixed Cost (100000), B5 = `=(B1-B3)*B2-B4` (Net Profit = ₹1,00,000).',
            'Goal Seek: Data → What-If Analysis → Goal Seek. Set cell B5 to `200000` by changing cell B2 (Units Sold) → finds 1,500 units needed.',
            'Scenario Manager: Data → What-If Analysis → Scenario Manager → Add 3 scenarios: Best Case (Price 550, Units 1300), Expected (500, 1000), Worst Case (450, 700) → click Summary Report.',
            'Two-Variable Data Table: List Prices across row (`450, 500, 550`) and Units down column (`800, 1000, 1200`), link corner cell `=B5`, select grid → What-If Analysis → Data Table → Row input B1, Column input B2.',
            'Insert a Clustered Bar Chart comparing Best, Expected, and Worst scenario profits.',
          ],
          codeBlocks: [
            {
              title: 'Core Excel Profit & Break-Even Formulas',
              language: 'excel',
              code: `B1: 500                            ' Unit Selling Price (Rs)
B2: 1000                           ' Units Sold
B3: 300                            ' Variable Cost per Unit
B4: 100000                         ' Fixed Cost
B5: =(B1-B3)*B2-B4                 ' Net Profit = 100,000
B6: =B4/(B1-B3)                    ' Break-Even Units = 500
B7: =PMT(0.09/12, 60, -500000)     ' Optional Loan EMI What-If`,
            },
          ],
          expectedOutput: 'Goal Seek reports Units = 1,500; Scenario Summary tab compares Best (₹2,25,000) / Expected (₹1,00,000) / Worst (₹5,000); 2-way sensitivity matrix populated.',
          vivaQuestions: [
            { q: 'When do you use Goal Seek vs Scenario Manager?', a: 'Goal Seek solves backward for ONE input cell to hit a target output; Scenario Manager compares MULTIPLE saved input combinations simultaneously.' },
            { q: 'What is the maximum number of changing cells allowed in an Excel Data Table?', a: 'Two variables (one row input cell and one column input cell).' },
          ],
        },
        {
          id: 'dabi-lab-3',
          number: 3,
          title: 'Data Classification (Decision Tree & KNN) Using Python (scikit-learn)',
          tool: 'Python / scikit-learn',
          aim: 'Implement supervised classification using Decision Tree and K-Nearest Neighbors (KNN) and evaluate accuracy and confusion matrix.',
          theoryBrief: 'Classification assigns records to predefined discrete target classes (e.g., Iris species or Loan Approved/Rejected) after training on labeled features.',
          steps: [
            'Install dependencies (`pip install pandas scikit-learn matplotlib`).',
            'Load dataset (Iris or CSV warehouse customer table), inspect nulls & split features `X` and target `y`.',
            'Perform 80/20 stratified `train_test_split` and scale features with `StandardScaler` for KNN.',
            'Train `DecisionTreeClassifier(criterion="gini", max_depth=3)` and `KNeighborsClassifier(n_neighbors=5)`.',
            'Print Accuracy, Confusion Matrix, and Classification Report (Precision, Recall, F1).',
            'Visualize the Decision Tree using `plot_tree`.',
          ],
          codeBlocks: [
            {
              title: 'classification_dt_knn.py',
              language: 'python',
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# 1. Load dataset
data = load_iris(as_frame=True)
X, y = data.data, data.target

# 2. Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

# 3. Decision Tree Classifier
dt = DecisionTreeClassifier(criterion='gini', max_depth=3, random_state=42)
dt.fit(X_train, y_train)
dt_pred = dt.predict(X_test)
print("Decision Tree Accuracy:", round(accuracy_score(y_test, dt_pred), 4))
print("DT Confusion Matrix:\\n", confusion_matrix(y_test, dt_pred))
print(classification_report(y_test, dt_pred, target_names=data.target_names))

# 4. KNN Classifier (requires feature scaling!)
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)
knn = KNeighborsClassifier(n_neighbors=5)
knn.fit(X_train_s, y_train)
knn_pred = knn.predict(X_test_s)
print("KNN Accuracy (k=5):", round(accuracy_score(y_test, knn_pred), 4))

# 5. Plot Decision Tree
plt.figure(figsize=(10, 6))
plot_tree(dt, feature_names=data.feature_names, class_names=data.target_names, filled=True)
plt.title("Decision Tree Classifier")
plt.tight_layout()
plt.savefig("decision_tree.png", dpi=150)`,
            },
          ],
          expectedOutput: 'Decision Tree Accuracy: ~0.9211–0.9474 | KNN Accuracy (k=5): ~0.9211–0.9737 | Saved decision_tree.png visualization.',
          vivaQuestions: [
            { q: 'Why must features be scaled before KNN but not Decision Trees?', a: 'KNN relies on Euclidean distance where large-scale features dominate; Decision Trees split on single-feature thresholds unaffected by linear scaling.' },
            { q: 'What is Gini Impurity?', a: 'A measure of node impurity $1 - \\sum p_i^2$; value 0 means a pure node containing only one class.' },
          ],
        },
        {
          id: 'dabi-lab-4',
          number: 4,
          title: 'Data Clustering (K-Means + Elbow Method) Using Python',
          tool: 'Python / scikit-learn',
          aim: 'Segment unlabeled customer warehouse records using K-Means Clustering and verify optimal K using the Elbow Method.',
          theoryBrief: 'K-Means groups records into K clusters by minimizing Within-Cluster Sum of Squares (inertia/WCSS) across iterative assignment and centroid-update steps.',
          steps: [
            'Prepare numeric columns (e.g., `Annual_Income`, `Spending_Score`).',
            'Standardize features using `StandardScaler` so distances are balanced.',
            'Run K-Means for `k = 1..8`, recording `kmeans.inertia_` for the Elbow plot.',
            'Fit final `KMeans(n_clusters=3, random_state=42, n_init=10)` and attach `Cluster` labels.',
            'Calculate Silhouette Score and scatter-plot clusters with centroid markers.',
          ],
          codeBlocks: [
            {
              title: 'kmeans_clustering.py',
              language: 'python',
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

# Sample warehouse customer dataset
df = pd.DataFrame({
    'Income_LPA': [15, 16, 18, 45, 48, 52, 85, 90, 95, 20, 50, 88],
    'SpendScore': [82, 78, 85, 50, 46, 54, 15, 20, 12, 80, 52, 18]
})

scaler = StandardScaler()
X_scaled = scaler.fit_transform(df)

# Elbow method
wcss = []
for k in range(1, 7):
    km = KMeans(n_clusters=k, random_state=42, n_init=10)
    km.fit(X_scaled)
    wcss.append(km.inertia_)

# Final fit with K=3
model = KMeans(n_clusters=3, random_state=42, n_init=10)
df['Cluster'] = model.fit_predict(X_scaled)
print(df)
print("Silhouette Score:", round(silhouette_score(X_scaled, df['Cluster']), 4))

# Scatter plot
plt.scatter(df['Income_LPA'], df['SpendScore'], c=df['Cluster'], cmap='viridis', s=90)
centers = scaler.inverse_transform(model.cluster_centers_)
plt.scatter(centers[:, 0], centers[:, 1], c='red', marker='X', s=200, label='Centroids')
plt.xlabel('Annual Income (LPA)'); plt.ylabel('Spending Score')
plt.title('K-Means Customer Segments (K=3)'); plt.legend()
plt.savefig('kmeans_clusters.png', dpi=150)`,
            },
          ],
          expectedOutput: 'High Silhouette Score (~0.80+); 3 cleanly separated segments: Budget-High-Spend, Mid-Balanced, High-Income-Conservative.',
          vivaQuestions: [
            { q: 'What does `n_init=10` prevent in K-Means?', a: 'It runs 10 random centroid initializations and keeps the lowest-WCSS solution, avoiding poor local minima.' },
          ],
        },
        {
          id: 'dabi-lab-5',
          number: 5,
          title: 'Simple Linear Regression on Data Warehouse Data Using Python',
          tool: 'Python / scikit-learn',
          aim: 'Fit an Ordinary Least Squares Simple Linear Regression model predicting sales revenue from advertising spend.',
          theoryBrief: 'Linear Regression fits $\\hat{y} = b_0 + b_1 x$ minimizing squared residual errors, measured with MSE, RMSE, MAE, and $R^2$.',
          steps: [
            'Load historical `(Ad_Spend, Sales_Revenue)` dataset.',
            'Split 80/20 into train and test sets.',
            'Fit `LinearRegression()`, print intercept `b0` and slope coefficient `b1`.',
            'Predict test values and compute MAE, RMSE, and $R^2$ score.',
            'Plot scatter dots alongside the fitted red regression line.',
          ],
          codeBlocks: [
            {
              title: 'simple_linear_regression.py',
              language: 'python',
              code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Warehouse data: Ad Spend (Lakhs) vs Sales (Lakhs)
X = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).reshape(-1, 1)
y = np.array([3.1, 4.9, 6.8, 8.2, 10.1, 11.7, 13.6, 15.2, 17.1, 18.8])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LinearRegression()
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print(f"Equation: Sales = {model.intercept_:.3f} + {model.coef_[0]:.3f} * AdSpend")
print("MAE :", round(mean_absolute_error(y_test, y_pred), 4))
print("RMSE:", round(np.sqrt(mean_squared_error(y_test, y_pred)), 4))
print("R^2 :", round(r2_score(y_test, y_pred), 4))
print("Forecast for AdSpend=12L:", round(model.predict([[12]])[0], 2), "L")

plt.scatter(X, y, color='blue', label='Actual Sales')
plt.plot(X, model.predict(X), color='red', label='OLS Regression Line')
plt.xlabel('Ad Spend (Lakhs)'); plt.ylabel('Sales (Lakhs)')
plt.legend(); plt.title('Simple Linear Regression'); plt.savefig('linear_reg.png', dpi=150)`,
            },
          ],
          expectedOutput: 'Equation ≈ Sales = 1.40 + 1.74 * AdSpend | R² > 0.99 | Forecast for ₹12L ≈ ₹22.3L.',
          vivaQuestions: [
            { q: 'What does an $R^2$ score of 0.95 indicate?', a: '95% of the variance in Sales is explained by Ad Spend under the linear model.' },
          ],
        },
        {
          id: 'dabi-lab-6',
          number: 6,
          title: 'Logistic Regression on Data Warehouse Data Using Python',
          tool: 'Python / scikit-learn',
          aim: 'Implement binary Logistic Regression predicting customer purchase / churn probability and inspect Confusion Matrix & ROC-AUC.',
          theoryBrief: 'Logistic Regression outputs probabilities between 0 and 1 via the Sigmoid function $\\sigma(z) = 1/(1+e^{-z})$, classifying rows using a decision threshold (default 0.5).',
          steps: [
            'Prepare binary target dataset (e.g., `Age`, `MonthlySpend` → `Churn` 0/1).',
            'Scale features with `StandardScaler` and split train/test.',
            'Fit `LogisticRegression()`, predict classes and `predict_proba()`.',
            'Print Accuracy, Confusion Matrix, Classification Report, and ROC-AUC.',
          ],
          codeBlocks: [
            {
              title: 'logistic_regression.py',
              language: 'python',
              code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report, roc_auc_score

df = pd.DataFrame({
    'TenureMonths': [2, 3, 5, 6, 8, 12, 18, 24, 30, 36, 40, 48],
    'Complaints':   [5, 4, 4, 3, 3, 2, 1, 1, 0, 0, 1, 0],
    'Churned':      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
})

X = df[['TenureMonths', 'Complaints']]
y = df['Churned']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)

clf = LogisticRegression()
clf.fit(X_train_s, y_train)
pred = clf.predict(X_test_s)
probs = clf.predict_proba(X_test_s)[:, 1]

print("Accuracy:", accuracy_score(y_test, pred))
print("ROC-AUC :", roc_auc_score(y_test, probs))
print("Confusion Matrix:\\n", confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))`,
            },
          ],
          expectedOutput: 'Binary class predictions + probability scores between 0 and 1, Accuracy & ROC-AUC close to 1.0 on cleanly separated churn data.',
          vivaQuestions: [
            { q: 'Why does Logistic Regression use Log-Loss instead of MSE?', a: 'Because the Sigmoid makes MSE non-convex with local minima; Binary Cross-Entropy (Log-Loss) is strictly convex.' },
          ],
        },
        {
          id: 'dabi-lab-7',
          number: 7,
          title: 'Excel Lookups: VLOOKUP & HLOOKUP on Products Dataset',
          tool: 'Microsoft Excel',
          aim: 'Perform exact-match vertical (`VLOOKUP`) and horizontal (`HLOOKUP`) retrieval across a Products table with error handling (`IFERROR`).',
          theoryBrief: 'VLOOKUP searches vertically down the leftmost column of a table; HLOOKUP searches horizontally across the top row. Setting `range_lookup` to `FALSE` enforces exact ID matches.',
          steps: [
            'Create Products table in `A1:D6` (`ProductID`, `ProductName`, `Category`, `Price`).',
            'Use `VLOOKUP` with absolute reference `$A$2:$D$6` and `FALSE` to look up `ProductName` and `Price` by entering any ID (e.g., `P103`) in cell `F2`.',
            'Transpose a Quarterly Discount table across `A10:E12` (Row 10 = Q1..Q4, Row 11 = Discount %).',
            'Use `HLOOKUP` to return the exact discount rate matching quarter entered in `F10`.',
            'Wrap both inside `IFERROR(..., "Not Found")` to replace ugly `#N/A` errors.',
          ],
          codeBlocks: [
            {
              title: 'Excel Lookup Formulas',
              language: 'excel',
              code: `' Table in A1:D6 -> P101..P105
' Lookup Product Name for ID in F2:
=IFERROR(VLOOKUP(F2, $A$2:$D$6, 2, FALSE), "Product ID Not Found")

' Lookup Unit Price (4th column):
=IFERROR(VLOOKUP(F2, $A$2:$D$6, 4, FALSE), 0)

' Horizontal Table in A10:E12 -> Row 10: Q1, Q2, Q3, Q4 | Row 11: 5%, 8%, 10%, 15%
=IFERROR(HLOOKUP(F10, $A$10:$E$11, 2, FALSE), "Invalid Quarter")`,
            },
          ],
          expectedOutput: 'Entering `P103` immediately returns exact Product Name and Price; entering `P999` displays `"Product ID Not Found"`.',
          vivaQuestions: [
            { q: 'What is the main limitation of VLOOKUP compared to INDEX/MATCH or XLOOKUP?', a: 'VLOOKUP can only search the leftmost column and return values to its RIGHT; XLOOKUP/INDEX-MATCH can search left or right.' },
          ],
        },
        {
          id: 'dabi-lab-8',
          number: 8,
          title: 'Create Dimensional Cube (Fact & Dimension Tables) — ROLAP, MOLAP & HOLAP',
          tool: 'SQL Server / SSAS / Excel',
          aim: 'Design and populate a Star Schema (Fact_Sales + Dimension tables) and document ROLAP, MOLAP, and HOLAP cube storage modes.',
          theoryBrief: 'A Data Warehouse Star Schema puts numeric measures (`Revenue`, `Quantity`) inside a central Fact table surrounded by descriptive Dimension tables (`Time`, `Product`, `Store`, `Customer`).',
          diagramId: 'prac-dabi-olap-cubes',
          steps: [
            'Create database `RetailDW` with `Dim_Time`, `Dim_Product`, `Dim_Store`, and `Fact_Sales` referencing foreign keys.',
            'Populate sample rows for 2025–2026 across Mumbai, Pune, and Nagpur stores.',
            'In SQL Server Analysis Services (SSAS) → New Multidimensional Project → Add Data Source View → Cube Wizard.',
            'Configure Storage Mode property on Partitions: test **ROLAP** (relational SQL live), **MOLAP** (pre-calculated MD cube files), and **HOLAP** (detail in SQL, aggregations in MD cube).',
            'Deploy & browse the cube in Excel PivotTable using `ROLLUP` / `CUBE` SQL cross-tabs.',
          ],
          codeBlocks: [
            {
              title: 'star_schema_olap.sql',
              language: 'sql',
              code: `CREATE TABLE Dim_Time (
  TimeKey INT PRIMARY KEY, DateVal DATE, MonthName VARCHAR(12), Quarter VARCHAR(4), Year INT
);
CREATE TABLE Dim_Product (
  ProductKey INT PRIMARY KEY, ProductName VARCHAR(60), Category VARCHAR(30), Brand VARCHAR(30)
);
CREATE TABLE Dim_Store (
  StoreKey INT PRIMARY KEY, StoreName VARCHAR(50), City VARCHAR(30), State VARCHAR(30)
);
CREATE TABLE Fact_Sales (
  SaleID INT PRIMARY KEY,
  TimeKey INT REFERENCES Dim_Time(TimeKey),
  ProductKey INT REFERENCES Dim_Product(ProductKey),
  StoreKey INT REFERENCES Dim_Store(StoreKey),
  Quantity INT, UnitPrice DECIMAL(10,2), TotalAmount DECIMAL(12,2)
);

-- Multi-dimensional OLAP aggregation query (CUBE)
SELECT t.Year, p.Category, s.City, SUM(f.TotalAmount) AS Revenue
FROM Fact_Sales f
JOIN Dim_Time t    ON f.TimeKey = t.TimeKey
JOIN Dim_Product p ON f.ProductKey = p.ProductKey
JOIN Dim_Store s   ON f.StoreKey = s.StoreKey
GROUP BY CUBE (t.Year, p.Category, s.City);`,
            },
          ],
          expectedOutput: 'Star schema populated + `GROUP BY CUBE` returns subtotals across every combination of Year, Category, and City.',
          vivaQuestions: [
            { q: 'Which OLAP mode gives the fastest query response?', a: 'MOLAP, because aggregations are pre-computed and stored in compressed multidimensional arrays.' },
          ],
        },
        {
          id: 'dabi-lab-9',
          number: 9,
          title: 'Power BI Dashboard on Sales Data (Scatter Chart, Cards, Slicers, KPIs)',
          tool: 'Microsoft Power BI Desktop',
          aim: 'Build an interactive executive Sales Dashboard featuring KPI Cards, Scatter Chart (Sales vs Profit), Bar/Line visuals, and Slicers.',
          theoryBrief: 'Power BI connects raw Excel/CSV sales sheets via Power Query, builds DAX summary measures, and renders cross-filtered visual dashboards.',
          steps: [
            'Open Power BI Desktop → Get Data → Text/CSV → Load `Superstore_Sales.csv`.',
            'Click Transform Data (Power Query): fix column types, trim spaces, remove null rows → Close & Apply.',
            'Create DAX measures: `Total Sales`, `Total Profit`, `Profit Margin %`, and `Total Orders`.',
            'Add 4 KPI **Card** visuals across the top row.',
            'Insert a **Scatter Chart**: X-Axis = `Total Sales`, Y-Axis = `Total Profit`, Size = `Quantity`, Legend = `Category`, Values = `Sub-Category`.',
            'Add Slicers for `Region` and `Year`, plus a Stacked Bar chart (Sales by State) and Trend Line (Monthly Sales).',
            'Test cross-filtering by clicking any Region slicer button and export to PDF.',
          ],
          codeBlocks: [
            {
              title: 'Power BI DAX Measures (Sales Dashboard)',
              language: 'dax',
              code: `Total Sales = SUM(Sales[SalesAmount])
Total Profit = SUM(Sales[Profit])
Total Orders = DISTINCTCOUNT(Sales[OrderID])
Profit Margin % = DIVIDE([Total Profit], [Total Sales], 0)
YoY Sales % =
  VAR PrevYear = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Sales[OrderDate]))
  RETURN DIVIDE([Total Sales] - PrevYear, PrevYear, 0)`,
            },
          ],
          expectedOutput: 'Single-page Sales dashboard with 4 KPI Cards, interactive Scatter Chart identifying high-sales/loss-making sub-categories, and live Region/Year Slicers.',
          vivaQuestions: [
            { q: 'Why use `DIVIDE()` in DAX instead of `/`?', a: '`DIVIDE(num, den, 0)` safely handles divide-by-zero errors by returning `0` or BLANK instead of `Infinity`.' },
          ],
        },
        {
          id: 'dabi-lab-10',
          number: 10,
          title: 'Power BI Dashboard on Netflix Content Dataset',
          tool: 'Microsoft Power BI Desktop',
          aim: 'Analyze the Netflix Titles CSV dataset in Power BI showing Movies vs TV Shows, Release Trend, Top Countries, Ratings, and Genre breakdown.',
          theoryBrief: 'Combining Power Query text cleaning (splitting multi-valued `listed_in` / `country` columns) with DAX counts unlocks deep streaming-catalog storytelling.',
          steps: [
            'Load `netflix_titles.csv` into Power BI → Open Power Query Editor.',
            'Replace blank `director`, `country`, and `rating` cells with `"Unknown"` and parse `date_added` as Date.',
            'Duplicate query for Genre analysis: Split Column `listed_in` by comma into Rows (unpivot/explode genres).',
            'Build KPI Cards: `Total Titles`, `Movies Count`, `TV Shows Count`, `Avg Release Year`.',
            'Add Donut Chart (Movies vs TV Shows), Area/Line Chart (Titles added by `release_year`), Map/Bar Chart (Top 10 Countries), Clustered Bar (Content Ratings like TV-MA, TV-14).',
            'Add Slicers for `Type`, `Rating`, and `Release Year` range slider.',
          ],
          codeBlocks: [
            {
              title: 'Power BI DAX Measures (Netflix Dataset)',
              language: 'dax',
              code: `Total Titles = COUNTROWS(netflix_titles)
Movies Count = CALCULATE(COUNTROWS(netflix_titles), netflix_titles[type] = "Movie")
TV Shows Count = CALCULATE(COUNTROWS(netflix_titles), netflix_titles[type] = "TV Show")
Movie Share % = DIVIDE([Movies Count], [Total Titles], 0)`,
            },
          ],
          expectedOutput: 'Interactive Netflix BI report clearly displaying ~70% Movies / ~30% TV Shows split, US/India top production hubs, and growth surge after 2015.',
          vivaQuestions: [
            { q: 'Why split `listed_in` by delimiter into Rows?', a: 'A single movie can belong to multiple genres ("Drama, Action"); splitting into rows lets Power BI count each genre accurately.' },
          ],
        },
      ],
    },
    {
      moduleNumber: 2,
      title: 'Computer Security Practicals (16 Labs — Syllabus 21–36)',
      subtitle: 'Exact Cisco Packet Tracer Topologies, IP Addressing Tables & IOS CLI (Labs 1–8 from College Manual) + Complete Labs 9–16 Guides',
      items: [
        {
          id: 'cs-lab-1',
          number: 1,
          syllabusNumber: '21',
          title: 'Configure Cisco Routers for OSPF & MD5, NTP, Syslog & SSH Operations',
          tool: 'Cisco Packet Tracer (1941 Routers)',
          aim: 'Configure end-to-end routing with OSPF MD5 authentication, authenticated NTP clock sync, centralized Syslog logging, and SSHv2 remote access.',
          theoryBrief: 'Securing network infrastructure requires authenticating routing updates (prevents rogue route injection), synchronizing router clocks via NTP (accurate log timestamps), centralizing logs in Syslog, and replacing Telnet with encrypted SSHv2.',
          diagramId: 'prac-cs-lab1-topology',
          addressingTable: {
            caption: 'Exact Lab Manual IP Addressing Table (Practical-1)',
            headers: ['Device', 'Interface', 'IP Address', 'Subnet Mask', 'Default Gateway'],
            rows: [
              ['R1', 'G0/0', '192.168.1.1', '255.255.255.0', '-'],
              ['R1', 'S0/1/0', '10.1.1.1', '255.255.255.252', '-'],
              ['R2', 'S0/1/0', '10.1.1.2', '255.255.255.252', '-'],
              ['R2', 'S0/1/1', '10.2.2.2', '255.255.255.252', '-'],
              ['R3', 'G0/0', '192.168.3.1', '255.255.255.0', '-'],
              ['R3', 'S0/1/0', '10.2.2.1', '255.255.255.252', '-'],
              ['PC-A (NTP)', 'NIC', '192.168.1.5', '255.255.255.0', '192.168.1.1'],
              ['PC-B (Syslog)', 'NIC', '192.168.1.6', '255.255.255.0', '192.168.1.1'],
              ['PC-C', 'NIC', '192.168.3.5', '255.255.255.0', '192.168.3.1'],
            ],
          },
          steps: [
            'Build topology: R1–R2–R3 (1941), Switch0 & Switch3 (2960-24TT), Server-PT PC-A (`192.168.1.5` NTP ON), Server-PT PC-B (`192.168.1.6` Syslog ON), PC-C (`192.168.3.5`).',
            'Assign IP addresses and verify base connectivity (`ping` PC-A ↔ PC-C). Set DCE clock rate on serial links.',
            'Enable OSPF Area 1 with MD5 message-digest authentication on R1, R2, and R3 (note: make area number match consistently across neighbors!).',
            'Configure NTP server `192.168.1.5` with MD5 trusted key `1` (`MD5pa`) and enable millisecond timestamps.',
            'Point Syslog logging to `192.168.1.6` (UDP 514) on R1, R2, and R3.',
            'Configure SSHv2 on R3 with hostname `R3`, domain `ccnasecurity.com`, 1024-bit RSA keys, user `SSHadmin`.',
          ],
          codeBlocks: [
            {
              title: 'Part 1 — OSPF MD5 Authentication (R1, R2, R3)',
              language: 'ios',
              code: `! --- R1 ---
enable
configure terminal
hostname R1
router ospf 1
 network 192.168.1.0 0.0.0.255 area 1
 network 10.1.1.0 0.0.0.3 area 1
 area 1 authentication message-digest
exit
interface s0/1/0
 ip ospf message-digest-key 1 md5 MD5pa
exit

! --- R3 ---
hostname R3
router ospf 1
 network 192.168.3.0 0.0.0.255 area 1
 network 10.2.2.0 0.0.0.3 area 1
 area 1 authentication message-digest
exit
interface s0/1/0
 ip ospf message-digest-key 1 md5 MD5pa
exit

! Note: On R2 enable matching area 1 auth + md5 key 1 MD5pa on BOTH S0/1/0 and S0/1/1!`,
            },
            {
              title: 'Parts 2, 3 & 4 — NTP, Syslog & SSHv2 (R1/R2/R3)',
              language: 'ios',
              code: `! --- NTP + Syslog (Run on R1, R2, and R3) ---
configure terminal
ntp server 192.168.1.5
ntp update-calendar
ntp authenticate
ntp trusted-key 1
ntp authentication-key 1 md5 MD5pa
service timestamps log datetime msec
logging host 192.168.1.6
end

! --- SSHv2 Setup on R3 ---
configure terminal
hostname R3
ip domain-name ccnasecurity.com
username SSHadmin privilege 15 secret ciscosshpa55
crypto key generate rsa
! Enter modulus: 1024
ip ssh time-out 90
ip ssh authentication-retries 2
ip ssh version 2
line vty 0 4
 login local
 transport input ssh
end`,
            },
          ],
          verificationSteps: [
            '`show ip ospf interface` → confirms MD5 authentication active and Area 1.',
            '`show clock` & `show ntp status` → synced to `192.168.1.5`.',
            'Open PC-B → Services → SYSLOG → confirm messages from `10.1.1.2` / `10.2.2.1` on UDP port 514.',
            'From PC-C CMD: `ssh -l SSHadmin 192.168.3.1` (Password: `ciscosshpa55`) → lands on `R3#`.',
          ],
          vivaQuestions: [
            { q: 'Why is a non-default hostname required before `crypto key generate rsa`?', a: 'IOS names the RSA key pair `<hostname>.<domain-name>`, so it blocks generation while hostname is still `Router`.' },
            { q: 'Which port & protocol does Syslog use?', a: 'UDP port 514 (plaintext default).' },
          ],
        },
        {
          id: 'cs-lab-2',
          number: 2,
          syllabusNumber: '22',
          title: 'Configure Local AAA Authentication & Authorization on Cisco Routers',
          tool: 'Cisco Packet Tracer (1941 Routers)',
          aim: 'Configure a local database user on R1 and enforce AAA (`aaa new-model`) authentication on Console and SSH VTY lines.',
          theoryBrief: 'AAA (Authentication, Authorization, Accounting) centralizes access control with method lists — preventing unauthenticated console logins and supporting fallback if remote TACACS+/RADIUS servers fail.',
          diagramId: 'prac-cs-lab2-topology',
          addressingTable: {
            caption: 'Exact Lab Manual IP Addressing Table (Practical-2)',
            headers: ['Device', 'Interface', 'IP Address', 'Subnet Mask', 'Default Gateway'],
            rows: [
              ['R1', 'G0/0', '192.168.1.1', '255.255.255.0', '-'],
              ['R1', 'S0/1/0', '10.1.1.2', '255.255.255.252', '-'],
              ['R2', 'S0/1/0', '10.1.1.1', '255.255.255.252', '-'],
              ['R2', 'S0/1/1', '10.2.2.1', '255.255.255.252', '-'],
              ['R2', 'G0/0', '192.168.2.1', '255.255.255.0', '-'],
              ['R3', 'G0/0', '192.168.3.1', '255.255.255.0', '-'],
              ['R3', 'S0/1/0', '10.2.2.2', '255.255.255.252', '-'],
              ['PC-A', 'NIC', '192.168.1.3', '255.255.255.0', '192.168.1.1'],
              ['PC-B', 'NIC', '192.168.2.3', '255.255.255.0', '192.168.2.1'],
              ['PC-C', 'NIC', '192.168.3.3', '255.255.255.0', '192.168.3.1'],
            ],
          },
          steps: [
            'Configure base IP addresses and RIP routing; verify pings between PC-A, PC-B, and PC-C.',
            'On R1, create local user `admin1` (`admin1pa55`) and enable `aaa new-model`.',
            'Define default local method list: `aaa authentication login default local`.',
            'Apply `login authentication default` on `line console 0` and verify exit/re-login prompts for Username/Password.',
            'Create `SSHadmin` (`privilege 15 secret ciscosshpa55`), generate 1024-bit RSA keys, and configure VTY lines with `transport input ssh`.',
          ],
          codeBlocks: [
            {
              title: 'R1 — Local AAA Authentication & SSHv2 Setup',
              language: 'ios',
              code: `enable
configure terminal
hostname R1
username admin1 secret admin1pa55
aaa new-model
aaa authentication login default local

line console 0
 login authentication default
exit

! Part 2: SSH VTY Access (Note: AAA automatically replaces 'login local'!)
ip domain-name ccnasecurity.com
username SSHadmin privilege 15 secret ciscosshpa55
crypto key generate rsa
! Enter modulus: 1024
ip ssh time-out 90
ip ssh authentication-retries 2
ip ssh version 2
line vty 0 4
 login authentication default
 transport input ssh
end`,
            },
          ],
          verificationSteps: [
            'Type `exit` on R1 console → prompts `User Access Verification` → Username `admin1`, Password `admin1pa55`.',
            'From PC-A / PC-B CMD: `ssh -l SSHadmin 192.168.1.1` → succeeds and logs into `R1>`.',
          ],
          vivaQuestions: [
            { q: 'Why does IOS reject `login local` once `aaa new-model` is active?', a: 'AAA takes over login handling and requires `login authentication <method-list>` instead of legacy `login local`.' },
          ],
        },
        {
          id: 'cs-lab-3',
          number: 3,
          syllabusNumber: '23',
          title: 'Configuring Extended IPv4 ACLs (Numbered 100 & Named HTTP_ONLY)',
          tool: 'Cisco Packet Tracer (2911 Router)',
          aim: 'Configure, apply, and verify Extended Numbered ACL `100` (FTP + ICMP only) and Extended Named ACL `HTTP_ONLY` (HTTP + ICMP only).',
          theoryBrief: 'Extended ACLs (100–199, 2000–2699, or Named) filter on source IP, destination IP, protocol, and TCP/UDP port numbers — place them **closest to the source** to drop unwanted traffic early.',
          diagramId: 'prac-cs-lab3-topology',
          addressingTable: {
            caption: 'Exact Lab Manual IP Addressing Table (Practical-3)',
            headers: ['Device', 'Interface', 'IP Address', 'Subnet Mask', 'Default Gateway'],
            rows: [
              ['Router1 (2911)', 'G0/0', '172.22.34.61', '255.255.255.192 (/26)', '-'],
              ['Router1 (2911)', 'G0/1', '172.22.34.65', '255.255.255.224 (/27)', '-'],
              ['Router1 (2911)', 'G0/2', '172.22.34.97', '255.255.255.240 (/28)', '-'],
              ['Server0', 'NIC', '172.22.34.62', '255.255.255.192', '172.22.34.61'],
              ['PC1', 'NIC', '172.22.34.66', '255.255.255.224', '172.22.34.65'],
              ['PC2', 'NIC', '172.22.34.98', '255.255.255.240*', '172.22.34.97'],
            ],
          },
          steps: [
            'Configure Router1 interfaces G0/0, G0/1, G0/2 and verify Server0, PC1, PC2 ping cleanly (use `/28` mask `255.255.255.240` on PC2 to match G0/2).',
            'Create Numbered Extended ACL `100` permitting FTP (port 21) and ICMP from `172.22.34.64/27` (wildcard `0.0.0.31`) to `172.22.34.62`, apply `in` on `G0/1`.',
            'Create Named Extended ACL `HTTP_ONLY` permitting HTTP (`www`/80) and ICMP from `172.22.34.96/28` (wildcard `0.0.0.15`) to `172.22.34.62`, apply `in` on `G0/2`.',
            'Verify PC1 can FTP & ping Server0 (HTTP fails, ping PC2 fails); PC2 can browse `http://172.22.34.62` (FTP fails, ping PC1 fails).',
          ],
          codeBlocks: [
            {
              title: 'Router1 — Numbered ACL 100 & Named ACL HTTP_ONLY',
              language: 'ios',
              code: `enable
configure terminal

! Part 1: Permit FTP and ICMP from PC1 subnet (.64/27) -> Server (.62)
access-list 100 permit tcp 172.22.34.64 0.0.0.31 host 172.22.34.62 eq ftp
access-list 100 permit icmp 172.22.34.64 0.0.0.31 host 172.22.34.62
interface g0/1
 ip access-group 100 in
exit

! Part 2: Named ACL permitting HTTP and ICMP from PC2 subnet (.96/28) -> Server (.62)
ip access-list extended HTTP_ONLY
 permit tcp 172.22.34.96 0.0.0.15 host 172.22.34.62 eq www
 permit icmp 172.22.34.96 0.0.0.15 host 172.22.34.62
exit
interface g0/2
 ip access-group HTTP_ONLY in
end`,
            },
          ],
          verificationSteps: [
            'PC1: `ping 172.22.34.62` (OK), `ftp 172.22.34.62` (OK), Browser `http://172.22.34.62` (Request Timeout!).',
            'PC2: Browser `http://172.22.34.62` (Loads Cisco PT page!), `ftp 172.22.34.62` (Timed out!).',
            '`show access-lists` on Router1 displays hit counters for every ACE.',
          ],
          vivaQuestions: [
            { q: 'How do you calculate a wildcard mask from subnet mask `255.255.255.224`?', a: 'Subtract from `255.255.255.255`: `255 - 224 = 31` ⇒ `0.0.0.31`.' },
          ],
        },
        {
          id: 'cs-lab-4',
          number: 4,
          syllabusNumber: '25',
          title: 'Configure IP ACLs to Mitigate Attacks (VTY, Services & Anti-Spoofing)',
          tool: 'Cisco Packet Tracer (1941 Routers)',
          aim: 'Restrict router SSH VTY access strictly to management station PC-C, filter server services (permit DNS/SMTP/FTP, deny HTTPS 443), and block RFC 1918 spoofed inbound traffic.',
          theoryBrief: 'Combining VTY `access-class` filtering with egress/ingress anti-spoofing ACLs blocks unauthorized admin logins, narrows exposed server ports, and stops forged source IP packets.',
          addressingTable: {
            caption: 'Exact Lab Manual IP Addressing Table (Practical-4)',
            headers: ['Device', 'Interface', 'IP Address', 'Subnet Mask', 'Default Gateway'],
            rows: [
              ['R1', 'G0/0', '192.168.1.1', '255.255.255.0', '-'],
              ['R1', 'S0/1/0', '10.1.1.1', '255.255.255.252', '-'],
              ['R2', 'S0/1/0 / S0/1/1', '10.1.1.2 / 10.2.2.2', '255.255.255.252', '-'],
              ['R3', 'G0/0', '192.168.3.1', '255.255.255.0', '-'],
              ['R3', 'S0/1/0', '10.2.2.1', '255.255.255.252', '-'],
              ['PC-A (Server)', 'NIC', '192.168.1.3', '255.255.255.0', '192.168.1.1'],
              ['PC-C (Admin)', 'NIC', '192.168.3.3', '255.255.255.0', '192.168.3.1'],
            ],
          },
          steps: [
            'Enable SSHv2 (`SSHadmin` / `ciscosshpa55`) on R1, R2, and R3 and verify ping connectivity across RIP.',
            'Create Standard ACL `10` permitting ONLY `192.168.3.3` (PC-C) and apply via `access-class 10 in` on `line vty 0 4`.',
            'On R1, build ACL `120` allowing DNS/SMTP/FTP to Server `192.168.1.3` and denying HTTPS port `443`.',
            'On R3, apply ACL `110` on `g0/0 in` (permit only `192.168.3.0/24`) and anti-spoofing ACL `100` on `S0/1/0 in` denying spoofed RFC 1918, loopback, and multicast ranges.',
          ],
          codeBlocks: [
            {
              title: 'R1 & R3 — VTY Restriction, ACL 120 & Anti-Spoofing ACL 100/110',
              language: 'ios',
              code: `! --- R1: Part 2 — Allow SSH ONLY from PC-C (192.168.3.3) ---
access-list 10 permit 192.168.3.3
access-list 10 deny any
line vty 0 4
 access-class 10 in
exit

! --- R1: Part 3.1 & 3.2 — Server Service ACL 120 ---
access-list 120 permit udp any host 192.168.1.3 eq domain
access-list 120 permit tcp any host 192.168.1.3 eq smtp
access-list 120 permit tcp any host 192.168.1.3 eq ftp
access-list 120 deny tcp any host 192.168.1.3 eq 443

! --- R3: Part 3.3 — Anti-Spoofing ACL 110 & ACL 100 ---
access-list 110 permit ip 192.168.3.0 0.0.0.255 any
interface g0/0
 ip access-group 110 in
exit

access-list 100 permit tcp 10.0.0.0 0.255.255.255 eq 22 host 192.168.3.3
access-list 100 deny ip 10.0.0.0 0.255.255.255 any
access-list 100 deny ip 172.16.0.0 0.15.255.255 any
access-list 100 deny ip 192.168.0.0 0.0.255.255 any
access-list 100 deny ip 127.0.0.0 0.255.255.255 any
access-list 100 deny ip 224.0.0.0 15.255.255.255 any
access-list 100 permit ip any any
interface s0/1/0
 ip access-group 100 in
end`,
            },
          ],
          verificationSteps: [
            'From PC-C: `ssh -l SSHadmin 192.168.1.1` → SUCCEEDS.',
            'From PC-A: `ssh -l SSHadmin 192.168.1.1` → `% Connection refused by remote host`.',
            'From PC-C: FTP upload to `192.168.1.3` succeeds; HTTPS/HTTP denied by ACL 120.',
          ],
          vivaQuestions: [
            { q: 'Why use `access-class` on VTY lines instead of `ip access-group`?', a: '`ip access-group` filters routed traffic on physical interfaces; `access-class` restricts management sessions (SSH/Telnet) terminating on the router itself.' },
          ],
        },
        {
          id: 'cs-lab-5',
          number: 5,
          syllabusNumber: '24',
          title: 'Configuring IPv6 Access Control Lists (BLOCK-HTTP & BLOCK-ICMP)',
          tool: 'Cisco Packet Tracer (1941 Routers)',
          aim: 'Configure IPv6 routing, create named IPv6 ACLs `BLOCK-HTTP` and `BLOCK-ICMP`, and verify filtering behavior.',
          theoryBrief: 'All IPv6 ACLs are named extended ACLs and carry implicit `permit icmp any any nd-na/nd-ns` plus implicit `deny ipv6 any any` at the end so Neighbor Discovery keeps working.',
          diagramId: 'prac-cs-lab5-ipv6',
          addressingTable: {
            caption: 'Exact Lab Manual IPv6 Addressing Table (Practical-5)',
            headers: ['Device', 'Interface', 'IPv6 Address / Prefix', 'Link-Local / Gateway'],
            rows: [
              ['R0', 'S0/1/0', '2001:DB8:1:A001::1/64', 'FE80::1'],
              ['R1', 'S0/1/0', '2001:DB8:1:A001::2/64', 'FE80::1'],
              ['R1', 'G0/0', '2001:DB8:1:1::1/64', 'FE80::1'],
              ['R1', 'G0/1', '2001:DB8:1:2::1/64', 'FE80::1'],
              ['PC0 / PC1', 'NIC', '2001:DB8:1:1::2/64, ::3/64', 'GW: FE80::1'],
              ['PC2 / Server0', 'NIC', '2001:DB8:1:2::2/64, ::3/64', 'GW: FE80::1'],
            ],
          },
          steps: [
            'Enable `ipv6 unicast-routing` on R0 and R1 and configure global + link-local addresses.',
            'Part 1: Create `BLOCK-HTTP` denying TCP `www` and `443` to `host 2001:DB8:1:2::3` followed by `permit ipv6 any any`; apply `ipv6 traffic-filter BLOCK-HTTP in` on `G0/0`.',
            'Part 2: Create `BLOCK-ICMP` denying `icmp any any` followed by `permit ipv6 any any`; apply `out` on `G0/1`.',
          ],
          codeBlocks: [
            {
              title: 'R1 — IPv6 Interface & Named ACLs (BLOCK-HTTP & BLOCK-ICMP)',
              language: 'ios',
              code: `enable
configure terminal
ipv6 unicast-routing

interface s0/1/0
 ipv6 address 2001:DB8:1:A001::2/64
 ipv6 address FE80::1 link-local
 no shutdown
interface g0/0
 ipv6 address 2001:DB8:1:1::1/64
 ipv6 address FE80::1 link-local
 no shutdown
interface g0/1
 ipv6 address 2001:DB8:1:2::1/64
 ipv6 address FE80::1 link-local
 no shutdown
exit

! Part 1: Block HTTP & HTTPS to Server0, allow ICMP & other traffic
ipv6 access-list BLOCK-HTTP
 deny tcp any host 2001:DB8:1:2::3 eq www
 deny tcp any host 2001:DB8:1:2::3 eq 443
 permit ipv6 any any
exit
interface g0/0
 ipv6 traffic-filter BLOCK-HTTP in
exit

! Part 2: Block ICMP reaching Server0 subnet
ipv6 access-list BLOCK-ICMP
 deny icmp any any
 permit ipv6 any any
exit
interface g0/1
 ipv6 traffic-filter BLOCK-ICMP out
end`,
            },
          ],
          verificationSteps: [
            'After Part 1: From PC0, `http://2001:DB8:1:2::3` → Request Timeout; `ping 2001:DB8:1:2::3` → 0% loss (succeeds!).',
            'After Part 2: From PC0, `ping 2001:DB8:1:2::3` → `Destination host unreachable` (100% loss).',
          ],
          vivaQuestions: [
            { q: 'Which command applies an IPv6 ACL to an interface (unlike IPv4 `ip access-group`)?', a: '`ipv6 traffic-filter <NAME> in|out`.' },
          ],
        },
        {
          id: 'cs-lab-6',
          number: 6,
          syllabusNumber: '26',
          title: 'Configuring a Zone-Based Policy Firewall (ZPF) on R3',
          tool: 'Cisco Packet Tracer (1941 w/ securityk9)',
          aim: 'Enable the `securityk9` license on R3 and deploy a stateful Zone-Based Policy Firewall inspecting traffic from `IN-ZONE` (`G0/0`) to `OUT-ZONE` (`S0/1/0`).',
          theoryBrief: 'ZPF replaces legacy CBAC with security zones — traffic between different zones is **implicitly dropped** unless explicitly permitted/inspected by a `zone-pair` policy-map.',
          diagramId: 'prac-cs-lab6-zpf',
          steps: [
            'Activate `securityk9` license on R3, accept EULA (`yes`), save running-config, and `reload`.',
            'Confirm `securityk9` shows `Evaluation` / active under `show version`.',
            'Create zones `IN-ZONE` and `OUT-ZONE`, ACL `101` matching `192.168.3.0/24`.',
            'Build `class-map type inspect match-all IN-NET-CLASS-MAP`, `policy-map type inspect IN-2-OUT-PMAP`, and `zone-pair security IN-2-OUT-ZPAIR`.',
            'Assign `G0/0` to `IN-ZONE` and `S0/1/0` to `OUT-ZONE`.',
          ],
          codeBlocks: [
            {
              title: 'R3 — Enable securityk9 & Complete ZPF Policy',
              language: 'ios',
              code: `! Step 1: Enable Security Technology Package
enable
configure terminal
license boot module c1900 technology-package securityk9
! Type: yes
end
copy running-config startup-config
reload
! Verify after reboot: show version

! Step 2: Configure ZPF Zones, Class-Map, Policy-Map & Zone-Pair
configure terminal
zone security IN-ZONE
exit
zone security OUT-ZONE
exit
access-list 101 permit ip 192.168.3.0 0.0.0.255 any

class-map type inspect match-all IN-NET-CLASS-MAP
 match access-group 101
exit
policy-map type inspect IN-2-OUT-PMAP
 class type inspect IN-NET-CLASS-MAP
  inspect
 exit
exit
zone-pair security IN-2-OUT-ZPAIR source IN-ZONE destination OUT-ZONE
 service-policy type inspect IN-2-OUT-PMAP
exit

interface g0/0
 zone-member security IN-ZONE
interface s0/1/0
 zone-member security OUT-ZONE
end`,
            },
          ],
          verificationSteps: [
            'Ping from PC-A (`192.168.1.3`) → PC-C (`192.168.3.3`): **Request timed out (100% loss — blocked!)**.',
            'Ping from PC-C (`192.168.3.3`) → PC-A (`192.168.1.3`): **Reply received (0% loss — stateful return allowed!)**.',
          ],
          vivaQuestions: [
            { q: 'What are the 3 actions inside a ZPF policy-map?', a: '`inspect` (stateful tracking), `pass` (stateless one-way), and `drop` (block silently).' },
          ],
        },
        {
          id: 'cs-lab-7',
          number: 7,
          syllabusNumber: '27',
          title: 'DHCP Snooping and Dynamic ARP Inspection (DAI)',
          tool: 'Cisco Catalyst 2960/3560 Switch',
          aim: 'Prevent rogue DHCP servers and ARP spoofing / MITM attacks by enabling DHCP Snooping and Dynamic ARP Inspection.',
          theoryBrief: 'DHCP Snooping builds a trusted IP–MAC–Port binding table by marking only uplink ports as **trusted**. DAI validates every incoming ARP packet against that binding table, dropping forged ARPs instantly.',
          steps: [
            'Enable global DHCP Snooping and specify target VLANs (`10` or `1`).',
            'Mark the legitimate DHCP server / router uplink (`G0/1`) as `ip dhcp snooping trust`; leave access ports untrusted with rate-limiting.',
            'Enable Dynamic ARP Inspection (`ip arp inspection vlan 10`) and mark the same uplink `ip arp inspection trust`.',
            'Verify binding table and inspection drop counters.',
          ],
          codeBlocks: [
            {
              title: 'Switch — DHCP Snooping + DAI Hardening',
              language: 'ios',
              code: `enable
configure terminal
ip dhcp snooping
ip dhcp snooping vlan 10
no ip dhcp snooping information option

! Uplink connected to real DHCP server / router
interface g0/1
 ip dhcp snooping trust
 ip arp inspection trust
exit

! Untrusted user access ports (rate-limited)
interface range f0/1 - 22
 ip dhcp snooping limit rate 15
 ip arp inspection limit rate 15
exit

! Enable DAI using DHCP Snooping binding table
ip arp inspection vlan 10
end`,
            },
          ],
          verificationSteps: [
            '`show ip dhcp snooping binding` displays learned IP, MAC, VLAN, and Port entries.',
            '`show ip arp inspection statistics vlan 10` shows forwarded vs dropped forged ARPs.',
          ],
          vivaQuestions: [
            { q: 'Why must DHCP Snooping be configured BEFORE Dynamic ARP Inspection?', a: 'DAI consults the DHCP Snooping binding database to confirm whether IP-to-MAC ARP claims are legitimate.' },
          ],
        },
        {
          id: 'cs-lab-8',
          number: 8,
          syllabusNumber: '28',
          title: 'Configure Cisco IOS Intrusion Prevention System (IPS) via CLI',
          tool: 'Cisco Packet Tracer (1941 w/ securityk9)',
          aim: 'Enable Cisco IOS IPS on R1, load `ios_ips basic` signatures, enable Syslog alerts, customize Signature `2004 0` (ICMP echo) to drop inline, and verify blocking.',
          theoryBrief: 'IOS IPS runs inline inside a Cisco router, inspecting packets against signature definitions and taking automated actions (`produce-alert`, `deny-packet-inline`).',
          addressingTable: {
            caption: 'Exact Lab Manual IP Addressing Table (PDF Practical-7)',
            headers: ['Device', 'Interface', 'IP Address', 'Subnet Mask', 'Default Gateway'],
            rows: [
              ['R1', 'G0/0 / S0/1/0', '192.168.1.1 / 10.1.1.1', '255.255.255.0 / .252', '-'],
              ['R2', 'S0/1/0 / S0/1/1', '10.1.1.2 / 10.2.2.2', '255.255.255.252', '-'],
              ['R3', 'G0/0 / S0/1/0', '192.168.3.1 / 10.2.2.1', '255.255.255.0 / .252', '-'],
              ['PC-1 (Syslog/NTP)', 'NIC', '192.168.1.3', '255.255.255.0', '192.168.1.1'],
              ['PC-2', 'NIC', '192.168.1.2', '255.255.255.0', '192.168.1.1'],
              ['PC-3', 'NIC', '192.168.3.3', '255.255.255.0', '192.168.3.1'],
            ],
          },
          steps: [
            'Activate `securityk9` license on R1, save, and reload.',
            'Configure NTP and Syslog pointing to PC-1 (`192.168.1.3`).',
            'Create flash directory `mkdir ipsdir`, assign `ip ips config location flash:ipsdir`, name `iosips`, and enable `ip ips notify log`.',
            'Retire `category all`, un-retire `category ios_ips basic`.',
            'Apply `ip ips iosips out` on `G0/0` and customize Signature `2004 0` to `enabled true`, `produce-alert`, and `deny-packet-inline`.',
          ],
          codeBlocks: [
            {
              title: 'R1 — Full Cisco IOS IPS Configuration',
              language: 'ios',
              code: `! Enable securityk9 + reload first, then create flash dir in privileged mode:
mkdir ipsdir

configure terminal
ntp server 192.168.1.3
ntp update-calendar
service timestamps log datetime msec
logging host 192.168.1.3

ip ips config location flash:ipsdir
ip ips name iosips
ip ips notify log

ip ips signature-category
 category all
  retired true
 exit
 category ios_ips basic
  retired false
 exit
exit
! Confirm: [confirm] -> compiles ~288 signatures

interface g0/0
 ip ips iosips out
exit

! Modify Signature 2004 0 (ICMP Echo Request) to Alert + Drop Inline
ip ips signature-definition
 signature 2004 0
  status
   retired false
   enabled true
  exit
  engine
   event-action produce-alert
   event-action deny-packet-inline
  exit
 exit
exit
end`,
            },
          ],
          verificationSteps: [
            'Ping **PC-2 → PC-3** (`192.168.3.3`): **0% loss (ALLOWED)**.',
            'Ping **PC-3 → PC-2** (`192.168.1.2`): **100% loss (BLOCKED inline outbound on R1 G0/0!)**.',
            'Check PC-1 Syslog viewer → `%IPS-4-SIGNATURE: Sig:2004` alerts recorded!',
          ],
          vivaQuestions: [
            { q: 'What does Signature `2004 0` detect in IOS IPS?', a: 'Standard ICMP Echo Request (ping) packets.' },
            { q: 'What happens if `deny-packet-inline` is omitted?', a: 'IPS acts like passive IDS: logs an alert without dropping the packet.' },
          ],
        },
        {
          id: 'cs-lab-9',
          number: 9,
          syllabusNumber: '29',
          title: 'Implementing Layer 2 Security (STP Root Guard, PortFast & Port Security)',
          tool: 'Cisco Packet Tracer (3560 + 2950/2960)',
          aim: 'Prevent STP manipulation attacks using Primary/Secondary Root Bridge & Root Guard, and stop CAM table overflow using Port Security + shutting unused ports.',
          theoryBrief: 'Attackers send forged superior BPDUs to hijack the Spanning Tree Root Bridge or flood bogus MAC addresses to turn switches into sniffing hubs. Root Guard and Port Security neutralize both threats.',
          diagramId: 'prac-cs-lab8-l2',
          steps: [
            'On **Central** (3560-24PS), force `spanning-tree vlan 1 root primary`.',
            'On **SW-1**, set `root secondary` and enable `spanning-tree guard root` on ports `f0/23-24`.',
            'On **SW-2**, enable `spanning-tree guard root` on ports `f0/23-24`.',
            'On **SW-A** and **SW-B**: enable `portfast` on host ports `f0/1-4`, configure `switchport mode access`, `port-security`, `maximum 2`, `violation shutdown`, `mac-address sticky` on `f0/1-22`, and `shutdown` unused `f0/5-22`.',
          ],
          codeBlocks: [
            {
              title: 'Central, SW-1, SW-2, SW-A & SW-B — Exact Manual Commands',
              language: 'ios',
              code: `! --- Central (3560-24PS Multilayer Switch) ---
hostname Central
spanning-tree vlan 1 root primary

! --- SW-1 ---
hostname SW-1
spanning-tree vlan 1 root secondary
interface range f0/23 - 24
 spanning-tree guard root
exit

! --- SW-2 ---
hostname SW-2
interface range f0/23 - 24
 spanning-tree guard root
exit

! --- SW-A & SW-B (Run on both access switches) ---
hostname SW-A
interface range f0/1 - 4
 spanning-tree portfast
exit
interface range f0/1 - 22
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation shutdown
 switchport port-security mac-address sticky
exit
interface range f0/5 - 22
 shutdown
end`,
            },
          ],
          verificationSteps: [
            '`show port-security interface f0/1` → confirms `Port Security: Enabled`, `Violation Mode: Shutdown`, `Maximum MAC Addresses: 2`.',
            '`show spanning-tree vlan 1` on Central confirms "This bridge is the root".',
          ],
          vivaQuestions: [
            { q: 'Compare `protect`, `restrict`, and `shutdown` port-security violation modes.', a: '`protect` silently drops; `restrict` drops + logs/increments counter; `shutdown` (default) err-disables the port + alerts.' },
          ],
        },
        {
          id: 'cs-lab-10',
          number: 10,
          syllabusNumber: '30',
          title: 'Implementing Layer 2 VLAN Security (Trunk Hardening & Native VLAN)',
          tool: 'Cisco Catalyst Switch',
          aim: 'Mitigate VLAN hopping (switch spoofing & double-tagging) by disabling DTP, hard-coding trunks, changing Native VLAN away from 1, and pruning VLANs.',
          theoryBrief: 'Default `dynamic desirable` ports allow attackers to negotiate fake trunks (Switch Spoofing). Keeping Native VLAN on 1 invites Double-Tagging attacks.',
          steps: [
            'Create VLAN 10 (Staff), VLAN 99 (Native), and VLAN 999 (Parking/Dead).',
            'Hard-code trunk uplink `f0/24` with `mode trunk`, `nonegotiate` (DTP off), `native vlan 99`, and `allowed vlan 10,99`.',
            'Move all unused ports to `vlan 999` and `shutdown`.',
          ],
          codeBlocks: [
            {
              title: 'Switch — Hardened 802.1Q Trunk Link',
              language: 'ios',
              code: `configure terminal
vlan 10
 name STAFF
vlan 99
 name NATIVE_MGMT
vlan 999
 name UNUSED_BLACKHOLE
exit

interface f0/24
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport nonegotiate
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,99
exit

interface range f0/10 - 23
 switchport mode access
 switchport access vlan 999
 shutdown
end`,
            },
          ],
          verificationSteps: ['`show interfaces trunk` verifies Native VLAN = 99 and Allowed VLANs = 10,99.'],
          vivaQuestions: [
            { q: 'What does `switchport nonegotiate` disable?', a: 'It turns off DTP (Dynamic Trunking Protocol) frames so attackers cannot spoof a trunk link.' },
          ],
        },
        {
          id: 'cs-lab-11',
          number: 11,
          syllabusNumber: '31',
          title: 'Configure and Verify a Site-to-Site IPsec VPN Using CLI',
          tool: 'Cisco Packet Tracer (1941 w/ securityk9)',
          aim: 'Establish an encrypted Site-to-Site IPsec ESP tunnel between R1 (`192.168.1.0/24`) and R3 (`192.168.3.0/24`) using ISAKMP Phase 1 and Transform-Set Phase 2.',
          theoryBrief: 'IPsec builds encrypted tunnels across untrusted WAN links in two phases: **ISAKMP/IKE Phase 1** negotiates a secure channel (UDP 500), and **IPsec Phase 2** applies ESP encryption + HMAC authentication to interesting traffic.',
          diagramId: 'prac-cs-ipsec-asa',
          steps: [
            'Enable `securityk9` license on R1 & R3 and confirm baseline reachability across R2.',
            'Define interesting traffic ACL `110` matching LAN-to-LAN subnets.',
            'Configure ISAKMP Policy `10` (AES, SHA, Pre-Share, DH Group 2) + shared key `VPNpa55`.',
            'Configure IPsec Transform-Set `VPN-SET` (`esp-aes esp-sha-hmac`) + Crypto Map `VPN-MAP` bound to Serial WAN interface.',
          ],
          codeBlocks: [
            {
              title: 'R1 — Site-to-Site IPsec VPN (Mirror IPs/ACL on R3)',
              language: 'ios',
              code: `configure terminal
! 1. Interesting traffic ACL
access-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255

! 2. IKE Phase 1 (ISAKMP)
crypto isakmp policy 10
 encryption aes
 hash sha
 authentication pre-share
 group 2
 lifetime 86400
exit
crypto isakmp key VPNpa55 address 10.2.2.1

! 3. IKE Phase 2 (Transform-Set)
crypto ipsec transform-set VPN-SET esp-aes esp-sha-hmac

! 4. Crypto Map applied to outbound Serial interface
crypto map VPN-MAP 10 ipsec-isakmp
 set peer 10.2.2.1
 set transform-set VPN-SET
 match address 110
exit
interface s0/1/0
 crypto map VPN-MAP
end`,
            },
          ],
          verificationSteps: [
            'Ping `192.168.3.3` from `192.168.1.3` to trigger tunnel negotiation.',
            '`show crypto isakmp sa` → `QM_IDLE ACTIVE`; `show crypto ipsec sa` → increasing `#pkts encaps / decaps`.',
          ],
          vivaQuestions: [
            { q: 'Which IP protocol number does ESP use?', a: 'IP Protocol 50 (AH uses 51; IKE uses UDP 500).' },
          ],
        },
        {
          id: 'cs-lab-12',
          number: 12,
          syllabusNumber: '32',
          title: 'Configuring Cisco ASA 5505/5506 Basic Settings & Firewall Using CLI',
          tool: 'Cisco ASA CLI (Packet Tracer)',
          aim: 'Configure ASA `inside` (security-level 100) and `outside` (security-level 0) interfaces, dynamic PAT/NAT, default route, ICMP inspection, and SSH management.',
          theoryBrief: 'Cisco Adaptive Security Appliance (ASA) enforces strict stateful security levels (0 = untrusted outside, 100 = trusted inside): higher-to-lower traffic flows out freely, while return ICMP needs explicit inspection.',
          steps: [
            'Assign VLAN/interface IPs and `nameif inside` (`security-level 100`) and `nameif outside` (`security-level 0`).',
            'Configure static default route pointing to ISP router.',
            'Add dynamic PAT (`object network INSIDE-NET` → `nat (inside,outside) dynamic interface`).',
            'Enable `inspect icmp` inside default global inspection policy so internal pings receive replies.',
          ],
          codeBlocks: [
            {
              title: 'Cisco ASA Basic Firewall + PAT + ICMP Inspect',
              language: 'ios',
              code: `enable
configure terminal
hostname ASA-FW

interface vlan 1
 nameif inside
 security-level 100
 ip address 192.168.1.1 255.255.255.0
exit
interface vlan 2
 nameif outside
 security-level 0
 ip address 209.165.200.226 255.255.255.248
exit

route outside 0.0.0.0 0.0.0.0 209.165.200.225

object network INSIDE-NET
 subnet 192.168.1.0 255.255.255.0
 nat (inside,outside) dynamic interface
exit

policy-map global_policy
 class inspection_default
  inspect icmp
exit
end`,
            },
          ],
          verificationSteps: ['`show xlate`, `show nameif`, and ping external host from inside PC successfully.'],
          vivaQuestions: [
            { q: 'What is the default security level of `inside` vs `outside`?', a: '`inside` = 100 (most trusted), `outside` = 0 (untrusted); traffic from 0 → 100 requires an explicit ACL.' },
          ],
        },
        {
          id: 'cs-lab-13',
          number: 13,
          syllabusNumber: '33',
          title: 'Exploring Processes, Threads, Handles & Registry (Windows SysInternals Suite)',
          tool: 'Microsoft SysInternals Suite',
          aim: 'Inspect running processes, loaded DLLs, file/registry handles, threads, and persistence autorun entries using Process Explorer, Process Monitor, and Autoruns.',
          theoryBrief: 'SysInternals tools expose deep OS internals hidden by basic Task Manager — helping incident responders spot disguised malware, suspicious unsigned DLLs, and stealthy Registry Run keys.',
          steps: [
            'Download official SysInternals Suite from Microsoft Learn and extract to `C:\\Sysinternals`.',
            'Launch **Process Explorer (`procexp64.exe`)** as Administrator → enable Lower Pane View (Handles / DLLs), inspect parent-child tree & VirusTotal hashes.',
            'Launch **Process Monitor (`procmon.exe`)** → add filter `Process Name is notepad.exe` → capture real-time Registry, File System, and Network calls.',
            'Launch **Autoruns (`autoruns64.exe`)** → check `Logon`, `Services`, and `Scheduled Tasks` tabs with **Verify Code Signatures** enabled.',
          ],
          codeBlocks: [
            {
              title: 'Quick PowerShell / CLI Launch & Handle Check',
              language: 'powershell',
              code: `# Run inside C:\\Sysinternals (Admin PowerShell)
.\\procexp64.exe /t          # Process tree + handles + CPU/GPU
.\\autoruns64.exe            # Audit startup persistence keys
.\\handle64.exe -a notepad   # List exact open file/registry handles
.\\sigcheck64.exe -u -e C:\\Windows\\System32  # Flag unsigned binaries`,
            },
          ],
          expectedOutput: 'Process tree showing signed Microsoft parent processes (`explorer.exe → notepad.exe`), live `RegQueryValue` events in Procmon, and verified startup signatures in Autoruns.',
          vivaQuestions: [
            { q: 'Which Registry hive commonly hides user-level malware startup entries?', a: '`HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`.' },
          ],
        },
        {
          id: 'cs-lab-14',
          number: 14,
          syllabusNumber: '34',
          title: 'Port Scanning & Service Detection with Nmap',
          tool: 'Nmap (Authorized Lab Subnet Only)',
          aim: 'Use Nmap to discover active lab hosts, open TCP/UDP ports, running service versions, and OS fingerprints.',
          theoryBrief: 'Nmap probes target sockets to classify ports as **open** (service listening), **closed** (RST returned), or **filtered** (firewall dropping probes). Only scan networks you own or have explicit permission to test!',
          steps: [
            'Identify your authorized lab IP subnet (`ipconfig` / `ip a`).',
            'Run host discovery ping sweep (`nmap -sn`).',
            'Run stealth TCP SYN scan (`-sS`), service version scan (`-sV`), and OS detection (`-O`) against `localhost` or lab VM.',
            'Interpret open/closed/filtered output table and document unnecessary open services to close.',
          ],
          codeBlocks: [
            {
              title: 'Essential Nmap Lab Commands',
              language: 'bash',
              code: `# 1. Ping Sweep (discover live hosts on authorized lab subnet)
nmap -sn 192.168.56.0/24

# 2. TCP SYN (Half-Open Stealth) Scan — top 1000 ports
sudo nmap -sS 192.168.56.101

# 3. Service / Version Detection + Default NSE Scripts
nmap -sV -sC -p 21,22,80,443,3306 192.168.56.101

# 4. Aggressive OS + Version + Traceroute Scan
sudo nmap -A 192.168.56.101

# 5. Save results cleanly for report
nmap -sV -oN scan_report.txt 127.0.0.1`,
            },
          ],
          expectedOutput: 'Tabular report listing PORT (e.g., `22/tcp`, `80/tcp`), STATE (`open`/`closed`/`filtered`), SERVICE (`ssh`/`http`), and VERSION string.',
          vivaQuestions: [
            { q: 'Why is `-sS` (SYN scan) called a half-open scan?', a: 'Nmap sends SYN, receives SYN-ACK, and immediately replies with RST — never completing the full TCP 3-way handshake.' },
          ],
        },
        {
          id: 'cs-lab-15',
          number: 15,
          syllabusNumber: '35',
          title: 'Wireshark: Observing TCP 3-Way Handshake & Examining UDP DNS Capture',
          tool: 'Wireshark',
          aim: 'Capture live traffic in Wireshark to inspect TCP 3-way handshake flags/sequence numbers (`SYN`, `SYN-ACK`, `ACK`) and UDP DNS query/response packets.',
          theoryBrief: 'TCP establishes reliable sessions via `SYN (Seq=0) → SYN-ACK (Seq=0, Ack=1) → ACK (Seq=1, Ack=1)`. DNS typically uses connectionless UDP port 53 for fast hostname-to-IP lookups.',
          steps: [
            'Open Wireshark, select active Wi-Fi/Ethernet adapter, click blue shark-fin Start Capture.',
            'Run `nslookup example.com` and visit `http://example.com` (or `curl http://example.com`).',
            'Stop capture. Filter `tcp.flags.syn == 1 or (tcp.flags.ack == 1 and tcp.seq == 1)` to isolate the 3-way handshake.',
            'Filter `dns` to inspect Standard Query (`UDP Dst Port 53`) and Response (`A` record IPv4 address).',
          ],
          codeBlocks: [
            {
              title: 'Wireshark Display Filters (TCP Handshake & DNS)',
              language: 'text',
              code: `# Isolate TCP SYN & SYN-ACK frames
tcp.flags.syn == 1

# Follow one complete TCP stream cleanly
tcp.stream eq 0

# Filter UDP DNS queries & responses (Port 53)
dns && udp.port == 53
dns.flags.response == 1

# Optional terminal triggers
nslookup example.com
curl -I http://example.com`,
            },
          ],
          expectedOutput: 'Three ordered TCP handshake packets showing relative Seq/Ack increments + DNS Query containing hostname and DNS Response returning resolved IPv4/IPv6 addresses.',
          vivaQuestions: [
            { q: 'Why does DNS prefer UDP over TCP for standard queries?', a: 'Single-packet UDP eliminates TCP 3-way handshake latency; DNS switches to TCP only for responses >512 bytes or zone transfers.' },
          ],
        },
        {
          id: 'cs-lab-16',
          number: 16,
          syllabusNumber: '36',
          title: 'Wireshark: Examining Plaintext FTP and TFTP Captures',
          tool: 'Wireshark',
          aim: 'Capture and inspect insecure plaintext credentials inside FTP (TCP 21/20) and unauthenticated UDP file transfer inside TFTP (UDP 69).',
          theoryBrief: 'Legacy FTP sends `USER` and `PASS` commands in readable ASCII clear text (always replace with **SFTP/SSH** or **FTPS**!). TFTP uses lightweight UDP port 69 with zero authentication.',
          steps: [
            'Start Wireshark capture on the lab loopback/LAN interface.',
            'Connect to a local test FTP server and upload/list a small file; apply display filter `ftp || ftp-data`.',
            'Right-click an FTP frame → **Follow → TCP Stream** to view plaintext `USER`/`PASS` credentials exposed!',
            'Perform a local TFTP file transfer; filter `tftp` to examine `RRQ` (Read Request), `WRQ` (Write Request), `DATA` (512-byte blocks), and `ACK` frames.',
          ],
          codeBlocks: [
            {
              title: 'Wireshark Filters (FTP & TFTP)',
              language: 'text',
              code: `# FTP Control (TCP 21) and Data (TCP 20 / Passive high port)
ftp || ftp-data
ftp.request.command == "USER" || ftp.request.command == "PASS"

# TFTP (UDP 69 -> ephemeral TID port)
tftp
tftp.opcode == 1   # RRQ (Read Request)
tftp.opcode == 2   # WRQ (Write Request)
tftp.opcode == 3   # DATA block (512 bytes)
tftp.opcode == 4   # ACK`,
            },
          ],
          expectedOutput: 'TCP Stream exposes readable `USER`/`PASS` lines proving why FTP is insecure; TFTP shows sequential 512-byte `DATA` + `ACK` lockstep packets.',
          vivaQuestions: [
            { q: 'Which secure alternative replaces plaintext FTP over port 22?', a: 'SFTP (SSH File Transfer Protocol) over TCP port 22.' },
            { q: 'What port and block size does TFTP use?', a: 'UDP port 69 initially; transfers data in fixed 512-byte blocks.' },
          ],
        },
      ],
    },
  ],
  cheatSheet: [
    { term: 'VLOOKUP Exact', category: 'Mod 1', definition: '=VLOOKUP(val, $A$2:$D$6, col, FALSE) — always lock range & pass FALSE.' },
    { term: 'ROLAP / MOLAP / HOLAP', category: 'Mod 1', definition: 'RDBMS tables (scale), MD cube arrays (fastest), Hybrid (balance).' },
    { term: 'Power BI DAX DIVIDE', category: 'Mod 1', definition: 'DIVIDE(a, b, 0) prevents #DIV/0 errors in KPI measures.' },
    { term: 'OSPF MD5 Auth', category: 'Mod 2', definition: '`area X authentication message-digest` + `ip ospf message-digest-key 1 md5 KEY`.' },
    { term: 'Local AAA Enable', category: 'Mod 2', definition: '`aaa new-model` → `aaa authentication login default local` → `login authentication default`.' },
    { term: 'Wildcard Mask Rule', category: 'Mod 2', definition: '255.255.255.255 − Subnet Mask (e.g., /27 .224 → `0.0.0.31`).' },
    { term: 'IPv6 ACL Apply', category: 'Mod 2', definition: '`ipv6 traffic-filter <NAME> in|out` (always end with `permit ipv6 any any`).' },
    { term: 'ZPF Zone Rule', category: 'Mod 2', definition: 'Traffic between zones drops implicitly until `zone-pair` applies `inspect`.' },
    { term: 'Cisco IPS Sig 2004 0', category: 'Mod 2', definition: 'ICMP Echo signature; add `produce-alert` + `deny-packet-inline`.' },
    { term: 'Port Security Sticky', category: 'Mod 2', definition: '`switchport port-security maximum 2`, `violation shutdown`, `mac-address sticky`.' },
    { term: 'Nmap Quick Flags', category: 'Mod 2', definition: '`-sn` ping sweep, `-sS` SYN scan, `-sV` version, `-O` OS detect.' },
    { term: 'Key Ports', category: 'Mod 2', definition: 'FTP 20/21, SSH/SFTP 22, DNS 53, TFTP 69/UDP, HTTP 80, HTTPS 443, Syslog 514/UDP.' },
  ],
  quiz: [
    { id: 'dc-q1', module: 1, question: 'Which Excel tool solves backward for a single input value to achieve a target profit cell?', options: ['PivotChart', 'Goal Seek', 'HLOOKUP', 'Conditional Formatting'], correctIndex: 1, explanation: 'Goal Seek varies one input cell until the target formula cell hits the desired value.' },
    { id: 'dc-q2', module: 1, question: 'In Excel `VLOOKUP(lookup, table, col, FALSE)`, what does `FALSE` enforce?', options: ['Approximate match', 'Exact match', 'Horizontal lookup', 'Ignore blanks'], correctIndex: 1, explanation: 'FALSE requires an exact match (TRUE/omitted looks for sorted approximate match).' },
    { id: 'dc-q3', module: 1, question: 'Which OLAP storage model pre-computes aggregations in multidimensional arrays for fastest queries?', options: ['ROLAP', 'MOLAP', 'FLAT', 'CSV'], correctIndex: 1, explanation: 'MOLAP stores pre-aggregated cubes in specialized multidimensional storage.' },
    { id: 'dc-q4', module: 1, question: 'Which Python library provides `DecisionTreeClassifier`, `KMeans`, and `LogisticRegression`?', options: ['matplotlib', 'scikit-learn', 'requests', 'flask'], correctIndex: 1, explanation: 'scikit-learn (`sklearn`) is the standard ML toolkit used across Labs 3–6.' },
    { id: 'dc-q5', module: 1, question: 'Which Power BI visual clearly plots Total Sales (X) vs Total Profit (Y) per Sub-Category?', options: ['Card', 'Scatter Chart', 'Slicer', 'Table Header'], correctIndex: 1, explanation: 'Scatter charts highlight two-variable correlations and profit outliers.' },
    { id: 'dc-q6', module: 1, question: 'In a Star Schema Data Warehouse, numeric sales metrics (`TotalAmount`, `Qty`) live in the:', options: ['Dimension Table', 'Fact Table', 'Slicer', 'XML Schema'], correctIndex: 1, explanation: 'Fact tables hold quantitative metrics and foreign keys to descriptive Dimension tables.' },
    { id: 'dc-q7', module: 1, question: 'What is the main advantage of wrapping `VLOOKUP` inside `IFERROR(..., "Not Found")`?', options: ['Sorts rows', 'Prevents `#N/A` errors from breaking dashboards', 'Converts text to charts', 'Creates SQL views'], correctIndex: 1, explanation: '`IFERROR` shows clean human-friendly text when a lookup key is absent.' },
    { id: 'dc-q8', module: 1, question: 'Why is `StandardScaler` applied before KNN and K-Means?', options: ['Removes column names', 'Balances feature scales for Euclidean distance', 'Converts CSV to PDF', 'Encrypts labels'], correctIndex: 1, explanation: 'Large-range numeric features dominate distance math unless standardized.' },
    { id: 'dc-q9', module: 2, question: 'What is the wildcard mask corresponding to subnet mask `255.255.255.240` (/28)?', options: ['0.0.0.31', '0.0.0.15', '0.0.0.7', '0.0.0.255'], correctIndex: 1, explanation: '255 - 240 = 15 ⇒ `0.0.0.15`.' },
    { id: 'dc-q10', module: 2, question: 'Which port and transport protocol does Syslog use by default in Cisco Lab 1?', options: ['TCP 22', 'UDP 514', 'TCP 80', 'UDP 69'], correctIndex: 1, explanation: 'Syslog messages travel over UDP port 514 to the logging host.' },
    { id: 'dc-q11', module: 2, question: 'Which command enables Cisco’s global AAA framework before defining login method lists?', options: ['aaa start', 'aaa new-model', 'enable aaa', 'ip aaa on'], correctIndex: 1, explanation: '`aaa new-model` activates AAA globally on Cisco IOS.' },
    { id: 'dc-q12', module: 2, question: 'Which Cisco command applies an IPv6 ACL named `BLOCK-HTTP` inbound on `G0/0`?', options: ['ip access-group BLOCK-HTTP in', 'ipv6 traffic-filter BLOCK-HTTP in', 'ipv6 access-class BLOCK-HTTP in', 'zone-member BLOCK-HTTP'], correctIndex: 1, explanation: 'IPv6 ACLs use `ipv6 traffic-filter <name> in|out`.' },
    { id: 'dc-q13', module: 2, question: 'Which technology package license must be activated on a Cisco 1941 router before configuring ZPF or IOS IPS?', options: ['datak9', 'securityk9', 'uck9', 'voicek9'], correctIndex: 1, explanation: '`license boot module c1900 technology-package securityk9` enables ZPF, IPS, and IPsec VPN.' },
    { id: 'dc-q14', module: 2, question: 'Which Cisco IOS IPS signature number matches standard ICMP Echo Request (ping) in Lab 8?', options: ['1001 0', '2004 0', '443 0', '8080 1'], correctIndex: 1, explanation: 'Signature `2004 0` matches ICMP Echo Request packets.' },
    { id: 'dc-q15', module: 2, question: 'Which switch feature prevents an unauthorized user from injecting superior BPDUs to hijack the STP Root Bridge?', options: ['PortFast', 'Root Guard (`spanning-tree guard root`)', 'VTP Server', 'Syslog'], correctIndex: 1, explanation: 'Root Guard puts ports receiving superior BPDUs into root-inconsistent blocking state.' },
    { id: 'dc-q16', module: 2, question: 'Which Wireshark-observable protocol transmits `USER` and `PASS` credentials in readable plaintext?', options: ['SSH', 'SFTP', 'FTP (TCP 21)', 'HTTPS'], correctIndex: 2, explanation: 'Legacy FTP lacks encryption — always prefer SFTP or FTPS.' },
    { id: 'dc-q17', module: 2, question: 'Which Nmap flag performs a half-open TCP SYN stealth scan?', options: ['-sn', '-sS', '-sU', '-oN'], correctIndex: 1, explanation: '`-sS` sends SYN and tears down with RST before finishing the handshake.' },
    { id: 'dc-q18', module: 2, question: 'Which security feature relies directly on the DHCP Snooping binding table to drop spoofed ARP packets?', options: ['Root Guard', 'Dynamic ARP Inspection (DAI)', 'NTP', 'TFTP'], correctIndex: 1, explanation: 'DAI cross-checks incoming ARP frames against DHCP Snooping bindings.' },
  ],
};
