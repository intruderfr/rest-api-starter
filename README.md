# REST API Starter Template

![Node.js](https://img.shields.io/badge/Node.js-v16+-green.svg)
![Express](https://img.shields.io/badge/Express-v4.18+-blue.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-v5+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

A professional, production-ready Node.js REST API starter template with authentication, validation, logging, and comprehensive documentation. Built with Express.js and MongoDB.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Data Validation**: Request validation using Joi
- **Security**: Helmet, CORS, rate limiting, data sanitization
- **Logging**: Winston logger with file rotation
- **API Documentation**: Auto-generated Swagger/OpenAPI docs
- **Error Handling**: Centralized error handling with custom error classes
- **Database**: MongoDB with Mongoose ODM
- **Testing**: Jest testing framework setup
- **Code Quality**: ESLint + Prettier configuration
- **Environment Config**: Dotenv for environment variables
- **Production Ready**: PM2 configuration, Docker support

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/intruderfr/rest-api-starter.git
   cd rest-api-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_URL=mongodb://localhost:27017/rest-api-starter
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRE=30d
   ```

4. **Start MongoDB**
   ```bash
   # Using MongoDB service
   sudo systemctl start mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

5. **Run the application**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

Once the server is running in development mode, visit:
- **Swagger UI**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health

## 🛡 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Available Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile
- `PATCH /api/auth/update-password` - Update password

#### Users (Protected)
- `GET /api/users/me` - Get current user profile
- `PATCH /api/users/me` - Update current user profile
- `DELETE /api/users/me` - Deactivate account

#### Users (Admin Only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user by ID
- `DELETE /api/users/:id` - Delete user by ID

## 📝 Example Usage

### Register a new user
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get user profile (with token)
```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer <your-jwt-token>"
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📊 Code Quality

```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix
```

## 🚀 Deployment

### Using PM2
```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start src/server.js --name rest-api

# Save PM2 configuration
pm2 save
pm2 startup
```

### Using Docker
```bash
# Build Docker image
docker build -t rest-api-starter .

# Run container
docker run -d -p 3000:3000 --name api rest-api-starter
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mongodb://your-mongodb-url/database-name
JWT_SECRET=your-very-secure-jwt-secret-key
```

## 🏗 Project Structure

```
rest-api-starter/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.js        # Application entry point
├── tests/               # Test files
├── logs/               # Log files
├── .env.example        # Environment template
├── .gitignore         # Git ignore file
├── package.json       # Dependencies and scripts
└── README.md          # Documentation
```

## 🔧 Configuration

### Rate Limiting
- Default: 100 requests per 15 minutes
- Configurable via `RATE_LIMIT_WINDOW_MS` and `RATE_LIMIT_MAX_REQUESTS`

### Logging
- Uses Winston logger with file rotation
- Separate error log file
- Configurable log levels

### Security Features
- Helmet.js for security headers
- CORS configuration
- Data sanitization against NoSQL injections
- XSS protection
- Parameter pollution protection

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Aslam Ahamed**
- GitHub: [@intruderfr](https://github.com/intruderfr)
- Email: aslamahamed47@gmail.com
- LinkedIn: [aslam-ahamed](https://linkedin.com/in/aslam-ahamed)

## 🙏 Acknowledgments

- Express.js team for the excellent web framework
- Mongoose team for the MongoDB ODM
- All contributors to the open-source libraries used in this project

---

⭐ Star this repo if you find it helpful!