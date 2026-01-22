# 📚 Notes Lab API

A simple **Node.js + Express + MongoDB** REST API that supports **user authentication** and **CRUD operations on notes**.

This project uses **JWT authentication**, with protected routes for note management.

---

## ✅ Project Structure

```
.
├── README.md
├── config
│   └── connection.js
├── controllers
│   ├── createNote.js
│   ├── deleteNote.js
│   ├── getNotes.js
│   ├── updateNote.js
│   ├── userLogin.js
│   └── userRegister.js
├── models
│   ├── Note.js
│   └── User.js
├── package-lock.json
├── package.json
├── routes
│   └── route.js
├── server.js
└── utils
    └── auth.js
```

---

## 🚀 Lab Requirements Covered

### **User Authentication**

* Register user
* Login user
* Generate JWT token

### **Notes CRUD**

* Create note
* Read all notes (user-specific)
* Update note (user-specific)
* Delete note (user-specific)

---

## 📌 Environment Variables

Create a `.env` file in the root folder:

```
PORT=3001
MONGO_URI=<YOUR_MONGODB_URI>
JWT_SECRET=<YOUR_SECRET_KEY>
```

---

## 🧩 Install & Run

```bash
npm install
npm run dev
```

---

## 🧪 API Endpoints (Test with Insomnia)

### 🔹 Public Routes

#### **Register**

```
POST /api/register
```

Body:

```json
{
  "username": "test1",
  "email": "test1@test.com",
  "password": "password123"
}
```

#### **Login**

```
POST /api/login
```

Body:

```json
{
  "email": "test1@test.com",
  "password": "password123"
}
```

Response:

```json
{
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "123",
    "username": "test1",
    "email": "test1@test.com"
  }
}
```

---

### 🔒 Protected Routes (Require Token)

**Header**

```
Authorization: Bearer <JWT_TOKEN>
```

#### **Create Note**

```
POST /api/notes
```

Body:

```json
{
  "title": "My Note",
  "content": "This is a note."
}
```

#### **Get Notes**

```
GET /api/notes
```

#### **Update Note**

```
PUT /api/notes/:id
```

Body:

```json
{
  "title": "Updated Title",
  "content": "Updated content."
}
```

#### **Delete Note**

```
DELETE /api/notes/:id
```

---

## 🧠 Notes Logic

* Notes are linked to users using `user` field in the Note schema.
* Protected routes only allow the authenticated user to manage their own notes.
* JWT token is verified in `utils/auth.js`.

---

## 📌 Final Notes

Your code structure matches the lab requirements perfectly.
You are using:

✔️ Controllers
✔️ Routes
✔️ Middleware
✔️ Models
✔️ MongoDB connection

---
