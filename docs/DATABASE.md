# Database Management Guide

This project uses PostgreSQL with Sequelize ORM and includes migration and seeder support for proper database management.

## Prerequisites

1. **PostgreSQL installed** on your system
2. **Environment variables configured** in `.env` file
3. **Dependencies installed**: `npm install`

## Environment Setup

Make sure your `.env` file contains the following PostgreSQL configuration:

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=relax_spa
```

## Database Commands

### Create Database
```bash
npm run db:create
```

### Drop Database
```bash
npm run db:drop
```

### Run Migrations
```bash
# Run all pending migrations
npm run db:migrate

# Undo the last migration
npm run db:migrate:undo

# Undo all migrations
npm run db:migrate:undo:all
```

### Run Seeders
```bash
# Run all seeders
npm run db:seed:all

# Undo all seeders
npm run db:seed:undo:all
```

## Migration Workflow

### 1. Create a New Migration
```bash
npx sequelize-cli migration:generate --name migration-name
```

### 2. Edit the Migration File
Migrations are located in `database/migrations/`. Each migration should have:
- `up()` method: What to do when running the migration
- `down()` method: How to undo the migration

Example:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('table_name', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // ... other columns
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('table_name');
  }
};
```

### 3. Run the Migration
```bash
npm run db:migrate
```

## Seeder Workflow

### 1. Create a New Seeder
```bash
npx sequelize-cli seed:generate --name seeder-name
```

### 2. Edit the Seeder File
Seeders are located in `database/seeders/`. Each seeder should have:
- `up()` method: What data to insert
- `down()` method: How to remove the data

Example:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [
      {
        name: 'John Doe',
        email: 'john@example.com',
        // ... other fields
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', { email: 'john@example.com' }, {});
  }
};
```

### 3. Run the Seeder
```bash
npm run db:seed:all
```

## Development vs Production

### Development Mode
- Auto-sync is enabled for convenience
- Tables are created automatically when the app starts
- Migrations are still recommended for schema changes

### Production Mode
- Auto-sync is disabled for safety
- **Always use migrations** for schema changes
- Run migrations before deploying: `npm run db:migrate`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  isEmailVerified BOOLEAN DEFAULT false,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL
);
```

### Tokens Table
```sql
CREATE TABLE tokens (
  id SERIAL PRIMARY KEY,
  token VARCHAR UNIQUE NOT NULL,
  userId INTEGER REFERENCES users(id) ON DELETE CASCADE,
  type ENUM('REFRESH', 'RESET_PASSWORD', 'VERIFY_EMAIL') NOT NULL,
  expires TIMESTAMP NOT NULL,
  blacklisted BOOLEAN DEFAULT false,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL
);
```

## Initial Setup

For a fresh installation:

1. **Create the database**:
   ```bash
   npm run db:create
   ```

2. **Run migrations**:
   ```bash
   npm run db:migrate
   ```

3. **Seed initial data** (optional):
   ```bash
   npm run db:seed:all
   ```

## Available Seed Data

### Admin User
- **Email**: admin@example.com
- **Password**: admin123
- **Role**: admin

### Demo Users
- **John Doe**: john.doe@example.com / password123
- **Jane Smith**: jane.smith@example.com / password123
- **Bob Johnson**: bob.johnson@example.com / password123

## Troubleshooting

### Migration Issues
- Check that your database exists: `npm run db:create`
- Verify environment variables are correct
- Check migration file syntax

### Seeder Issues
- Ensure migrations have been run first
- Check that referenced tables exist
- Verify data format matches model constraints

### Connection Issues
- Verify PostgreSQL is running
- Check host, port, and credentials in `.env`
- Ensure database exists and is accessible

## Best Practices

1. **Always use migrations** for schema changes in production
2. **Test migrations** in development before deploying
3. **Keep migrations reversible** (implement proper `down()` methods)
4. **Use seeders** for test data, not production data
5. **Backup your database** before running migrations in production
6. **Version control** your migration and seeder files 