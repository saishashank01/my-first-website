
import pandas as pd

# Load sales data
df = pd.read_csv("sales_data.csv")

# Calculate revenue
df["Revenue"] = df["Quantity"] * df["UnitPrice"]

# Display sales data
print("RETAIL SALES DATA")
print(df)

# Calculate total revenue
total_sales = df["Revenue"].sum()
print("\nTotal Sales: ₹", total_sales)

# Calculate total orders
total_orders = len(df)
print("Total Orders:", total_orders)

# Find best-selling products by quantity
product_sales = df.groupby("Product")["Quantity"].sum()

print("\nQuantity Sold by Product:")
print(product_sales)

# Find category-wise revenue
category_sales = df.groupby("Category")["Revenue"].sum()

print("\nRevenue by Category:")
print(category_sales)
# Find highest revenue product
product_revenue = df.groupby("Product")["Revenue"].sum()

best_product = product_revenue.idxmax()
highest_revenue = product_revenue.max()

print("\nHighest Revenue Product:")
print(best_product)

print("Revenue: ₹", highest_revenue)
import matplotlib.pyplot as plt

# Product-wise revenue chart
product_revenue = df.groupby("Product")["Revenue"].sum()

plt.figure(figsize=(10, 5))

product_revenue.plot(kind="bar")

plt.title("Revenue by Product")
plt.xlabel("Product")
plt.ylabel("Revenue (₹)")

plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig("revenue_by_product.png")
plt.show()
import matplotlib.pyplot as plt

# Product-wise revenue chart
product_revenue = df.groupby("Product")["Revenue"].sum()

plt.figure(figsize=(10, 5))

product_revenue.plot(kind="bar")

plt.title("Revenue by Product")
plt.xlabel("Product")
plt.ylabel("Revenue (₹)")

plt.xticks(rotation=45)
plt.tight_layout()

plt.show()