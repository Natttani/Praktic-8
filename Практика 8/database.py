import sqlite3
from models import Product, Category, ProductResponse

class Database:
    def __init__(self, db_name="products.db"):
        self.db_name = db_name
    
    def get_connection(self):
        return sqlite3.connect(self.db_name)
    
    def get_all_products(self):
        conn = self.get_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT p.id, p.name, p.description, p.price, 
                   c.name as category_name, p.image_url
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
        """)
        
        products = []
        for row in cursor.fetchall():
            products.append({
                "id": row[0],
                "name": row[1],
                "description": row[2],
                "price": row[3],
                "category_name": row[4],
                "image_url": row[5]
            })
        
        conn.close()
        return products
    
    def get_product_by_id(self, product_id: int):
        conn = self.get_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT p.id, p.name, p.description, p.price, 
                   c.name as category_name, p.image_url
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.id = ?
        """, (product_id,))
        
        row = cursor.fetchone()
        conn.close()
        
        if row:
            return {
                "id": row[0],
                "name": row[1],
                "description": row[2],
                "price": row[3],
                "category_name": row[4],
                "image_url": row[5]
            }
        return None