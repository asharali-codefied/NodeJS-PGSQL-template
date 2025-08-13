# Project Folder Structure

This document provides a comprehensive overview of the project's folder structure and the purpose of each directory and file.

## Root Directory Structure

```
backend/
├── bin/                          # Binary scripts and generators
├── database/                     # Database migrations and seeders
├── docker/                       # Docker-related scripts
├── src/                          # Main application source code
├── tests/                        # Test files and fixtures
├── .env.example                  # Environment variables template
├── .eslintignore                 # ESLint ignore patterns
├── .eslintrc.json               # ESLint configuration
├── .gitattributes               # Git attributes
├── .gitignore                   # Git ignore patterns
├── .husky/                      # Git hooks configuration
├── .lintstagedrc.json           # Lint-staged configuration
├── .prettierignore              # Prettier ignore patterns
├── .prettierrc.json             # Prettier configuration
├── .sequelizerc                 # Sequelize CLI configuration
├── .travis.yml                  # Travis CI configuration
├── CHANGELOG.md                 # Project changelog
├── CODE_OF_CONDUCT.md           # Code of conduct
├── CONTRIBUTING.md              # Contributing guidelines
├── Dockerfile                   # Docker container definition
├── LICENSE                      # Project license
├── README.md                    # Project documentation
├── docker-compose.yml           # Main Docker Compose configuration
├── docker-compose.dev.yml       # Development Docker override
├── docker-compose.prod.yml      # Production Docker override
├── docker-compose.test.yml      # Test Docker override
├── ecosystem.config.json        # PM2 configuration
├── jest.config.js               # Jest testing configuration
├── package.json                 # Node.js dependencies and scripts
└── yarn.lock                    # Yarn lock file
```

## Detailed Directory Breakdown

### `/bin` - Binary Scripts and Generators
```
bin/
└── createNodejsApp.js           # Project generator script
```
- **Purpose**: Contains executable scripts and project generators
- **Usage**: Used for creating new projects or running utility scripts

### `/database` - Database Management
```
database/
├── migrations/                  # Database schema migrations
│   ├── 20231201000001-create-users.js
│   └── 20231201000002-create-tokens.js
└── seeders/                     # Database seed data
    ├── 20231201000001-demo-admin.js
    └── 20231201000002-demo-users.js
```
- **Purpose**: Contains all database-related files for migrations and seeding
- **Migrations**: Track database schema changes over time
- **Seeders**: Populate database with initial or test data

### `/docker` - Docker Configuration
```
docker/
└── wait-for-it.sh              # Database readiness script
```
- **Purpose**: Contains Docker-related scripts and configurations
- **wait-for-it.sh**: Ensures database is ready before starting the application

### `/src` - Main Application Source Code
```
src/
├── config/                      # Configuration files
├── controllers/                 # Route controllers
├── docs/                        # API documentation
├── middlewares/                 # Express middlewares
├── models/                      # Sequelize models
├── routes/                      # API routes
├── services/                    # Business logic
├── utils/                       # Utility functions
├── validations/                 # Request validation schemas
├── app.js                       # Express application setup
└── index.js                     # Application entry point
```

#### `/src/config` - Configuration Management
```
src/config/
├── config.js                    # Main configuration file
├── database.js                  # Database connection setup
├── database-cli.js              # Sequelize CLI configuration
├── logger.js                    # Winston logger configuration
├── morgan.js                    # HTTP request logging
├── passport.js                  # Passport authentication setup
├── roles.js                     # User roles and permissions
└── tokens.js                    # JWT token types
```
- **Purpose**: Centralized configuration management
- **config.js**: Environment variables and app configuration
- **database.js**: Sequelize connection and setup
- **database-cli.js**: Separate config for CLI operations
- **logger.js**: Logging configuration
- **passport.js**: Authentication strategy setup
- **roles.js**: Role-based access control definitions
- **tokens.js**: JWT token type definitions

#### `/src/controllers` - Route Controllers
```
src/controllers/
├── auth.controller.js           # Authentication controller
├── index.js                     # Controller exports
└── user.controller.js           # User management controller
```
- **Purpose**: Handle HTTP requests and responses
- **auth.controller.js**: Authentication and authorization endpoints
- **user.controller.js**: User CRUD operations
- **index.js**: Centralized controller exports

#### `/src/docs` - API Documentation
```
src/docs/
├── components.yml               # Swagger component definitions
├── swaggerDef.js                # Swagger configuration
└── FOLDER_STRUCTURE.md          # This documentation file
```
- **Purpose**: API documentation and project structure docs
- **components.yml**: Swagger/OpenAPI component schemas
- **swaggerDef.js**: Swagger configuration and metadata
- **FOLDER_STRUCTURE.md**: Project structure documentation

#### `/src/middlewares` - Express Middlewares
```
src/middlewares/
├── auth.js                      # Authentication middleware
├── error.js                     # Error handling middleware
├── rateLimiter.js               # Rate limiting middleware
└── validate.js                  # Request validation middleware
```
- **Purpose**: Express middleware functions
- **auth.js**: JWT authentication and authorization
- **error.js**: Centralized error handling
- **rateLimiter.js**: API rate limiting
- **validate.js**: Request data validation

