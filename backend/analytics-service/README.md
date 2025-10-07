# Analytics Service

Analytics and Dashboard Microservice for E-commerce Platform

## Overview

This microservice aggregates data from other services (Order, Product, User) to provide comprehensive analytics and dashboard metrics for the admin interface.

## Features

- **Sales Analytics**: Total revenue, order counts, average order value
- **Product Analytics**: Top-selling products, sales by product
- **Order Analytics**: Order status distribution, monthly revenue trends
- **Real-time Data**: Fetches live data from other microservices
- **Fallback Support**: Graceful degradation when other services are unavailable

## API Endpoints

### Analytics Endpoints
- `GET /api/analytics/sales-report` - Complete sales report for dashboard
- `GET /api/analytics/dashboard-stats` - Summary statistics
- `GET /api/analytics/health` - Service health check

## Configuration

**Port**: 8088
**Database**: ecommerce_analytics (MySQL)

### External Service Dependencies
- Order Service: http://localhost:8087
- Product Service: http://localhost:8084
- User Service: http://localhost:8085

## Running the Service

1. Ensure MySQL is running on port 3306
2. Ensure other microservices are running
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

## Database

The service uses MySQL for caching and storing analytical data. Database connection:
- Host: localhost:3306
- Database: ecommerce_analytics
- Username: root
- Password: root

## Data Flow

1. **Data Collection**: Fetches data from Order, Product, and User services
2. **Data Processing**: Aggregates and calculates analytics metrics
3. **Data Serving**: Provides processed data through REST APIs
4. **Caching**: Stores processed data for performance optimization

## Frontend Integration

The frontend `SalesService` calls this service to populate the admin dashboard:
- Dashboard metrics and KPIs
- Revenue charts and trends
- Order status distributions
- Top-selling products 