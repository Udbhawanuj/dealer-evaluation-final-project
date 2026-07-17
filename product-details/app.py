from flask import Flask, jsonify
import os

app = Flask(__name__)

PRODUCTS = [
    {"id": 1, "name": "Laptop", "description": "High-performance laptop"},
    {"id": 2, "name": "Smartphone", "description": "5G smartphone"},
    {"id": 3, "name": "Tablet", "description": "Portable tablet"}
]

@app.get("/")
def home():
    return jsonify({"service": "Product Details Microservice", "status": "running"})

@app.get("/products")
def products():
    return jsonify(PRODUCTS)

@app.get("/products/<int:product_id>")
def product(product_id):
    item = next((p for p in PRODUCTS if p["id"] == product_id), None)
    if item is None:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(item)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    app.run(host="0.0.0.0", port=port)
