# Wishlist Service

A Spring Boot microservice for managing user wishlists in the E-commerce platform.

## Features

- **Collection Management**: Create, update, delete wishlist collections
- **Item Management**: Add/remove products to/from collections
- **User-specific Data**: All operations are scoped to specific users
- **Statistics**: Get wishlist statistics for users
- **Product Validation**: Integration with product service for validation

## Database Schema

### Tables

1. **wishlist_collections**
   - `id` (BIGINT, Primary Key, Auto-increment)
   - `name` (VARCHAR(255), Not Null)
   - `user_id` (BIGINT, Not Null)
   - `created_at` (DATETIME, Not Null)
   - `updated_at` (DATETIME)

2. **wishlist_items**
   - `id` (BIGINT, Primary Key, Auto-increment)
   - `product_id` (BIGINT, Not Null)
   - `product_name` (VARCHAR(255), Not Null)
   - `price` (DECIMAL(12,2), Not Null)
   - `category` (VARCHAR(100))
   - `image_url` (VARCHAR(500))
   - `collection_id` (BIGINT, Foreign Key)
   - `added_at` (DATETIME, Not Null)

## API Endpoints

### Collection Endpoints

- `GET /api/wishlist/user/{userId}/collections` - Get all collections for a user
- `POST /api/wishlist/collections` - Create a new collection
- `GET /api/wishlist/collections/{collectionId}/user/{userId}` - Get specific collection
- `PUT /api/wishlist/collections/{collectionId}/user/{userId}` - Update collection name
- `DELETE /api/wishlist/collections/{collectionId}/user/{userId}` - Delete collection

### Item Endpoints

- `POST /api/wishlist/collections/{collectionId}/user/{userId}/items` - Add item to collection
- `DELETE /api/wishlist/collections/{collectionId}/user/{userId}/items/{itemId}` - Remove item from collection
- `GET /api/wishlist/user/{userId}/items` - Get all items for user

### Utility Endpoints

- `GET /api/wishlist/user/{userId}/product/{productId}/exists` - Check if product is in wishlist
- `GET /api/wishlist/user/{userId}/stats` - Get wishlist statistics

## Configuration

The service runs on port **8089** and connects to MySQL database `ecommerce_wishlist`.

### Database Configuration
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_wishlist
spring.datasource.username=root
spring.datasource.password=root
```

### External Services
- Product Service: http://localhost:8084
- User Service: http://localhost:8085

## Running the Service

1. Ensure MySQL is running on port 3306
2. Navigate to the wishlist-service directory
3. Run: `mvn spring-boot:run`

The service will automatically create the database and tables on first run.

## Integration

This service integrates with:
- **Product Service**: For product information validation
- **User Service**: For user validation (future enhancement)
- **Frontend**: Angular application on http://localhost:4200 