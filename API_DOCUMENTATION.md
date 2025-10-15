# API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-domain.com/api`

## Authentication

### Register User
**POST** `/register`

Register a new user account.

**Request Body:**
```json
{
  "userName": "string (3-50 chars, alphanumeric + underscore)",
  "email": "string (valid email)",
  "password": "string (min 6 chars, must contain uppercase, lowercase, number)",
  "role": "string (optional: 'admin' or 'user', default: 'user')"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "userName": "username",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Status Codes:**
- `201` - User created successfully
- `400` - Validation error
- `409` - User already exists
- `500` - Server error

### Login User
**POST** `/`

Authenticate user and return user information.

**Request Body:**
```json
{
  "userName": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "user_id",
    "userName": "username",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Status Codes:**
- `200` - Login successful
- `400` - Missing credentials
- `401` - Invalid credentials or account deactivated
- `500` - Server error

## Content Management

### Upload Streaming Content
**POST** `/stream_source/put_stream`

Upload streaming content with multiple quality options.

**Headers:**
```
x-User: username
x-Pass: password
Content-Type: application/json
```

**Request Body:**
```json
{
  "_id": "string (TMDB ID)",
  "media_type": "string (movie/tv)",
  "title": "string",
  "season": "number (optional, for TV shows)",
  "episode": "number (optional, for TV shows)",
  "isHdCam": "boolean",
  "streamfrom": [
    {
      "quality": "string (e.g., 1080p, 720p)",
      "urls": [
        {
          "url": "string (streaming URL)",
          "priority": "string (priority number)",
          "status": "string (default: 200)",
          "lastCheckedAt": "date (optional)"
        }
      ]
    }
  ]
}
```

**Response:**
```json
{
  "message": "Content uploaded successfully"
}
```

**Status Codes:**
- `200` - Upload successful
- `400` - Validation error
- `401` - Authentication required
- `500` - Server error

## Trending Management

### Get Trending Content
**GET** `/trending/get_trending`

Retrieve all trending content.

**Headers:**
```
x-User: username
x-Pass: password
```

**Response:**
```json
{
  "trending": [
    {
      "_id": "trending_id",
      "title": "string",
      "description": "string",
      "image": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ]
}
```

### Add Trending Content
**POST** `/trending/put_trending`

Add new trending content.

**Headers:**
```
x-User: username
x-Pass: password
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "string",
  "description": "string",
  "image": "string (URL)",
  "priority": "number (optional)"
}
```

## Notifications

### Send Push Notification
**POST** `/sendNotification`

Send push notification via Firebase.

**Headers:**
```
x-User: username
x-Pass: password
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "string",
  "body": "string",
  "image": "string (optional, URL)",
  "token": "string (optional, specific device token)",
  "topic": "string (optional, topic for broadcast)",
  "data": "object (optional, custom data)"
}
```

**Response:**
```json
{
  "message": "Notification sent successfully",
  "response": "firebase_response"
}
```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "message": "Validation Error",
  "errors": ["field1 error", "field2 error"]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 409 Conflict
```json
{
  "message": "Resource already exists",
  "field": "fieldName"
}
```

### 429 Too Many Requests
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

## Rate Limiting

- **General endpoints**: 100 requests per 15 minutes per IP
- **Authentication endpoints**: 5 requests per 15 minutes per IP
- **Upload endpoints**: 10 requests per minute per IP

## Security Headers

All responses include security headers via Helmet:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (HTTPS only)

## CORS Configuration

Allowed origins are configurable via environment variables:
- Development: `http://localhost:3000`, `http://localhost:5000`
- Production: Configure via `ALLOWED_ORIGINS` environment variable
