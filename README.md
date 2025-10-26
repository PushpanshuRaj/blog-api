# Blog REST API

A simple RESTful API built using **Node.js**, **Express**, and **MongoDB** for managing blog posts, user authentication, and comments.

---

## Features

- User registration and login using **JWT authentication**
- CRUD operations for **Blog Posts**
- Add and view **Comments** on posts
- Role-based access control (admin/user)
- Centralized error handling
- Integrated **Postman collection** for testing
- **Jest + Supertest** test cases for major endpoints

---

## Tech Stack

- **Language:** Node.js (JavaScript)
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JSON Web Token (JWT)
- **Testing:** Jest, Supertest
- **Documentation:** Postman

---

## Project Structure

```
blog-api/
│
├── controllers/        # Route handlers
├── middleware/         # Auth and error middleware
├── models/             # Mongoose schemas (User, Post, Comment)
├── routes/             # API route definitions
├── tests/              # Jest + Supertest test files
├── utils/              # Helper files
├── .env.example        # Example environment file
├── package.json
└── server.js           # Entry point
```

---

## ⚙️ Setup Instructions

1. **Clone Repository**

   ```bash
   git clone https://github.com/<your-username>/blog-api.git
   cd blog-api
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Setup Environment Variables**

   Copy `.env.example` → `.env` and configure:

   ```
   PORT=5000
   DATABASE_URL=mongodb://localhost:27017/blogdb
   JWT_SECRET=secretkey
   ```

4. **Start MongoDB**
   Make sure MongoDB is running locally.

5. **Run the Server**

   ```bash
   npm start
   ```
   or, for development with hot-reload:
   ```bash
   npm run dev
   ```

6. **Run Tests**

   ```bash
   npm test
   ```

---

## Authentication Flow

1. **Register a user**
   ```
   POST /api/auth/register
   ```
   Example body:
   ```json
   {
     "username": "john",
     "email": "john@example.com",
     "password": "123456"
   }
   ```

2. **Login to get JWT token**
   ```
   POST /api/auth/login
   ```
   Response example:
   ```json
   {
     "token": "Bearer <your-jwt-token>"
   }
   ```

3. **Use the token in all protected routes**
   Example header:
   ```
   Authorization: Bearer <your-jwt-token>
   ```

---

## API Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|--------|-----------|-------------|----------------|
| POST | /api/auth/register | Register a new user |  |
| POST | /api/auth/login | Login and get token | |
| GET | /api/posts | Get all posts |  |
| POST | /api/posts | Create new post | |
| GET | /api/posts/:id | Get single post |  |
| PUT | /api/posts/:id | Update post |  |
| DELETE | /api/posts/:id | Delete post |  (admin/user owner) |
| POST | /api/posts/:id/comments | Add comment | |
| GET | /api/posts/:id/comments | Get comments of a post |  |

---

## Testing with Postman

1. Import `blog-api-postman-collection.json` into Postman.
2. Start the server.
3. Use the **Register → Login → Use Token → CRUD Post/Comments** sequence.
4. All endpoints are preconfigured with headers and sample bodies.

---

## Final Deliverables

- Fully functional REST API for blog posts and comments  
- MongoDB schema and setup  
- Postman documentation  
- Unit & integration tests  
- Refactored, readable, and maintainable code  
- GitHub-ready project

---

**Author:** Pushpanshu Raj  
**Internship:** National Informatics Centre (NIC)  
**Authentication:** JWT  
**Database:** MongoDB  
**Framework:** Express.js  
**Language:** Node.js
