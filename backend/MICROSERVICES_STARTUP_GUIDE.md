# E-commerce Microservices Startup Guide

This guide provides step-by-step instructions to run the complete e-commerce microservices architecture with service discovery and API gateway.

## Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │───▶│  Gateway Service │───▶│  Microservices  │
│  (Angular)      │    │    (Port 8080)   │    │                 │
│  Port 4200      │    └──────────────────┘    │                 │
└─────────────────┘             │               │                 │
                                 ▼               ▼                 │
                        ┌──────────────────┐    ┌─────────────────┐
                        │  Eureka Server   │◀───│ Service Registry│
                        │   (Port 8761)    │    │   & Discovery   │
                        └──────────────────┘    └─────────────────┘
```

## Services Overview

| Service | Port | Purpose | Database |
|---------|------|---------|----------|
| **eureka-service** | 8761 | Service Discovery Server | None |
| **gateway-service** | 8080 | API Gateway & Load Balancer | None |
| **user-service** | 8085 | User Management & Auth | ecommerce_users |
| **product-service** | 8084 | Product Catalog | ecommerce_products |
| **order-service** | 8087 | Order & Cart Management | ecommerce_orders |
| **analytics-service** | 8088 | Analytics & Reporting | ecommerce_analytics |
| **wishlist-service** | 8089 | Wishlist Management | ecommerce_wishlist |

## Prerequisites

### System Requirements
- **Java**: 17 or higher
- **Maven**: 3.6+
- **MySQL**: 8.0+ (running on port 3306)
- **Node.js**: 16+ (for frontend)
- **Angular CLI**: 15+ (for frontend)

### Database Setup
Ensure MySQL is running with the following configuration:
```sql
-- Create databases (they will be auto-created by services)
-- Username: root
-- Password: Ansh@8989 (or update in application.properties files)
```

## Startup Sequence

**IMPORTANT**: Services must be started in this specific order for proper service discovery.

### Step 1: Start Eureka Server (Service Discovery)

```bash
cd eureka-service
mvn clean compile
mvn spring-boot:run
```

**Verify**: Open http://localhost:8761 - You should see the Eureka dashboard with no registered services yet.

### Step 2: Start Gateway Service

```bash
# In a new terminal
cd gateway-service
mvn clean compile
mvn spring-boot:run
```

**Verify**: 
- Check Eureka dashboard - `gateway-service` should appear
- Test gateway health: http://localhost:8080/actuator/health

### Step 3: Start Core Services (can be started in parallel)

#### User Service
```bash
# Terminal 3
cd user-service
mvn clean compile
mvn spring-boot:run
```

#### Product Service
```bash
# Terminal 4
cd product-service
mvn clean compile
mvn spring-boot:run
```

#### Order Service
```bash
# Terminal 5
cd order-service
mvn clean compile
mvn spring-boot:run
```

#### Analytics Service
```bash
# Terminal 6
cd analytics-service
mvn clean compile
mvn spring-boot:run
```

#### Wishlist Service
```bash
# Terminal 7
cd wishlist-service
mvn clean compile
mvn spring-boot:run
```

### Step 4: Verify All Services

**Check Eureka Dashboard**: http://localhost:8761
You should see all services registered:
- gateway-service
- user-service
- product-service
- order-service
- analytics-service
- wishlist-service

**Check Gateway Routes**: http://localhost:8080/actuator/gateway/routes

## Testing the System

### Health Checks

```bash
# Eureka Server
curl http://localhost:8761/actuator/health

# Gateway
curl http://localhost:8080/actuator/health

# Individual Services (through gateway)
curl http://localhost:8080/actuator/health
```

### API Testing Through Gateway

All API calls should go through the gateway (port 8080):

```bash
# User Service APIs
curl http://localhost:8080/api/users
curl http://localhost:8080/api/admin/users

# Product Service APIs  
curl http://localhost:8080/api/products
curl http://localhost:8080/api/admin/products

