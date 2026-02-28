# CipherSQLStudio

CipherSQLStudio is a browser-based SQL practice platform where users can solve SQL assignments and test their queries safely.

The goal of this project is to help users practice SQL by writing and executing queries in real time, with guided hints.

---

## What This Project Does

- Shows SQL assignments (Easy / Medium / Hard)
- Allows users to write SQL queries in a code editor
- Executes queries on a PostgreSQL database
- Displays results instantly
- Provides hints (not full solutions)
- Stores user attempts in MongoDB
- Supports Light and Dark mode

---

## Tech Stack

### Frontend
- React
- SCSS
- Monaco Editor

### Backend
- Node.js
- Express.js
- PostgreSQL
- MongoDB

---

## Project Structure

```
CipherSQLProject
│
├── Backend
│   ├── src
│   ├── .env.example
│   └── database
│
├── frontend
│   ├── src
│   └── public
│
└── README.md
```

---

##  How to Run the Project

### 1 Clone the repository

```
git clone https://github.com/AkshayTayade21/CipherSQLStudio.git
cd CipherSQLStudio
```

---

### 2️ Backend Setup

```
cd Backend
npm install
```

Create a `.env` file using `.env.example`.

Then start the backend:

```
node index.js
```

Backend runs on:
```
http://localhost:4000
```

---

### 3️ Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend runs on:
```
http://localhost:3000
```

---

##  Environment Variables

The backend requires these variables:

```
PORT
PG_USER
PG_PASSWORD
PG_DATABASE
PG_HOST
PG_PORT
MONGO_URI
GROQ_API_KEY
```

---

##  How Query Execution Works

1. User writes a SQL query.
2. Clicks "Execute Query".
3. Backend validates that only SELECT queries are allowed.
4. Query runs on PostgreSQL.
5. Result is returned to frontend.
6. Attempt is saved in MongoDB.
7. Results are displayed on the screen.

---

##  Notes

- Only SELECT queries are allowed for security reasons.
- This project focuses on learning and practicing SQL.
- Assignments are pre-configured in the database.