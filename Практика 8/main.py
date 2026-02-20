from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from database import Database
from migrations import run_migrations
import uvicorn

run_migrations()

app = FastAPI(title="Каталог товаров")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="static"), name="static")

db = Database()

@app.get("/products/all")
async def get_all_products():
    products = db.get_all_products()
    return {"products": products}

@app.get("/products/get/{product_id}")
async def get_product(product_id: int):
    product = db.get_product_by_id(product_id)
    if product is None:
        raise HTTPException(status_code=404, detail="Товар не найден")
    return product

@app.get("/")
async def root():
    return {"message": "Перейдите на /static/index.html для просмотра каталога"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)