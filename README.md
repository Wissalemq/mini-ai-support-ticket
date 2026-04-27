# Mini AI Support Ticket System

## 📌 Overview

A full-stack web application that allows users to:

* Create support tickets
* View all tickets
* Mark tickets as resolved

Built with:

* **Backend:** FastAPI
* **Frontend:** Next.js + Tailwind CSS
* **Database:** MongoDB
* **Bonus:** Docker setup

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Wissalemq/mini-ai-support-ticket.git
cd mini-ai-support-ticket
```

---

### 2. Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

---

### 3. Frontend Setup (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

### 4. Database (MongoDB)

Make sure MongoDB is running locally OR use MongoDB Atlas.

---

### 5. Docker (Optional Bonus)

```bash
docker compose up --build
```

---

## 🔌 API Endpoints

### Create Ticket

```
POST /tickets
```

### Get All Tickets

```
GET /tickets
```

### Resolve Ticket

```
PATCH /tickets/{id}/resolve
```

---

## 📸 Screenshots

### Create Ticket

(Add screenshot here)

### Tickets List

(Add screenshot here)

### Resolved Ticket

(Add screenshot here)

---

## 🚀 Features

* Ticket creation with priority levels (low, medium, high)
* View all tickets in a clean UI
* Mark tickets as resolved
* Full-stack integration (FastAPI + Next.js)
* MongoDB database storage
* Docker setup (bonus)

---

## 👩‍💻 Author

**Wissale Maqsoud**
