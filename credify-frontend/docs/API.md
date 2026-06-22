# Credify Frontend — API Integration Guide

## Base URL

```
Development:  http://localhost:8000/api
Production:   https://api.credify.com.gh/api
```

Set via `VITE_API_BASE_URL` in `.env.local`.

---

## Authentication

All protected endpoints require a Bearer token in the `Authorization` header.

```
Authorization: Bearer {token}
```

The Axios instance in `src/lib/axios.js` attaches this automatically from `localStorage`.

---

## Endpoints

### Auth

| Method | Endpoint                    | Description                     |
|--------|-----------------------------|---------------------------------|
| POST   | /auth/login                 | Login with email + password     |
| POST   | /auth/register              | Register new user               |
| POST   | /auth/logout                | Invalidate token                |
| GET    | /auth/me                    | Get current user                |
| PUT    | /auth/profile               | Update profile                  |
| POST   | /auth/avatar                | Upload avatar (multipart)       |
| POST   | /auth/forgot-password       | Send reset link                 |
| POST   | /auth/reset-password        | Reset with token                |

**Login request:**
```json
{ "email": "user@example.com", "password": "SecurePass123" }
```

**Login response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJ...",
    "user": {
      "id": "u1",
      "name": "Annastasia Amarachi",
      "email": "annastasia@gmail.com",
      "role": "student",
      "university": "University of Ghana",
      "subscribed": true,
      "profileComplete": true
    }
  }
}
```

---

### Projects

| Method | Endpoint                        | Description                        |
|--------|---------------------------------|------------------------------------|
| GET    | /projects                       | List all projects (with filters)   |
| GET    | /projects/:id                   | Get single project                 |
| POST   | /projects                       | Create project (company)           |
| PUT    | /projects/:id                   | Update project (company)           |
| DELETE | /projects/:id                   | Delete project (company)           |
| POST   | /projects/:id/start             | Student starts a project           |
| GET    | /projects/my                    | Get student's projects             |
| POST   | /projects/:id/approve           | Admin approves project             |
| POST   | /projects/:id/reject            | Admin rejects project              |

**Query params for GET /projects:**
```
?skill=IT&status=Open&page=1&perPage=12
```

**Project object:**
```json
{
  "id": 1,
  "title": "Build a REST API with Node.js",
  "description": "Create a fully documented RESTful API...",
  "skill": "IT",
  "company": "TechBridge Ltd",
  "duration": "3 weeks",
  "type": "Remote",
  "status": "Open",
  "approval": "Approved",
  "instructions": "...",
  "submissionMethod": "File Upload",
  "createdAt": "2025-01-20T10:00:00Z"
}
```

---

### Submissions

| Method | Endpoint                         | Description                        |
|--------|----------------------------------|------------------------------------|
| POST   | /submissions/:projectId          | Submit work (multipart/form-data)  |
| GET    | /submissions/my                  | Get student's submissions          |
| GET    | /submissions/:id                 | Get single submission              |
| GET    | /submissions/project/:projectId  | Get all submissions for a project  |
| POST   | /submissions/:id/rate            | Admin rates a submission           |

**Submit work (multipart):**
```
file: <binary>        (if file upload)
link: "https://..."   (if link submission)
notes: "..."          (optional)
projectId: "1"
```

**Rate submission:**
```json
{
  "rating": "green",
  "feedback": "Excellent work! Clean code and well-documented."
}
```

---

### Courses

| Method | Endpoint                  | Description                     |
|--------|---------------------------|---------------------------------|
| GET    | /courses                  | List all courses                |
| GET    | /courses/:id              | Get single course               |
| POST   | /courses/:id/enroll       | Enroll in a course              |
| PUT    | /courses/:id/progress     | Update course progress          |
| POST   | /courses/:id/complete     | Mark course as complete         |
| GET    | /courses/my               | Get student's courses           |

**Update progress:**
```json
{ "progress": 75 }
```

---

### Badges

| Method | Endpoint                    | Description                   |
|--------|-----------------------------|-------------------------------|
| GET    | /badges/my                  | Get student's badges          |
| GET    | /badges/:id                 | Get single badge              |
| GET    | /badges/:id/download        | Download badge as SVG         |
| POST   | /badges/issue/:submissionId | Admin issues badge            |

**Badge object:**
```json
{
  "id": 1,
  "title": "Social Media Campaign Design",
  "skill": "Marketing",
  "company": "AdVantage Ghana",
  "rating": "green",
  "date": "2025-04-12",
  "certEligible": true,
  "certPaid": false,
  "certId": null,
  "earnedAt": "2025-04-12T14:30:00Z"
}
```

---

### Certificates

| Method | Endpoint                       | Description                          |
|--------|--------------------------------|--------------------------------------|
| GET    | /certificates/my               | Get student's certificates           |
| GET    | /certificates/:id              | Get single certificate               |
| POST   | /certificates/purchase/:badgeId| Initiate purchase (returns pay link) |
| GET    | /certificates/verify/:certId   | Public verification                  |
| GET    | /certificates/:id/download     | Download certificate PDF             |
| POST   | /certificates/:id/approve      | Admin approves certificate           |

**Purchase response:**
```json
{
  "success": true,
  "data": {
    "paymentUrl": "https://checkout.paystack.com/...",
    "reference": "CRED-2025-001",
    "amount": 20,
    "currency": "GHS"
  }
}
```

**Verify response:**
```json
{
  "valid": true,
  "data": {
    "name": "Annastasia Amarachi",
    "project": "Social Media Campaign Design",
    "skill": "Marketing",
    "rating": "green",
    "issuedAt": "2025-04-12",
    "certId": "CRED-2025-ABC123"
  }
}
```

---

### Payments

| Method | Endpoint                              | Description                        |
|--------|---------------------------------------|------------------------------------|
| POST   | /payments/paystack/initialize         | Initialize Paystack payment        |
| GET    | /payments/paystack/verify/:reference  | Verify Paystack payment            |
| POST   | /payments/flutterwave/initialize      | Initialize Flutterwave payment     |
| GET    | /payments/flutterwave/verify/:txRef   | Verify Flutterwave payment         |
| GET    | /payments/history                     | Get student's payment history      |

---

### Leaderboard

| Method | Endpoint            | Description             |
|--------|---------------------|-------------------------|
| GET    | /leaderboard/top10  | Get top 10 students     |
| GET    | /leaderboard/my-rank| Get student's own rank  |

**Top 10 response:**
```json
{
  "data": [
    { "rank": 1, "name": "Kwame Asante", "badges": 9, "score": 24, "green": 7, "yellow": 2, "red": 0 }
  ]
}
```

---

### Company

| Method | Endpoint                 | Description                     |
|--------|--------------------------|---------------------------------|
| GET    | /company/profile         | Get company profile             |
| PUT    | /company/profile         | Update company profile          |
| GET    | /company/projects        | Get company's projects          |
| POST   | /company/projects        | Add new project                 |
| PUT    | /company/projects/:id    | Update project                  |
| DELETE | /company/projects/:id    | Delete project                  |

---

### Admin

| Method | Endpoint                      | Description                     |
|--------|-------------------------------|---------------------------------|
| GET    | /admin/users                  | List all users                  |
| PUT    | /admin/users/:id/suspend      | Suspend/unsuspend user          |
| PUT    | /admin/users/:id/promote      | Promote to admin                |
| GET    | /admin/projects/pending       | Get pending projects            |
| POST   | /admin/projects/:id/approve   | Approve project                 |
| POST   | /admin/projects/:id/reject    | Reject project                  |
| GET    | /admin/companies/pending      | Get pending companies           |
| POST   | /admin/companies/:id/approve  | Approve company                 |
| POST   | /admin/companies/:id/reject   | Reject company                  |
| GET    | /admin/submissions/pending    | Get unrated submissions         |
| GET    | /admin/certificates/pending   | Get pending certificate requests|
| GET    | /admin/stats                  | Dashboard stats overview        |

---

## Error Responses

All errors follow this structure:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Email is already registered",
    "password": "Must be at least 8 characters"
  },
  "statusCode": 422
}
```

### Common HTTP status codes:

| Code | Meaning                               |
|------|---------------------------------------|
| 200  | OK                                    |
| 201  | Created                               |
| 400  | Bad request                           |
| 401  | Unauthenticated (token missing/invalid)|
| 403  | Forbidden (wrong role)                |
| 404  | Not found                             |
| 422  | Validation error                      |
| 429  | Rate limited                          |
| 500  | Server error                          |

---

## Pagination

All list endpoints support pagination:

**Request:**
```
GET /projects?page=1&perPage=12
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "total": 48,
    "page": 1,
    "perPage": 12,
    "totalPages": 4,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## File Uploads

Submissions use `multipart/form-data`. Max file size: **10MB**.

```js
const formData = new FormData()
formData.append('file', file)
formData.append('projectId', '1')
formData.append('notes', 'Here is my submission...')

await submissionService.submit(projectId, formData)
```

Accepted types: `.pdf`, `.doc`, `.docx`, `.zip`, `.png`, `.jpg`, `.jpeg`
