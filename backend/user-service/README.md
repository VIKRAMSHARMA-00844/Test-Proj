# User Service - E-commerce Platform

## Overview
The User Service is a microservice responsible for user management functionality in the E-commerce platform. It handles user registration, authentication, profile management, and administrative user operations.

## Tech Stack
- **Backend Framework**: Spring Boot 3.2.0
- **Database**: MySQL 8.0
- **ORM**: Spring Data JPA with Hibernate
- **Security**: Spring Security with BCrypt password encoding
- **Validation**: Jakarta Bean Validation
- **Object Mapping**: ModelMapper
- **Build Tool**: Maven

## Features

### User Management
- User registration with validation
- User authentication (login/logout)
- Profile management (view/update)
- Password encryption using BCrypt

### Admin Operations
- View all users with pagination and filtering
- Update user information
- Block/unblock users
- Delete users
- User statistics and analytics

### Data Model
- User roles: ADMIN, CUSTOMER
- User statuses: ACTIVE, BLOCKED, INACTIVE
- User profile fields: username, email, password, name, avatar, phone, address
- Timestamps: created_at, updated_at, last_login

## API Endpoints

### Public User APIs (`/api/users`)
```
POST   /api/users/register     - Register new user
POST   /api/users/login        - User login
GET    /api/users/{id}         - Get user profile by ID
PUT    /api/users/{id}         - Update user profile
GET    /api/users/email/{email} - Get user by email
```

### Admin APIs (`/api/admin/users`)
```
GET    /api/admin/users        - Get all users (with filters)
GET    /api/admin/users/{id}   - Get user by ID
PUT    /api/admin/users/{id}   - Update user
POST   /api/admin/users/{id}/block   - Block user
POST   /api/admin/users/{id}/unblock - Unblock user
DELETE /api/admin/users/{id}   - Delete user
GET    /api/admin/users/stats  - Get user statistics
```

## Setup Instructions

### Prerequisites
- Java 21 or higher
- Maven 3.6+
- MySQL 8.0+
- MySQL Workbench (optional)

### Database Setup
1. Start MySQL server
2. The application will automatically create the database `ecommerce_users`
3. Tables will be created automatically via Hibernate

### Running the Application
```bash
# Navigate to user-service directory
cd backend/user-service

# Clean and install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

The service will start on port **8085**: `http://localhost:8085`

## Default Users
The application loads sample data on startup:

### Admin Users
- **admin@ecommerce.com** / password: `admin123`
- **superadmin@ecommerce.com** / password: `admin123`

### Customer Users  
- **john.doe@example.com** / password: `password123`
- **jane.smith@example.com** / password: `password123`
- **mike.wilson@example.com** / password: `password123` (BLOCKED)
- **sarah.jones@example.com** / password: `password123` (INACTIVE)

## Frontend Integration
This service is designed to work with the Angular frontend at `http://localhost:4200`. CORS is configured to allow cross-origin requests from the frontend.

## Security Features
- Password encryption using BCrypt
- CORS configuration for frontend integration
- Input validation on all endpoints
- Error handling and logging

## Database Schema
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'CUSTOMER') NOT NULL,
    status ENUM('ACTIVE', 'BLOCKED', 'INACTIVE') NOT NULL,
    avatar VARCHAR(500),
    phone_number VARCHAR(20),
    address VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP
);
```

## Error Handling
- Comprehensive error handling with proper HTTP status codes
- Input validation with detailed error messages
- Logging of all operations for debugging

## Next Steps
- Implement JWT authentication
- Add password reset functionality  
- Implement user roles and permissions
- Add comprehensive unit and integration tests
- Add API documentation with Swagger
- Implement caching for better performance 