#### `/src/models` - Database Models
```
src/models/
├── index.js                     # Model associations and exports
├── token.model.js               # Token model
└── user.model.js                # User model
```
- **Purpose**: Sequelize model definitions
- **index.js**: Model associations and database initialization
- **token.model.js**: JWT token storage model
- **user.model.js**: User account model

#### `/src/routes` - API Routes
```
src/routes/
└── v1/                          # API version 1
    ├── auth.route.js            # Authentication routes
    ├── docs.route.js            # API documentation routes
    ├── index.js                 # Route aggregation
    └── user.route.js            # User management routes
```
- **Purpose**: API route definitions
- **v1/**: Version 1 of the API
- **auth.route.js**: Authentication endpoints
- **docs.route.js**: Swagger documentation endpoint
- **user.route.js**: User management endpoints
- **index.js**: Route aggregation and middleware setup

#### `/src/services` - Business Logic
```
src/services/
├── auth.service.js              # Authentication business logic
├── email.service.js             # Email sending service
├── index.js                     # Service exports
├── token.service.js             # Token management service
└── user.service.js              # User business logic
```
- **Purpose**: Business logic and external service integration
- **auth.service.js**: Authentication and authorization logic
- **email.service.js**: Email sending functionality
- **token.service.js**: JWT token generation and validation
- **user.service.js**: User management business logic
- **index.js**: Centralized service exports

#### `/src/utils` - Utility Functions
```
src/utils/
├── ApiError.js                  # Custom API error class
├── catchAsync.js                # Async error wrapper
└── pick.js                      # Object property picker
```
- **Purpose**: Reusable utility functions and classes
- **ApiError.js**: Custom error class for API responses
- **catchAsync.js**: Wrapper for async route handlers
- **pick.js**: Utility to pick specific object properties

#### `/src/validations` - Request Validation
```
src/validations/
├── auth.validation.js           # Authentication validation
├── custom.validation.js         # Custom validation rules
├── index.js                     # Validation exports
└── user.validation.js           # User validation schemas
```
- **Purpose**: Request data validation schemas
- **auth.validation.js**: Authentication request validation
- **custom.validation.js**: Custom validation rules (e.g., integer ID validation)
- **user.validation.js**: User data validation schemas
- **index.js**: Centralized validation exports

### `/tests` - Testing Infrastructure
```
tests/
├── fixtures/                    # Test data fixtures
│   ├── token.fixture.js         # Token test data
│   └── user.fixture.js          # User test data
├── integration/                 # Integration tests
│   ├── auth.test.js             # Authentication tests
│   ├── docs.test.js             # Documentation tests
│   └── user.test.js             # User management tests
├── unit/                        # Unit tests
│   ├── middlewares/             # Middleware unit tests
│   │   └── error.test.js        # Error middleware tests
│   └── models/                  # Model unit tests
│       ├── plugins/             # Model plugin tests
│       │   ├── paginate.plugin.test.js
│       │   └── toJSON.plugin.test.js
│       └── user.model.test.js   # User model tests
└── utils/                       # Test utilities
    └── setupTestDB.js           # Test database setup
```
- **Purpose**: Comprehensive testing infrastructure
- **fixtures/**: Test data and mock objects
- **integration/**: End-to-end API tests
- **unit/**: Individual component tests
- **utils/**: Test setup and utilities

## Key Configuration Files

### Root Level Configuration
- **`.sequelizerc`**: Sequelize CLI configuration
- **`.travis.yml`**: Continuous integration setup
- **`docker-compose.yml`**: Container orchestration
- **`jest.config.js`**: Testing framework configuration
- **`package.json`**: Project dependencies and scripts

### Application Configuration
- **`src/config/config.js`**: Main application configuration
- **`src/config/database.js`**: Database connection setup
- **`src/config/database-cli.js`**: CLI-specific database config

## Development Workflow

### Adding New Features
1. **Models**: Define in `/src/models/`
2. **Validations**: Add schemas in `/src/validations/`
3. **Services**: Implement business logic in `/src/services/`
4. **Controllers**: Handle requests in `/src/controllers/`
5. **Routes**: Define endpoints in `/src/routes/v1/`
6. **Tests**: Add tests in `/tests/`
7. **Migrations**: Create database changes in `/database/migrations/`

### Database Changes
1. **Create Migration**: `npx sequelize-cli migration:generate --name migration-name`
2. **Edit Migration**: Modify the generated file in `/database/migrations/`
3. **Run Migration**: `npm run db:migrate`
4. **Test**: Ensure tests pass with new schema

### API Documentation
1. **Update Routes**: Add JSDoc comments in route files
2. **Update Components**: Modify `/src/docs/components.yml` if needed
3. **View Documentation**: Access at `http://localhost:3000/v1/docs`

## Best Practices

### File Naming
- Use kebab-case for file names
- Use camelCase for function and variable names
- Use PascalCase for class names
- Use UPPER_SNAKE_CASE for constants

### Directory Organization
- Keep related files together
- Use clear, descriptive directory names
- Maintain consistent structure across similar directories
- Separate concerns (models, controllers, services, etc.)

### Code Organization
- One class/function per file
- Group related functionality
- Use index files for clean imports
- Maintain clear separation of concerns

### Testing Structure
- Mirror the source directory structure
- Use descriptive test file names
- Group tests by functionality
- Maintain test data fixtures

This structure promotes maintainability, scalability, and clear separation of concerns while following Node.js and Express.js best practices. 