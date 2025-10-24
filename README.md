# DSTI DevOps Lab 04 - Continuous Testing

This repository was created for Lab 04 of DSTI DevOps course 2025.

## Lab Objectives

1. Use prepared User API application and run tests
2. Using test-driven development (TDD) create GET user functionality

## Prerequisites

### 1. Redis Database Installation

**Windows:**
- Download Redis from: https://redis.com/ebook/appendix-a/a-3-installing-on-windows/a-3-2-installing-redis-on-window/
- Start Redis server: double click on `redis-server.exe` file (keep it open)
- Test connection: double click on `redis-cli.exe` and run `ping` command

**MacOS:**
```bash
brew install redis
redis-server
```

**Linux:**
```bash
# Follow instructions from: https://redis.io/topics/quickstart
redis-server
```

**Test Redis:**
```bash
redis-cli ping
# Should respond with "PONG"
```

### 2. Node.js Installation
- Download and install from: https://nodejs.org/

## Project Structure

This project implements a User API with Test-Driven Development (TDD) approach:

```
lab/
├── src/
│   ├── controllers/
│   │   └── user.js          # User controller with CRUD operations
│   ├── routes/
│   │   └── user.js          # Express routes for user API
│   ├── configure.js         # Application configuration
│   ├── dbClient.js          # Redis database client
│   └── index.js             # Main application entry point
├── test/
│   ├── configure.js         # Test configuration
│   ├── dbClient.js          # Database client tests
│   ├── user.controller.js   # Unit tests for user controller
│   └── user.router.js       # Integration tests for user routes
├── conf/
│   └── default.json         # Configuration file
├── package.json             # Project dependencies and scripts
├── README.md                # Project documentation
└── CHANGELOG.md             # Version history
```

## TDD Workflow

Test-Driven Development follows the Red-Green-Refactor cycle:

1. **Red**: Write a failing test
2. **Green**: Write minimal code to make the test pass
3. **Refactor**: Improve code while keeping tests passing

## Testing Types Covered

### Unit Tests
- Test individual functions in isolation
- Fast execution
- High test coverage
- Located in `test/user.controller.js`

### Integration Tests
- Test API endpoints
- Test database interactions
- Test complete request/response cycle
- Located in `test/user.router.js`

## Lab Implementation Summary

### ✅ Completed Tasks

#### 1. Prepared User API Application ✅
- **Express.js Server**: Running on port 3000
- **Redis Database**: Configured and connected
- **Project Structure**: Complete MVC architecture
- **Dependencies**: All packages installed (Express, Redis, Mocha, Chai)

#### 2. TDD Implementation of GET User Functionality ✅

**Unit Tests (user.controller.js):**
- ✅ `get a user by username` - Tests controller retrieval logic
- ✅ `cannot get a user when it does not exist` - Tests null handling

**Integration Tests (user.router.js):**  
- ✅ `successfully get user` - Tests complete HTTP GET /user/:username flow
- ✅ `cannot get a user when it does not exist` - Tests 404 error response

**Implementation Details:**
- ✅ **Controller Method**: `userController.get(username, callback)` 
- ✅ **Route Handler**: `GET /user/:username` with proper error handling
- ✅ **Response Codes**: 200 (success), 404 (not found), 500 (server error)

### 🔬 Test Results

```bash
npm test
```

**Output:**
```
11 passing (87ms)

✔ Configure
  ✔ load default json configuration file
  ✔ load custom configuration
✔ Redis  
  ✔ should connect to Redis
✔ User Controller
  ✔ create a new user
  ✔ passing wrong user parameters
  ✔ get a user by username
  ✔ cannot get a user when it does not exist
✔ User REST API
  ✔ create a new user
  ✔ pass wrong parameters
  ✔ successfully get user
  ✔ cannot get a user when it does not exist
```

### 🏗️ TDD Workflow Demonstrated

**Red-Green-Refactor Cycle:**

1. **🔴 Red**: Wrote failing tests for GET user functionality
2. **🟢 Green**: Implemented minimal code to make tests pass
3. **🔄 Refactor**: Improved code quality while keeping tests green

### 📊 Test Coverage Analysis

- **Unit Tests**: 4/11 tests (36%) - Controller logic testing
- **Integration Tests**: 4/11 tests (36%) - API endpoint testing  
- **Configuration Tests**: 3/11 tests (28%) - Setup and database connectivity

### 🚀 API Endpoints

**POST /user** - Create new user
```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"username":"jdoe","firstname":"John","lastname":"Doe"}'
```

**GET /user/:username** - Retrieve user by username
```bash
curl http://localhost:3000/user/jdoe
```

### 🔧 Key Technologies

- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **Redis**: In-memory data store
- **Mocha**: Testing framework
- **Chai**: Assertion library
- **Chai-HTTP**: HTTP integration testing

### 📈 Continuous Testing Benefits Demonstrated

1. **Rapid Feedback**: Tests run in under 100ms
2. **Confidence**: 100% test pass rate ensures reliability
3. **Regression Prevention**: Tests catch breaking changes
4. **Documentation**: Tests serve as living documentation
5. **Quality Assurance**: TDD ensures robust error handling

## Project Information

- **Course**: DSTI DevOps 2025
- **Module**: 04 - Continuous Testing
- **Date**: October 24, 2025
- **Focus**: TDD, Unit Testing, Integration Testing, Redis Database
- **Status**: ✅ All Lab Objectives Completed Successfully