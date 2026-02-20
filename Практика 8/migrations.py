import sqlite3
import os

def run_migrations():
    if os.path.exists("products.db"):
        os.remove("products.db")
    
    conn = sqlite3.connect("products.db")
    cursor = conn.cursor()
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            description TEXT
        )
    """)
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            category_id INTEGER,
            image_url TEXT,
            FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
        )
    """)
    
    categories = [
        ("Электроника", "Различные электронные устройства и гаджеты"),
        ("Одежда", "Модная одежда для всех возрастов"),
        ("Книги", "Художественная и учебная литература"),
        ("Спорт", "Спортивные товары и инвентарь")
    ]
    
    cursor.executemany(
        "INSERT INTO categories (name, description) VALUES (?, ?)",
        categories
    )
    
    products = [
        ("Смартфон X", "Новый смартфон с отличной камерой", 50000, 1, "/static/images/phone.jpg"),
        ("Ноутбук Pro", "Мощный ноутбук для работы и игр", 85000, 1, "/static/images/laptop.jpg"),
        ("Футболка", "Хлопковая футболка", 1500, 2, "/static/images/tshirt.jpg"),
        ("Джинсы", "Классические джинсы", 3500, 2, "/static/images/jeans.jpg"),
        ("Python для начинающих", "Книга по программированию", 1200, 3, "/static/images/book.jpg"),
        ("Мяч футбольный", "Профессиональный футбольный мяч", 2500, 4, "/static/images/ball.jpg")
    ]
    
    cursor.executemany(
        "INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)",
        products
    )
    
    conn.commit()
    conn.close()
    print("Миграции успешно выполнены!")

if __name__ == "__main__":
    run_migrations()