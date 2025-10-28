# Google Calendar Clone - Backend API

A RESTful API built with Node.js, Express, TypeScript, and PostgreSQL for managing calendar events.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **CORS**: Enabled for cross-origin requests

## Prerequisites

Before running the backend, ensure you have the following installed:

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Copy the `.env.example` file to `.env` and update with your database credentials:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` file:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/calendar_clone?schema=public"
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

3. **Set up PostgreSQL database:**

   Create the database:
   ```bash
   createdb calendar_clone
   ```

   Or using psql:
   ```sql
   CREATE DATABASE calendar_clone;
   ```

4. **Generate Prisma client:**
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```

6. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```
Server will run on `http://localhost:5000` with hot-reload enabled.

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### Base URL
```
http://localhost:5000
```

### Health Check
```http
GET /health
```
Returns server status.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-10-27T00:00:00.000Z"
}
```

---

### Events API

#### 1. Get All Events
```http
GET /api/events
```

**Query Parameters (optional):**
- `startDate` (string, ISO 8601 datetime): Filter events starting from this date
- `endDate` (string, ISO 8601 datetime): Filter events until this date

**Example:**
```http
GET /api/events?startDate=2025-01-01T00:00:00Z&endDate=2025-12-31T23:59:59Z
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clxxx...",
      "title": "Team Meeting",
      "description": "Weekly sync-up",
      "startTime": "2025-10-27T10:00:00.000Z",
      "endTime": "2025-10-27T11:00:00.000Z",
      "isAllDay": false,
      "color": "#1976d2",
      "createdAt": "2025-10-27T00:00:00.000Z",
      "updatedAt": "2025-10-27T00:00:00.000Z"
    }
  ],
  "message": "Retrieved 1 event(s)"
}
```

#### 2. Get Event by ID
```http
GET /api/events/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clxxx...",
    "title": "Team Meeting",
    "description": "Weekly sync-up",
    "startTime": "2025-10-27T10:00:00.000Z",
    "endTime": "2025-10-27T11:00:00.000Z",
    "isAllDay": false,
    "color": "#1976d2",
    "createdAt": "2025-10-27T00:00:00.000Z",
    "updatedAt": "2025-10-27T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Event not found"
}
```

#### 3. Create Event
```http
POST /api/events
```

**Request Body:**
```json
{
  "title": "New Meeting",
  "description": "Optional description",
  "startTime": "2025-10-27T14:00:00Z",
  "endTime": "2025-10-27T15:00:00Z",
  "isAllDay": false,
  "color": "#1976d2"
}
```

**Validation Rules:**
- `title`: Required, non-empty string
- `description`: Optional string
- `startTime`: Required, valid ISO 8601 datetime
- `endTime`: Required, valid ISO 8601 datetime, must be after startTime
- `isAllDay`: Optional boolean (default: false)
- `color`: Optional hex color code (default: "#1976d2")

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "clxxx...",
    "title": "New Meeting",
    "description": "Optional description",
    "startTime": "2025-10-27T14:00:00.000Z",
    "endTime": "2025-10-27T15:00:00.000Z",
    "isAllDay": false,
    "color": "#1976d2",
    "createdAt": "2025-10-27T00:00:00.000Z",
    "updatedAt": "2025-10-27T00:00:00.000Z"
  },
  "message": "Event created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Validation error",
  "message": "title: Title is required, startTime: Start time must be before end time"
}
```

#### 4. Update Event
```http
PUT /api/events/:id
```

**Request Body (all fields optional):**
```json
{
  "title": "Updated Meeting",
  "description": "Updated description",
  "startTime": "2025-10-27T15:00:00Z",
  "endTime": "2025-10-27T16:00:00Z",
  "isAllDay": false,
  "color": "#d32f2f"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clxxx...",
    "title": "Updated Meeting",
    "description": "Updated description",
    "startTime": "2025-10-27T15:00:00.000Z",
    "endTime": "2025-10-27T16:00:00.000Z",
    "isAllDay": false,
    "color": "#d32f2f",
    "createdAt": "2025-10-27T00:00:00.000Z",
    "updatedAt": "2025-10-27T01:00:00.000Z"
  },
  "message": "Event updated successfully"
}
```

#### 5. Delete Event
```http
DELETE /api/events/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Event not found"
}
```

---

## Database Schema

### Event Model

