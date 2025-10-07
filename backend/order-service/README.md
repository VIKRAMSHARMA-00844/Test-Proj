# Order Management Microservice

A comprehensive order management service that handles cart operations, order processing, and order lifecycle management for the e-commerce platform.

## Features

### Cart Management
- ✅ Add/remove/update items in cart
- ✅ Persistent cart per user
- ✅ Real-time price calculation
- ✅ Stock validation
- ✅ Cart validation for checkout

### Order Management
- ✅ Create orders from cart
- ✅ Order status tracking (Pending → Processing → Shipped → Delivered)
- ✅ Payment status management
- ✅ Order cancellation
- ✅ Order history with pagination
- ✅ Automatic order numbering
- ✅ Delivery date estimation

### Admin Features
- ✅ Order management dashboard
- ✅ Status updates and tracking
- ✅ Order statistics and reports
- ✅ Advanced filtering and search
- ✅ User order management

### External Integrations
- ✅ Product service integration for stock validation
- ✅ Fallback mechanisms for service resilience
- ✅ Stock reservation system

## Technology Stack

- **Framework**: Spring Boot 3.2.0
- **Language**: Java 21
- **Database**: MySQL 8.0
- **ORM**: JPA/Hibernate
- **Documentation**: ModelMapper for DTO conversion
- **Communication**: WebClient for inter-service calls
- **Architecture**: REST API with proper error handling

## Getting Started

### Prerequisites
- Java 21+
- MySQL 8.0+
- Maven 3.8+

### Configuration
The service runs on port `8087` and connects to:
- Database: `ecommerce_orders` on MySQL
- Product Service: `http://localhost:8086/api/products`
- User Service: `http://localhost:8085/api/users`

### Running the Service
```bash
cd backend/order-service
mvn spring-boot:run
```

## API Documentation

### Cart APIs

#### Get User Cart
```http
GET /api/cart/{userId}
```
Gets or creates a cart for the specified user.

#### Add Item to Cart
```http
POST /api/cart/{userId}/items
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

#### Update Cart Item Quantity
```http
PUT /api/cart/{userId}/items/{cartItemId}
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove Item from Cart
```http
DELETE /api/cart/{userId}/items/{cartItemId}
```

#### Clear Cart
```http
DELETE /api/cart/{userId}
```

#### Get Cart Items Count
```http
GET /api/cart/{userId}/count
```

#### Validate Cart
```http
GET /api/cart/{userId}/validate
```

### Order APIs

#### Create Order from Cart
```http
POST /api/orders/users/{userId}
Content-Type: application/json

{
  "shippingAddress": "123 Main St, City, Country",
  "billingAddress": "123 Main St, City, Country",
  "phoneNumber": "+1234567890",
  "email": "user@example.com",
  "notes": "Delivery instructions",
  "paymentMethod": "credit_card",
  "taxAmount": 8.50,
  "shippingAmount": 5.00
}
```

#### Get User Orders
```http
GET /api/orders/users/{userId}?page=0&size=10&sortBy=createdAt&sortDirection=desc
```

#### Get Order by ID
```http
GET /api/orders/users/{userId}/orders/{orderId}
```

#### Get Order by Number
```http
GET /api/orders/users/{userId}/orders/number/{orderNumber}
```

#### Cancel Order
```http
PUT /api/orders/users/{userId}/orders/{orderId}/cancel
```

### Admin APIs

#### Get All Orders (Admin)
```http
GET /api/admin/orders?page=0&size=10&userId=1&orderStatus=PENDING&paymentStatus=COMPLETED&startDate=2024-01-01T00:00:00&endDate=2024-12-31T23:59:59
```

#### Get Order by ID (Admin)
```http
GET /api/admin/orders/{orderId}
```

#### Update Order Status (Admin)
```http
PUT /api/admin/orders/{orderId}/status
Content-Type: application/json

{
  "orderStatus": "SHIPPED",
  "paymentStatus": "COMPLETED",
  "transactionId": "TXN123456789",
  "estimatedDeliveryDate": "2024-03-15T18:00:00",
  "notes": "Package shipped via express delivery"
}
```

#### Get Order Statistics (Admin)
```http
GET /api/admin/orders/statistics
```

#### Get Orders by Status (Admin)
```http
GET /api/admin/orders/status/{orderStatus}?page=0&size=10
```

#### Get Orders by User ID (Admin)
```http
GET /api/admin/orders/users/{userId}?page=0&size=10
```

## Data Models

### Order Status Flow
```
PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED
     ↓
 CANCELLED (only from PENDING/CONFIRMED)
```

### Payment Status Flow
```
PENDING → PROCESSING → COMPLETED
     ↓                     ↓
  FAILED              REFUNDED/PARTIALLY_REFUNDED
```

### Response Format
All APIs return responses in the following format:
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* response data */ }
}
```

## Error Handling

The service includes comprehensive error handling:
- Input validation errors (400 Bad Request)
- Business logic errors (400 Bad Request)
- Not found errors (404 Not Found)
- Internal server errors (500 Internal Server Error)

## Database Schema

### Tables
- **carts**: User shopping carts
- **cart_items**: Items in shopping carts
- **orders**: Customer orders
- **order_items**: Items in orders

### Key Features
- Automatic timestamps (created_at, updated_at)
- Price calculations with proper precision
- Foreign key relationships
- Unique constraints on order numbers

## Integration Points

### Product Service Integration
- Product details retrieval
- Stock availability checking
- Price validation
- Stock reservation (placeholder)

### Resilience Features
- Fallback product data for unavailable products
- Timeout handling for external calls
- Graceful degradation

## Logging and Monitoring

- Comprehensive logging with SLF4J
- Request/response logging
- Error tracking
- Performance monitoring capabilities

## Security Considerations

- CORS configuration for frontend integration
- Input validation on all endpoints
- SQL injection prevention through JPA
- Proper error message sanitization

## Future Enhancements

- Payment gateway integration
- Inventory management system integration
- Email notifications for order status updates
- Advanced analytics and reporting
- Order fulfillment optimization
- Mobile-specific APIs 