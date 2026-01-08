# Survey API

Backend API for the Survey System built with Node.js, Express, and MongoDB.

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   - Copy `.env` file and update the values:
     - `MONGO_URI`: Your MongoDB connection string
     - `PORT`: Server port (default: 5000)
     - `JWT_SECRET`: Secret key for JWT authentication
     - `CORS_ORIGIN`: Frontend URL for CORS

3. **Start the server:**

   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

## Project Structure

```
survey-api/
├── src/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   └── controllers/     # Route controllers
├── server.js            # Entry point
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## Available Scripts

- `npm start` - Start the server
- `npm run dev` - Start the server with nodemon (auto-reload)
- `npm test` - Run tests (not configured yet)

## API Endpoints

### Health Check

- `GET /` - API status
- `GET /health` - Health check endpoint

### Survey Management

- `POST /api/surveys` - Create a new survey
- `GET /api/surveys` - Get all surveys
- `GET /api/surveys/:id` - Get a specific survey
- `POST /api/surveys/:id/vote` - Vote for an option
- `DELETE /api/surveys/:id` - Delete a survey

**📖 For detailed API documentation with examples, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**

## Technologies

- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing
- **nodemon** - Development auto-reload

## Environment Variables

Required environment variables:

- `MONGO_URI` - MongoDB connection URI
- `PORT` - Server port number
- `NODE_ENV` - Environment (development/production)
- `JWT_SECRET` - JWT secret key
- `CORS_ORIGIN` - Allowed CORS origin