# Order Service APIs
curl http://localhost:8080/api/orders
curl http://localhost:8080/api/cart

# Analytics Service APIs
curl http://localhost:8080/api/analytics

# Wishlist Service APIs
curl http://localhost:8080/api/wishlist
```

## Frontend Integration

Update your frontend configuration to use the gateway:

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'  // Gateway URL
};
```

All frontend API calls will now go through the gateway, which will route them to the appropriate microservice.

## Quick Start Scripts

### Windows (PowerShell)
```powershell
# Create start-all.ps1
# Start Eureka
Start-Process powershell -ArgumentList "-Command", "cd eureka-service; mvn spring-boot:run"
Start-Sleep -Seconds 30

# Start Gateway
Start-Process powershell -ArgumentList "-Command", "cd gateway-service; mvn spring-boot:run"
Start-Sleep -Seconds 20

# Start all services
$services = @("user-service", "product-service", "order-service", "analytics-service", "wishlist-service")
foreach ($service in $services) {
    Start-Process powershell -ArgumentList "-Command", "cd $service; mvn spring-boot:run"
    Start-Sleep -Seconds 10
}
```

### Linux/Mac (Bash)
```bash
#!/bin/bash
# Create start-all.sh

# Start Eureka
cd eureka-service && mvn spring-boot:run &
sleep 30

# Start Gateway
cd ../gateway-service && mvn spring-boot:run &
sleep 20

# Start all services
services=("user-service" "product-service" "order-service" "analytics-service" "wishlist-service")
for service in "${services[@]}"; do
    cd ../$service && mvn spring-boot:run &
    sleep 10
done

wait
```

## Troubleshooting

### Common Issues

1. **Services not registering with Eureka**
   - Ensure Eureka is running first
   - Check if port 8761 is accessible
   - Verify Eureka URL in service configurations

2. **Gateway routes not working**
   - Check if services are registered in Eureka
   - Verify route configuration in gateway's application.yml
   - Test individual services directly first

3. **Database connection errors**
   - Ensure MySQL is running
   - Check database credentials in application.properties
   - Verify database names match configuration

4. **Port conflicts**
   - Ensure all required ports are available
   - Check if any other applications are using the ports

### Debug Commands

```bash
# Check which ports are in use
netstat -tulpn | grep LISTEN

# Check service logs
mvn spring-boot:run | grep -E "(Started|ERROR|WARN)"

# Test service connectivity
curl -v http://localhost:8080/api/users/health
```

## Monitoring and Management

### Eureka Dashboard
- URL: http://localhost:8761
- Shows all registered services and their health

### Gateway Actuator Endpoints
```bash
# All routes
curl http://localhost:8080/actuator/gateway/routes | jq

# Gateway health
curl http://localhost:8080/actuator/health | jq

# Gateway metrics
curl http://localhost:8080/actuator/metrics | jq
```

### Service Health Endpoints
All services expose health endpoints accessible through the gateway:
```bash
curl http://localhost:8080/actuator/health
```

## Development Tips

1. **Start services gradually**: Don't start all services at once initially
2. **Check logs**: Monitor startup logs for errors
3. **Use Eureka dashboard**: Always verify service registration
4. **Test incrementally**: Test each service as you start it
5. **Database ready**: Ensure MySQL is running before starting services

## Production Considerations

For production deployment:
1. **High Availability**: Run multiple instances of each service
2. **Load Balancing**: Configure external load balancers
3. **Security**: Implement authentication and authorization
4. **Monitoring**: Set up comprehensive monitoring and alerting
5. **Configuration Management**: Use external configuration servers
6. **Database**: Use production-grade database configurations
7. **HTTPS**: Enable SSL/TLS for all communications

## Shutdown

To properly shutdown the system:
1. Stop frontend applications
2. Stop microservices (order doesn't matter)
3. Stop gateway service
4. Stop Eureka server last

```bash
# Kill all Java processes (use with caution)
pkill -f "spring-boot:run"
``` 