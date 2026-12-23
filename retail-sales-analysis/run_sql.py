import sqlite3

conn = sqlite3.connect("sales.db")
cursor = conn.cursor()

cursor.execute("""
SELECT Product, SUM(Quantity) AS Total_Quantity
FROM sales_data
GROUP BY Product
ORDER BY Total_Quantity DESC;
""")

results = cursor.fetchall()

print("Product-wise Quantity Sold:")

for row in results:
    print(row[0], ":", row[1])

conn.close()