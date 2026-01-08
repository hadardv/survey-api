# Survey API Documentation

Base URL: `http://localhost:5000`

All responses follow this format:
```json
{
  "success": true/false,
  "data": {},
  "error": "error message if any"
}
```

## Endpoints

### 1. Create a New Survey

**POST** `/api/surveys`

Creates a new survey with options and initializes vote counts to 0.

**Request Body:**
```json
{
  "title": "Favorite Programming Language",
  "question": "What is your favorite programming language?",
  "options": ["JavaScript", "Python", "Java", "Go"]
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Favorite Programming Language",
    "question": "What is your favorite programming language?",
    "options": ["JavaScript", "Python", "Java", "Go"],
    "votes": [0, 0, 0, 0],
    "createdAt": "2024-01-08T12:00:00.000Z",
    "totalVotes": 0
  }
}
```

**Validation:**
- `title`: Required, max 200 characters
- `question`: Required, max 500 characters
- `options`: Required, array with at least 2 options

---

### 2. Get All Surveys

**GET** `/api/surveys`

Retrieves all surveys, sorted by creation date (newest first).

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Favorite Programming Language",
      "question": "What is your favorite programming language?",
      "options": ["JavaScript", "Python", "Java", "Go"],
      "votes": [15, 23, 8, 12],
      "createdAt": "2024-01-08T12:00:00.000Z",
      "totalVotes": 58
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Best Framework",
      "question": "Which framework do you prefer?",
      "options": ["React", "Vue", "Angular"],
      "votes": [45, 30, 15],
      "createdAt": "2024-01-08T11:00:00.000Z",
      "totalVotes": 90
    }
  ]
}
```

---

### 3. Get Survey by ID

**GET** `/api/surveys/:id`

Retrieves a single survey by its ID.

**Parameters:**
- `id` (path): MongoDB ObjectId of the survey

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Favorite Programming Language",
    "question": "What is your favorite programming language?",
    "options": ["JavaScript", "Python", "Java", "Go"],
    "votes": [15, 23, 8, 12],
    "createdAt": "2024-01-08T12:00:00.000Z",
    "totalVotes": 58
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Survey not found"
}
```

---

### 4. Vote for an Option

**POST** `/api/surveys/:id/vote`

Increments the vote count for a specific option.

**Parameters:**
- `id` (path): MongoDB ObjectId of the survey

**Request Body:**
```json
{
  "optionIndex": 1
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Favorite Programming Language",
    "question": "What is your favorite programming language?",
    "options": ["JavaScript", "Python", "Java", "Go"],
    "votes": [15, 24, 8, 12],
    "createdAt": "2024-01-08T12:00:00.000Z",
    "totalVotes": 59
  }
}
```

**Validation:**
- `optionIndex`: Required, must be a valid index (0 to options.length - 1)

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid option index. Must be between 0 and 3"
}
```

---

### 5. Delete Survey

**DELETE** `/api/surveys/:id`

Deletes a survey by its ID.

**Parameters:**
- `id` (path): MongoDB ObjectId of the survey

**Response (200 OK):**
```json
{
  "success": true,
  "data": {},
  "message": "Survey deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Survey not found"
}
```

---

## Example Usage with cURL

### Create a Survey
```bash
curl -X POST http://localhost:5000/api/surveys \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Favorite Color",
    "question": "What is your favorite color?",
    "options": ["Red", "Blue", "Green", "Yellow"]
  }'
```

### Get All Surveys
```bash
curl http://localhost:5000/api/surveys
```

### Get Survey by ID
```bash
curl http://localhost:5000/api/surveys/507f1f77bcf86cd799439011
```

### Vote for an Option
```bash
curl -X POST http://localhost:5000/api/surveys/507f1f77bcf86cd799439011/vote \
  -H "Content-Type: application/json" \
  -d '{"optionIndex": 2}'
```

### Delete a Survey
```bash
curl -X DELETE http://localhost:5000/api/surveys/507f1f77bcf86cd799439011
```

---

## Example Usage with Axios (Frontend)

```javascript
import api from './services/api';

// Create a survey
const createSurvey = async () => {
  const response = await api.post('/api/surveys', {
    title: 'Favorite Color',
    question: 'What is your favorite color?',
    options: ['Red', 'Blue', 'Green', 'Yellow']
  });
  console.log(response.data);
};

// Get all surveys
const getAllSurveys = async () => {
  const response = await api.get('/api/surveys');
  console.log(response.data);
};

// Get one survey
const getSurvey = async (id) => {
  const response = await api.get(`/api/surveys/${id}`);
  console.log(response.data);
};

// Vote
const vote = async (surveyId, optionIndex) => {
  const response = await api.post(`/api/surveys/${surveyId}/vote`, {
    optionIndex
  });
  console.log(response.data);
};

// Delete survey
const deleteSurvey = async (id) => {
  const response = await api.delete(`/api/surveys/${id}`);
  console.log(response.data);
};
```

---

## Error Codes

- **200** - Success
- **201** - Created
- **400** - Bad Request (validation error)
- **404** - Not Found
- **500** - Internal Server Error

---

## Notes

- All timestamps are in ISO 8601 format
- The `totalVotes` field is a virtual field calculated from the votes array
- Option indices are zero-based (first option is index 0)
- The API supports CORS for frontend integration

