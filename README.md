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

## Project Information

- **Course**: DSTI DevOps 2025
- **Module**: 04 - Continuous Testing
- **Date**: October 24, 2025
- **Focus**: TDD, Unit Testing, Integration Testing, Redis Database