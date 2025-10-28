# 🔌 API Documentation

Complete reference for the Google Calendar Clone REST API.

**Base URL (Development)**: `http://localhost:5001`  
**Base URL (Production)**: `https://your-backend.railway.app`

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Endpoints](#endpoints)
   - [Health Check](#health-check)
   - [Get All Events](#get-all-events)
   - [Get Single Event](#get-single-event)
   - [Create Event](#create-event)
   - [Update Event](#update-event)
   - [Delete Event](#delete-event)
3. [Error Responses](#error-responses)
4. [Examples](#examples)

---

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible.

> **Note**: In a production environment, you would typically add authentication (JWT, OAuth, etc.)

---

## Endpoints

### Health Check

**GET** `/health`

Check if the API server is running and responsive.

**Response**
```json
{
  "success": true,
  "status": "ok",
  "message": "Server is running",
  "timestamp": "2025-10-27T10:00:00.000Z",
  "environment": "production"
}
```

**Status Codes**
- `200` - Server is healthy

---

### Get All Events

**GET** `/api/events`

Retrieve all events, optionally filtered by date range.

**Query Parameters**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `startDate` | string | No | ISO date string (YYYY-MM-DD) - Filter events starting from this date |
| `endDate` | string | No | ISO date string (YYYY-MM-DD) - Filter events ending before this date |

**Example Request**
```
GET /api/events?startDate=2025-10-01&endDate=2025-10-31
```

**Response**
```json
{
  "success": true,
  "data": [
    {
      "id": "clm123abc",
      "title": "Team Meeting",
      "description": "Weekly sync with the team",
      "startTime": "2025-10-27T10:00:00.000Z",
      "endTime": "2025-10-27T11:00:00.000Z",
      "isAllDay": false,
      "color": "#1976d2",
      "createdAt": "2025-10-26T20:00:00.000Z",
      "updatedAt": "2025-10-26T20:00:00.000Z"
    },
    {
      "id": "clm456def",
      "title": "Project Deadline",
      "description": "Submit final report",
      "startTime": "2025-10-30T00:00:00.000Z",
      "endTime": "2025-10-30T23:59:59.000Z",
      "isAllDay": true,
      "color": "#d32f2f",
      "createdAt": "2025-10-25T15:00:00.000Z",
      "updatedAt": "2025-10-26T10:00:00.000Z"
    }
  ]
}
```

**Status Codes**
- `200` - Success
- `400` - Invalid query parameters

---

### Get Single Event

**GET** `/api/events/:id`

Retrieve a specific event by its ID.

**Path Parameters**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Event ID |

**Example Request**
```
GET /api/events/clm123abc
```

**Response**
```json
{
  "success": true,
  "data": {
    "id": "clm123abc",
    "title": "Team Meeting",
    "description": "Weekly sync with the team",
    "startTime": "2025-10-27T10:00:00.000Z",
    "endTime": "2025-10-27T11:00:00.000Z",
    "isAllDay": false,
    "color": "#1976d2",
    "createdAt": "2025-10-26T20:00:00.000Z",
    "updatedAt": "2025-10-26T20:00:00.000Z"
  }
}
```

**Status Codes**
- `200` - Success
- `404` - Event not found

---

### Create Event

**POST** `/api/events`

Create a new calendar event.

**Request Body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ Yes | Event title (1-200 characters) |
| `description` | string | No | Event description |
| `startTime` | string | ✅ Yes | ISO 8601 date-time string |
| `endTime` | string | ✅ Yes | ISO 8601 date-time string (must be after startTime) |
| `isAllDay` | boolean | No | All-day event flag (default: false) |
| `color` | string | No | Hex color code (default: #1976d2) |

**Validation Rules**
- `title`: Must be 1-200 characters
- `startTime`: Must be valid ISO 8601 format
- `endTime`: Must be after `startTime`
- `color`: Must be valid hex code (#RRGGBB)

**Example Request**
```json
{
  "title": "Team Meeting",
  "description": "Weekly sync with the team",
  "startTime": "2025-10-27T10:00:00.000Z",
  "endTime": "2025-10-27T11:00:00.000Z",
  "isAllDay": false,
  "color": "#1976d2"
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "id": "clm789ghi",
    "title": "Team Meeting",
    "description": "Weekly sync with the team",
    "startTime": "2025-10-27T10:00:00.000Z",
    "endTime": "2025-10-27T11:00:00.000Z",
    "isAllDay": false,
    "color": "#1976d2",
    "createdAt": "2025-10-27T09:00:00.000Z",
    "updatedAt": "2025-10-27T09:00:00.000Z"
  },
  "message": "Event created successfully"
}
```

**Status Codes**
- `201` - Event created
- `400` - Validation error

---

### Update Event

**PUT** `/api/events/:id`

Update an existing event.

**Path Parameters**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Event ID |

**Request Body**

All fields are optional. Only include fields you want to update.

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Event title (1-200 characters) |
| `description` | string | Event description |
| `startTime` | string | ISO 8601 date-time string |
| `endTime` | string | ISO 8601 date-time string |
| `isAllDay` | boolean | All-day event flag |
| `color` | string | Hex color code |

**Example Request**
```json
{
  "title": "Updated Team Meeting",
  "startTime": "2025-10-27T14:00:00.000Z",
  "endTime": "2025-10-27T15:00:00.000Z"
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "id": "clm123abc",
    "title": "Updated Team Meeting",
    "description": "Weekly sync with the team",
    "startTime": "2025-10-27T14:00:00.000Z",
    "endTime": "2025-10-27T15:00:00.000Z",
    "isAllDay": false,
    "color": "#1976d2",
    "createdAt": "2025-10-26T20:00:00.000Z",
    "updatedAt": "2025-10-27T09:30:00.000Z"
  },
  "message": "Event updated successfully"
}
```

**Status Codes**
- `200` - Event updated
- `400` - Validation error
- `404` - Event not found

---

### Delete Event

**DELETE** `/api/events/:id`

Delete an event permanently.

**Path Parameters**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Event ID |

**Example Request**
```
DELETE /api/events/clm123abc
```

**Response**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

**Status Codes**
- `200` - Event deleted
- `404` - Event not found

---

## Error Responses

All endpoints return errors in this consistent format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

### Common Error Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| `400` | Bad Request | Invalid request body or parameters |
| `404` | Not Found | Resource doesn't exist |
| `500` | Internal Server Error | Server encountered an error |

### Example Validation Error

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "title",
      "message": "Title is required"
    },
    {
      "field": "endTime",
      "message": "End time must be after start time"
    }
  ]
}
```

---

## Examples

### Using cURL

**Get all events**
```bash
curl http://localhost:5001/api/events
```

**Get events for October 2025**
```bash
curl "http://localhost:5001/api/events?startDate=2025-10-01&endDate=2025-10-31"
```

**Create an event**
```bash
curl -X POST http://localhost:5001/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Team Meeting",
    "startTime": "2025-10-27T10:00:00.000Z",
    "endTime": "2025-10-27T11:00:00.000Z",
    "description": "Weekly sync",
    "color": "#1976d2"
  }'
```

**Update an event**
```bash
curl -X PUT http://localhost:5001/api/events/clm123abc \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Meeting",
    "startTime": "2025-10-27T14:00:00.000Z"
  }'
```

**Delete an event**
```bash
curl -X DELETE http://localhost:5001/api/events/clm123abc
```

---

### Using JavaScript (Axios)

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5001';

// Get all events
const getEvents = async () => {
  const response = await axios.get(`${API_URL}/api/events`, {
    params: {
      startDate: '2025-10-01',
      endDate: '2025-10-31'
    }
  });
  return response.data.data;
};

// Create event
const createEvent = async (eventData) => {
  const response = await axios.post(`${API_URL}/api/events`, {
    title: 'Team Meeting',
    startTime: '2025-10-27T10:00:00.000Z',
    endTime: '2025-10-27T11:00:00.000Z',
    description: 'Weekly sync',
    color: '#1976d2'
  });
  return response.data.data;
};

// Update event
const updateEvent = async (eventId, updates) => {
  const response = await axios.put(`${API_URL}/api/events/${eventId}`, updates);
  return response.data.data;
};

// Delete event
const deleteEvent = async (eventId) => {
  await axios.delete(`${API_URL}/api/events/${eventId}`);
};
```

---

### Using TypeScript

```typescript
import axios, { AxiosInstance } from 'axios';

interface Event {
  id?: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  isAllDay?: boolean;
  color?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

class CalendarApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async getEvents(startDate?: string, endDate?: string): Promise<Event[]> {
    const response = await this.client.get<ApiResponse<Event[]>>('/api/events', {
      params: { startDate, endDate },
    });
    return response.data.data || [];
  }

  async getEvent(id: string): Promise<Event> {
    const response = await this.client.get<ApiResponse<Event>>(`/api/events/${id}`);
    if (!response.data.data) throw new Error('Event not found');
    return response.data.data;
  }

  async createEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Promise<Event> {
    const response = await this.client.post<ApiResponse<Event>>('/api/events', event);
    if (!response.data.data) throw new Error('Failed to create event');
    return response.data.data;
  }

  async updateEvent(id: string, updates: Partial<Event>): Promise<Event> {
    const response = await this.client.put<ApiResponse<Event>>(`/api/events/${id}`, updates);
    if (!response.data.data) throw new Error('Failed to update event');
    return response.data.data;
  }

  async deleteEvent(id: string): Promise<void> {
    await this.client.delete(`/api/events/${id}`);
  }
}

// Usage
const api = new CalendarApiClient('http://localhost:5001');

// Get events
const events = await api.getEvents('2025-10-01', '2025-10-31');

// Create event
const newEvent = await api.createEvent({
  title: 'Team Meeting',
  startTime: '2025-10-27T10:00:00.000Z',
  endTime: '2025-10-27T11:00:00.000Z',
});
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production use, consider implementing:
- Rate limiting per IP (e.g., 100 requests per minute)
- Authentication-based rate limiting
- DDoS protection

---

## CORS Configuration

The API accepts requests from:
- `http://localhost:3000` (development)
- Configured `CORS_ORIGIN` environment variable (production)

Cross-origin requests from other domains will be rejected.

---

## Data Format Notes

1. **Dates**: All dates are in ISO 8601 format (UTC timezone)
   - Example: `2025-10-27T10:00:00.000Z`
   
2. **Colors**: Hex color codes with # prefix
   - Example: `#1976d2`
   
3. **IDs**: Auto-generated unique identifiers (cuid format)
   - Example: `clm123abc`

---

## Need Help?

- **Issues**: [GitHub Issues](https://github.com/yourusername/calendar-clone/issues)
- **Questions**: [GitHub Discussions](https://github.com/yourusername/calendar-clone/discussions)

---

**API Version**: 1.0.0  
**Last Updated**: October 2025
