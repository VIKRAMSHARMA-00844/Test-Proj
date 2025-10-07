# ProductService CRUD Tests - Simple Guide

## Overview
This guide explains the simple CRUD test cases created for `ProductService` using JUnit and Mockito.

## Test Structure

### Key Components
- **JUnit 5**: Testing framework
- **Mockito**: Mocking framework to simulate dependencies
- **@Mock**: Creates fake/mock objects (ProductRepository, ModelMapper)
- **@InjectMocks**: Injects the mock objects into ProductService

## Test Categories

### 1. CREATE Tests 🆕
```java
@Test
void createProduct_Success()
```
- **What it does**: Tests creating a new product successfully
- **Mocks**: Repository returns false for duplicate check, saves product successfully
- **Verifies**: Product is created with correct data

```java
@Test
void createProduct_DuplicateName_ThrowsException()
```
- **What it does**: Tests that duplicate product names are rejected
- **Mocks**: Repository returns true for duplicate check
- **Verifies**: Exception is thrown, no save operation occurs

### 2. READ Tests 📖
```java
@Test
void getProductById_Success()
```
- **What it does**: Tests finding an existing product by ID
- **Mocks**: Repository returns the product when found
- **Verifies**: Correct product data is returned

```java
@Test
void getProductById_NotFound_ReturnsEmpty()
```
- **What it does**: Tests searching for non-existent product
- **Mocks**: Repository returns empty Optional
- **Verifies**: Empty result is returned

### 3. UPDATE Tests ✏️
```java
@Test
void updateProduct_Success()
```
- **What it does**: Tests updating an existing product successfully
- **Mocks**: Product exists, no name conflicts, save succeeds
- **Verifies**: Product is updated with new data

```java
@Test
void updateProduct_NotFound_ThrowsException()
```
- **What it does**: Tests updating a non-existent product
- **Mocks**: Repository returns empty when searching for product
- **Verifies**: Exception is thrown

```java
@Test
void updateProduct_DuplicateName_ThrowsException()
```
- **What it does**: Tests updating with a name that already exists
- **Mocks**: Product exists but name conflicts with another product
- **Verifies**: Exception is thrown

### 4. DELETE Tests 🗑️
```java
@Test
void deleteProduct_Success()
```
- **What it does**: Tests deleting an existing product
- **Mocks**: Product exists in database
- **Verifies**: Product is deleted successfully

```java
@Test
void deleteProduct_NotFound_ThrowsException()
```
- **What it does**: Tests deleting a non-existent product
- **Mocks**: Product doesn't exist in database
- **Verifies**: Exception is thrown

## Test Pattern: Given-When-Then

Each test follows this simple pattern:

```java
@Test
void testName() {
    // GIVEN - Setup test data and mock behavior
    when(mockObject.method()).thenReturn(expectedResult);
    
    // WHEN - Call the method being tested
    Result result = service.methodUnderTest();
    
    // THEN - Verify the results
    assertEquals(expectedValue, result.getValue());
    verify(mockObject).method(); // Verify mock was called
}
```

## Helper Methods

```java
private Product createTestProduct()
private ProductCreateDTO createTestProductCreateDTO()  
private ProductDTO createTestProductDTO()
```
These methods create test data objects to avoid code duplication.

## Running the Tests

```bash
# Run all tests in the class
mvn test -Dtest=ProductServiceTest

# Run specific test method
mvn test -Dtest=ProductServiceTest#createProduct_Success
```

## Key Learning Points

1. **Mocking**: We use `@Mock` to create fake objects that simulate real dependencies
2. **Isolation**: Each test is independent and doesn't depend on a real database
3. **Verification**: We verify both the results AND that the correct methods were called
4. **Exception Testing**: We test both success and failure scenarios

## What Makes These Tests Simple

- ✅ Clear test names that explain what they do
- ✅ One concept per test
- ✅ Easy-to-understand Given-When-Then structure
- ✅ Good comments explaining each section
- ✅ Helper methods to create test data
- ✅ Both success and error scenarios covered

This approach makes the tests easy to read, understand, and maintain! 