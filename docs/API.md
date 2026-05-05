# OrderFlow API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
All private routes require a Bearer token in the Authorization header.
`Authorization: Bearer <token>`

---

## 1. Auth Module

### Register User
- **URL**: `/auth/register`
- **Method**: `POST`
- **Access**: Public
- **Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "password123"
  }
  ```

### Login User
- **URL**: `/auth/login`
- **Method**: `POST`
- **Access**: Public
- **Body**:
  ```json
  {
    "email": "jane@example.com",
    "password": "password123"
  }
  ```

### Get Profile
- **URL**: `/auth/profile`
- **Method**: `GET`
- **Access**: Private

---

## 2. Products Module

### Get All Products
- **URL**: `/products`
- **Method**: `GET`
- **Access**: Public

### Create Product
- **URL**: `/products`
- **Method**: `POST`
- **Access**: Private (Admin Only)
- **Body**:
  ```json
  {
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse",
    "price": 29.99,
    "stock": 100,
    "category": "Electronics"
  }
  ```

---

## 3. Orders Module

### Create Order
- **URL**: `/orders`
- **Method**: `POST`
- **Access**: Private
- **Body**:
  ```json
  {
    "items": [
      {
        "product": "60d5ecb8b392d700153d3d5f",
        "quantity": 2
      }
    ],
    "shippingAddress": {
      "address": "123 Tech Lane",
      "city": "San Francisco",
      "postalCode": "94105",
      "country": "USA"
    }
  }
  ```

### Get User Orders
- **URL**: `/orders`
- **Method**: `GET`
- **Access**: Private

### Get All Orders
- **URL**: `/orders/all`
- **Method**: `GET`
- **Access**: Private (Admin Only)

### Update Order Status
- **URL**: `/orders/:id/status`
- **Method**: `PUT`
- **Access**: Private (Admin Only)
- **Body**:
  ```json
  {
    "status": "Shipped"
  }
  ```
