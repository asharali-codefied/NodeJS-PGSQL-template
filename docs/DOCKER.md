# Docker Configuration Guide

This project includes Docker support with PostgreSQL database for easy development, testing, and production deployment.

## Prerequisites

- Docker and Docker Compose installed on your system
- At least 2GB of available RAM for running containers

## Quick Start

### Development Environment

1. **Start the development environment**:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
   ```

2. **Access the application**:
   - API: http://localhost:3000
   - API Documentation: http://localhost:3000/v1/docs

3. **View logs**:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml logs -f
   ```

### Production Environment

1. **Start the production environment**:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

2. **Access the application**:
   - API: http://localhost:3000

### Testing Environment

1. **Run tests in Docker**:
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.test.yml up --abort-on-container-exit
   ```

## Docker Services

### Node.js Application (`node-app`)
- **Base Image**: `node:alpine`
- **Port**: 3000
- **Features**:
  - Hot reloading in development
  - Automatic database migrations
  - PostgreSQL client tools
  - Wait-for-it script for database readiness

### PostgreSQL Database (`postgres`)
- **Base Image**: `postgres:13-alpine`
- **Port**: 5432
- **Features**:
  - Persistent data storage
  - Environment-based configuration
  - Network isolation

## Environment Variables

### Application Environment Variables
```env
NODE_ENV=development|test|production
PORT=3000
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=relax_spa
JWT_SECRET=thisisasamplesecret
JWT_ACCESS_EXPIRATION_MINUTES=30
JWT_REFRESH_EXPIRATION_DAYS=30
JWT_RESET_PASSWORD_EXPIRATION_MINUTES=10
JWT_VERIFY_EMAIL_EXPIRATION_MINUTES=10
```

### Database Environment Variables
```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=relax_spa
```

## Docker Compose Files

### Base Configuration (`docker-compose.yml`)
- Defines the main services (node-app, postgres)
- Sets up networks and volumes
- Configures basic environment variables

### Development Override (`docker-compose.dev.yml`)
- Enables hot reloading
- Runs database migrations before starting
- Sets NODE_ENV to development

### Production Override (`docker-compose.prod.yml`)
- Runs in production mode
- Executes database migrations before starting
- Sets NODE_ENV to production

### Test Override (`docker-compose.test.yml`)
- Runs tests in isolated environment
- Uses test database
- Exits after test completion

## Database Management in Docker

### Automatic Migrations
The application automatically runs migrations when starting:
```bash
wait-for-it.sh postgres:5432 -- npm run db:migrate && yarn start
```

### Manual Database Operations

1. **Access PostgreSQL directly**:
   ```bash
   docker-compose exec postgres psql -U postgres -d relax_spa
   ```

2. **Run migrations manually**:
   ```bash
   docker-compose exec node-app npm run db:migrate
   ```

3. **Seed the database**:
   ```bash
   docker-compose exec node-app npm run db:seed:all
   ```

4. **Reset the database**:
   ```bash
   docker-compose exec node-app npm run db:migrate:undo:all
   docker-compose exec node-app npm run db:migrate
   ```

## Volumes and Data Persistence

### PostgreSQL Data
- **Volume**: `postgres_data`
- **Location**: `/var/lib/postgresql/data`
- **Purpose**: Persistent database storage

### Application Code
- **Volume**: `.:/usr/src/node-app`
- **Purpose**: Live code reloading in development

## Networks

### Bridge Network (`node-network`)
- Connects node-app and postgres services
- Isolated from host network
- Internal communication only

## Health Checks and Dependencies

### Wait-for-it Script
The application uses a custom wait-for-it script to ensure PostgreSQL is ready:
```bash
wait-for-it.sh postgres:5432 -- command
```

### Service Dependencies
- `node-app` depends on `postgres`
- Migrations run after database is available

## Troubleshooting

### Common Issues

1. **Database Connection Failed**:
   ```bash
   # Check if PostgreSQL is running
   docker-compose ps
   
   # View PostgreSQL logs
   docker-compose logs postgres
   ```

2. **Migration Errors**:
   ```bash
   # Check migration status
   docker-compose exec node-app npx sequelize-cli db:migrate:status
   
   # Reset and re-run migrations
   docker-compose exec node-app npm run db:migrate:undo:all
   docker-compose exec node-app npm run db:migrate
   ```

3. **Port Conflicts**:
   ```bash
   # Check what's using port 3000 or 5432
   lsof -i :3000
   lsof -i :5432
   ```

### Logs and Debugging

1. **View all logs**:
   ```bash
   docker-compose logs -f
   ```

2. **View specific service logs**:
   ```bash
   docker-compose logs -f node-app
   docker-compose logs -f postgres
   ```

3. **Access container shell**:
   ```bash
   docker-compose exec node-app sh
   docker-compose exec postgres sh
   ```

## Performance Optimization

### Development
- Use volume mounting for live reloading
- Enable hot reloading with nodemon

### Production
- Use multi-stage builds (if needed)
- Optimize image size with Alpine Linux
- Use production-grade PostgreSQL configuration

## Security Considerations

1. **Environment Variables**: Never commit sensitive data
2. **Database Passwords**: Use strong passwords in production
3. **Network Isolation**: Services communicate only through internal network
4. **User Permissions**: Application runs as non-root user

## Scaling

### Horizontal Scaling
```bash
# Scale the application (database remains single instance)
docker-compose up --scale node-app=3
```

### Load Balancing
Add a reverse proxy (nginx) for production deployments:
```yaml
nginx:
  image: nginx:alpine
  ports:
    - "80:80"
  depends_on:
    - node-app
```

## Best Practices

1. **Always use specific image tags** in production
2. **Run health checks** for critical services
3. **Use environment-specific configurations**
4. **Backup database volumes** regularly
5. **Monitor resource usage** in production
6. **Use Docker secrets** for sensitive data in production 