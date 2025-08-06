# 🛒 Simple Inventory Management API with Express.js

A beginner-friendly RESTful API built using **Node.js** and **Express.js**, designed to manage product inventory with full CRUD (Create, Read, Update, Delete) operations.

## 🚀 Features

- Add new products with validation middleware  
- Retrieve all inventory items  
- Update product details using `PUT`  
- Delete products using `DELETE`  
- Error handling with centralized middleware  
- Uses `nanoid` for unique product IDs  
- Clean and modular code structure for easy scalability  

## 🧪 Technologies Used

- Node.js  
- Express.js  
- nanoid (for unique IDs)  
- VS Code for development  

## 📁 API Routes Overview

| Method | Route             | Description              |
|--------|------------------|--------------------------|
| POST   | `/products`      | Add a new product        |
| GET    | `/products`      | Get all products         |
| PUT    | `/products/:id`  | Update a product by ID   |
| DELETE | `/products/:id`  | Delete a product by ID   |

## 📄 Example Request (POST)

```json
{
  "name": "Laptop",
  "price": 45000,
  "category": "Electronics",
  "stock": 10
}



