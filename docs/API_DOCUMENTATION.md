# ApplyTrack — REST API Documentation

**Base URL:** `http://localhost:5000/api`

---

## 1. Health Check
- **GET** `/health`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "ApplyTrack API is running",
  "timestamp": "2026-12-12T04:30:00.000Z"
}
```

---

## 2. Get All Applications
- **GET** `/applications`
- **Query Parameters** (all optional):
  - `search`: Case-insensitive match on `companyName`, `jobRole`, or `location`
  - `status`: Filter by status (`Wishlist`, `Applied`, `Under Review`, `Interview`, `Selected`, `Rejected`, or `All`)
  - `jobType`: Filter by job type (`Internship`, `Full-Time`, `Part-Time`, `Contract`, `Remote`, or `All`)
  - `sort`: `newest` (default), `oldest`, `company`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "675a...",
      "companyName": "Frigga Cloud",
      "jobRole": "Software Developer Intern",
      "jobType": "Internship",
      "location": "Remote",
      "applicationDate": "2026-12-12T00:00:00.000Z",
      "status": "Applied"
    }
  ]
}
```

---

## 3. Get Application by ID
- **GET** `/applications/:id`
- **Response (`200 OK`)**: Returns `{ "success": true, "data": { ... } }`
- **Errors**:
  - `400 Bad Request` — Invalid MongoDB ObjectId format
  - `404 Not Found` — Application not found

---

## 4. Create Application
- **POST** `/applications`
- **Request Body**:
```json
{
  "companyName": "Frigga Cloud",
  "jobRole": "Software Developer Intern",
  "jobType": "Internship",
  "location": "Remote",
  "applicationDate": "2026-12-12",
  "jobDescription": "Full-stack MERN development",
  "jobUrl": "https://friggacloud.com/careers",
  "status": "Applied",
  "interviewDate": null,
  "notes": "Submitted assessment"
}
```
- **Response (`201 Created`)**: Returns `{ "success": true, "message": "Application created successfully.", "data": { ... } }`
- **Errors**: `400 Bad Request` when required fields are missing or invalid.

---

## 5. Update Application
- **PUT** `/applications/:id`
- **Request Body**: Same schema as Create Application.
- **Response (`200 OK`)**: Returns `{ "success": true, "message": "Application updated successfully.", "data": { ... } }`
- **Errors**: `400 Bad Request` (validation/ID), `404 Not Found`

---

## 6. Delete Application
- **DELETE** `/applications/:id`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Application deleted successfully.",
  "data": { "id": "675a..." }
}
```

---

## 7. Get Analytics
- **GET** `/analytics`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "data": {
    "summary": {
      "total": 1,
      "wishlist": 0,
      "applied": 1,
      "underReview": 0,
      "interview": 0,
      "selected": 0,
      "rejected": 0
    },
    "byStatus": [{ "status": "Applied", "count": 1 }],
    "byJobType": [{ "jobType": "Internship", "count": 1 }],
    "monthlyTrend": [{ "month": "2026-12", "count": 1 }],
    "recentApplications": []
  }
}
```
