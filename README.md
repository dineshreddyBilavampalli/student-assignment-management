# Student Assignment Management System

A full-stack web application built to help students manage their academic assignments in one place. The system allows students to add, view and delete assignments, track pending and submitted work, and monitor assignment statistics through an interactive dashboard.

The application is developed using **React.js, Node.js, Express.js and MongoDB**.

---

## Project Overview

Managing multiple academic assignments, deadlines and submissions can become difficult for students. This project provides a simple and centralized platform to organize assignment information and monitor submission status.

The application provides an interactive student dashboard where assignment details are retrieved from a MongoDB database through REST APIs.

## Key Features

### 1. Student Dashboard
- Displays the total number of assignments.
- Shows the number of pending assignments.
- Shows the number of submitted assignments.
- Displays recent assignments.

### 2. Assignment Management
- Add new assignments.
- View all available assignments.
- Store assignment title, subject, deadline and status.
- Delete assignments when they are no longer required.

### 3. My Submissions
- Displays assignments marked as Submitted.
- Shows the details of submitted assignments.

### 4. Student Profile
- Displays basic student profile information.
- Shows the total assignment count.

### 5. Database Integration
- Stores assignment information in MongoDB.
- Retrieves assignment records through backend APIs.
- Updates the dashboard when assignments are added or deleted.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the interactive frontend |
| HTML5 | Structuring the application |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and functionality |
| Node.js | Backend JavaScript runtime |
| Express.js | Creating REST APIs |
| MongoDB Atlas | Cloud database for storing assignments |
| Mongoose | MongoDB object data modelling |
| REST API | Communication between frontend and backend |
| Git | Version control |
| GitHub | Source code hosting |

---

## Project Architecture

The application follows a simple three-layer architecture.

```text
             STUDENT
                |
                v
       REACT.JS FRONTEND
        (User Interface)
                |
                | HTTP Requests
                | Fetch API
                v
       NODE.JS + EXPRESS.JS
          (Backend API)
                |
                | Mongoose
                v
          MONGODB ATLAS
           (Database)
```

### How the Application Works

1. The student interacts with the React.js frontend.
2. The frontend sends HTTP requests to the Express.js backend.
3. The backend processes requests using REST API endpoints.
4. Mongoose communicates with MongoDB Atlas.
5. Assignment information is stored or retrieved from the database.
6. The backend returns the response to the frontend.
7. React updates the dashboard to display the latest information.

---

## Project Folder Structure

```text
student-assignment-management/
│
├── backend/
│   │
│   ├── models/
│   │   └── Assignment.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── frontend/
│   │
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/dineshreddyBilavampalli/student-assignment-management.git
```

Navigate to the project directory:

```bash
cd student-assignment-management
```

### Step 2: Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your own MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or expose your MongoDB credentials publicly.

### Step 3: Start the Backend Server

Run:

```bash
npm run dev
```

The backend server should start at:

```text
http://localhost:5000
```

Expected terminal messages:

```text
MongoDB connected successfully!
Server running on port 5000
```

### Step 4: Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173/
```

Open this URL in your browser to access the application.

---

## REST API Endpoints

The backend exposes the following REST API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check whether the API is running |
| GET | `/api/assignments` | Retrieve all assignments |
| POST | `/api/assignments` | Create a new assignment |
| DELETE | `/api/assignments/:id` | Delete an assignment using its ID |

### 1. Get All Assignments

**Request:**

```http
GET /api/assignments
```

Retrieves all assignment records stored in MongoDB.

### 2. Add an Assignment

**Request:**

```http
POST /api/assignments
```

Example JSON request body:

```json
{
  "title": "React Basics",
  "subject": "Web Development",
  "deadline": "2026-12-25",
  "status": "Pending"
}
```

### 3. Delete an Assignment

**Request:**

```http
DELETE /api/assignments/:id
```

Deletes an assignment using its MongoDB document ID.

---

## Database Design

**Database:** `student_assignment_db`

**Collection:** `assignments`

Each assignment document contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique MongoDB document identifier |
| `title` | String | Assignment name |
| `subject` | String | Academic subject |
| `deadline` | String | Assignment deadline |
| `status` | String | Pending or Submitted |

The assignment status supports two values:

- `Pending`
- `Submitted`

New assignments are assigned the Pending status by default when no status is specified.

---

## Testing

The application can be tested using the following tools and methods:

- **Browser:** Verify dashboard navigation and assignment management.
- **Postman:** Test backend REST API endpoints.
- **MongoDB Atlas:** Verify assignment records stored in the database.
- **Git:** Track source code changes and maintain version history.

---

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing interactive user interfaces using React.js.
- Managing component state using React Hooks.
- Building backend services using Node.js and Express.js.
- Designing and testing REST API endpoints.
- Connecting a React frontend with a backend server.
- Integrating MongoDB Atlas using Mongoose.
- Performing basic CRUD operations.
- Using Git and GitHub for source code management.
- Working with environment variables and application configuration.

---

## Future Enhancements

The project can be extended with additional features such as:

- Student registration and login authentication.
- Editing existing assignment details.
- Assignment file uploads.
- Automated deadline reminders.
- Faculty and student role management.
- Assignment search and filtering.

---

## Author

**Dinesh Reddy**

GitHub: [@dineshreddyBilavampalli](https://github.com/dineshreddyBilavampalli)

---

## Repository

[Student Assignment Management System – GitHub](https://github.com/dineshreddyBilavampalli/student-assignment-management)

---