| Field       | Type     | Required | Default     | Description                |
|-------------|----------|----------|-------------|----------------------------|
| id          | String   | Yes      | auto (cuid) | Unique identifier          |
| title       | String   | Yes      | -           | Event title                |
| description | String   | No       | null        | Event description          |
| startTime   | DateTime | Yes      | -           | Event start time           |
| endTime     | DateTime | Yes      | -           | Event end time             |
| isAllDay    | Boolean  | No       | false       | All-day event flag         |
| color       | String   | No       | #1976d2     | Event color (hex code)     |
| createdAt   | DateTime | Yes      | now()       | Creation timestamp         |
| updatedAt   | DateTime | Yes      | auto        | Last update timestamp      |

---

## Architecture & Design Decisions

### 1. **TypeScript**
   - Provides type safety and better developer experience
   - Catches errors at compile-time rather than runtime
   - Improves code documentation and IDE support

### 2. **Prisma ORM**
   - Type-safe database queries
   - Automatic migrations
   - Excellent TypeScript integration
   - Built-in connection pooling

### 3. **Zod Validation**
   - Runtime type validation
   - Schema-based validation matching TypeScript types
   - Clear, descriptive error messages
   - Composable validation schemas

### 4. **Express.js**
   - Lightweight and flexible
   - Large ecosystem of middleware
   - Well-documented and widely adopted
   - Easy to test and maintain

### 5. **Error Handling**
   - Centralized error handling middleware
   - Custom AppError class for controlled errors
   - Zod validation errors mapped to user-friendly messages
   - Different error responses for development vs production

### 6. **CORS Configuration**
   - Configurable origin for frontend communication
   - Credentials support for authenticated requests
   - Environment-based configuration

---

## Business Logic & Edge Cases

### 1. **Event Time Validation**
   - Start time must always be before end time
   - All-day events automatically set to full day (00:00:00 to 23:59:59)
   - Time zone handling: All times stored in UTC, converted on frontend

### 2. **Event Overlap**
   - Currently allows overlapping events (like Google Calendar)
   - Can be extended to detect conflicts if needed

### 3. **Data Integrity**
   - Title is required and cannot be empty
   - Color must be valid hex code
   - Automatic timestamps for audit trail

### 4. **Query Optimization**
   - Date range filtering at database level
   - Events ordered by startTime by default
   - Indexed fields for fast lookups

### 5. **Error Handling**
   - 400: Validation errors
   - 404: Resource not found
   - 500: Server errors
   - Clear error messages for debugging

---

## Testing

### Manual Testing with curl

**Create an event:**
```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Event",
    "startTime": "2025-10-27T10:00:00Z",
    "endTime": "2025-10-27T11:00:00Z"
  }'
```

**Get all events:**
```bash
curl http://localhost:5000/api/events
```

**Update an event:**
```bash
curl -X PUT http://localhost:5000/api/events/EVENT_ID \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Event"}'
```

**Delete an event:**
```bash
curl -X DELETE http://localhost:5000/api/events/EVENT_ID
```

### Using Prisma Studio

View and edit database records visually:
```bash
npm run prisma:studio
```

Opens browser at `http://localhost:5555`

---

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running: `pg_ctl status`
- Verify database exists: `psql -l`
- Check credentials in `.env` file
- Test connection: `psql -U username -d calendar_clone`

### Migration Errors
- Reset database: `npx prisma migrate reset`
- Generate fresh client: `npm run prisma:generate`
- Check Prisma schema syntax: `npx prisma validate`

### Port Already in Use
- Change PORT in `.env` file
- Kill process: `lsof -ti:5000 | xargs kill -9`

---

## Future Enhancements

1. **Authentication & Authorization**
   - User registration and login
   - JWT-based authentication
   - User-specific calendars

2. **Advanced Features**
   - Recurring events (daily, weekly, monthly, yearly)
   - Event reminders and notifications
   - Calendar sharing and permissions
   - Event categories/tags

3. **Performance Optimizations**
   - Redis caching layer
   - Database query optimization
   - API rate limiting
   - Pagination for large datasets

4. **Testing**
   - Unit tests with Jest
   - Integration tests for API endpoints
   - E2E testing with Supertest

5. **Monitoring & Logging**
   - Structured logging with Winston
   - Error tracking with Sentry
   - Performance monitoring
   - API analytics

---

## License

ISC

## Author

Calendar Clone Team

---

## Support

For issues and questions, please create an issue in the repository.

