from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_get_all_products():
    response = client.get("/products/all")
    assert response.status_code == 200
    assert "products" in response.json()

def test_get_product_by_id():
    response = client.get("/products/get/1")
    assert response.status_code == 200
    assert response.json()["id"] == 1

def test_product_not_found():
    response = client.get("/products/get/999")
    assert response.status_code == 404

if __name__ == "__main__":
    print("Запустите тесты командой: pytest test_api.py -v")