# E-Commerce Product Microservice

A Spring Boot-based microservice for managing products in an e-commerce platform. This service provides separate APIs for admin product management and user product browsing.

## Tech Stack

- **Java 21**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **MySQL 8.0**
- **Maven**
- **ModelMapper**

## Features

### Admin Features (Admin Dashboard)
- ✅ Full CRUD operations on products
- ✅ View all products (active/inactive)
- ✅ Advanced filtering (category, status, search, price range)
- ✅ Pagination and sorting
- ✅ Product statistics
- ✅ Category management

### User Features (Product Listing)
- ✅ Browse active products only
- ✅ Filter by category, search, price range
- ✅ Pagination and sorting
- ✅ Product details view

## API Endpoints

### Admin APIs (`/api/admin/products`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/products` | Get products with filters & pagination |
| GET | `/api/admin/products/all` | Get all products (no pagination) |
| GET | `/api/admin/products/{id}` | Get product by ID |
| POST | `/api/admin/products` | Create new product |
| PUT | `/api/admin/products/{id}` | Update product |
| DELETE | `/api/admin/products/{id}` | Delete product |
| GET | `/api/admin/products/categories` | Get all categories |
| GET | `/api/admin/products/stats` | Get product statistics |

### User APIs (`/api/products`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get active products with filters & pagination |
| GET | `/api/products/{id}` | Get active product by ID |
| GET | `/api/products/categories` | Get active categories |

## Setup Instructions

### Prerequisites
- Java 21 (JDK 21)
- MySQL 8.0+
- Maven 3.6+

### Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE ecommerce_products;
```

2. Update `application.properties` with your MySQL credentials:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Running the Application

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:
```bash
mvn clean install
```

4. Run the application:
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8086`

### Testing the APIs

#### Create a Product (Admin)
```bash
curl -X POST http://localhost:8086/api/admin/products \
-H "Content-Type: application/json" \
-d '{
  "name": "Wireless Headphones",
  "description": "High-quality Bluetooth headphones",
  "price": 99.99,
  "category": "Electronics",
  "imageUrl": "https://example.com/headphones.jpg",
  "stock": 50,
  "status": "active"
}'
```

#### Get Products for Admin
```bash
curl "http://localhost:8086/api/admin/products?page=0&size=10&category=Electronics&status=active"
```

#### Get Active Products for Users
```bash
curl "http://localhost:8086/api/products?page=0&pageSize=6&category=Electronics&minPrice=50&maxPrice=200"
```

## Data Model

### Product Entity
```json
{
  "id": 1,
  "name": "Product Name",
  "description": "Product Description",
  "price": 99.99,
  "category": "Electronics",
  "imageUrl": "https://example.com/image.jpg",
  "stock": 100,
  "status": "active",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

## Frontend Integration

### Angular Service Configuration

Update your Angular product services to use these endpoints:

**Admin Product Service:**
```typescript
// For admin/products component
private baseUrl = 'http://localhost:8086/api/admin/products';
```

**User Product Service:**
```typescript
// For products-listing component
private baseUrl = 'http://localhost:8086/api/products';
```

### Filter Parameters

Both admin and user APIs support the same filter parameters:
- `category` - Filter by category
- `search` - Search in name/description
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `page` - Page number (0-based for admin, 1-based in response)
- `size`/`pageSize` - Items per page
- `sortBy` - Sort field (default: updatedAt)
- `sortDirection` - Sort direction (asc/desc)

Admin additionally supports:
- `status` - Filter by product status (active/inactive)

## CORS Configuration

The application is configured to accept requests from `http://localhost:4200` (Angular default port).

## Error Handling

The API includes comprehensive error handling with proper HTTP status codes and detailed error messages for validation failures.

## Logging

Application logs include:
- Request/response information
- Database queries (in DEBUG mode)
- Error stack traces
- Business logic events 