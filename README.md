# InternTrack – Internship Application Management System

InternTrack is a MERN stack web application designed to help students manage and track their internship applications in one place.

## Features

- Add new internship applications.
- View all saved applications.
- Update application details and status.
- Delete internship records.
- Track application status: Applied, Interview, Selected, and Rejected.
- Store interview dates and additional notes.
- Store application data in MongoDB.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – JavaScript runtime
- **CSS** – Frontend styling

## Project Architecture

The application follows the MERN stack architecture:

1. React frontend handles the user interface.
2. Express.js and Node.js handle backend APIs.
3. MongoDB stores internship application records.
4. Mongoose manages database models and operations.

## Project Structure

```text
InternTrack/
├── backend/
│   ├── models/
│   │   └── Internship.js
│   ├── routes/
│   │   └── internshipRoutes.js
│   ├── .gitignore
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/khushi23p/InternTrack.git
cd InternTrack
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Fetch all applications |
| POST | `/api/internships` | Add an application |
| PUT | `/api/internships/:id` | Update an application |
| DELETE | `/api/internships/:id` | Delete an application |

## Testing

The backend CRUD API endpoints were tested using PowerShell HTTP requests.

- POST – Created an internship record.
- GET – Retrieved saved records.
- PUT – Updated an application's status and notes.
- DELETE – Deleted an internship record.

## AI-Assisted Development Experience

AI development tools were used as coding assistance during project development. Suggestions were reviewed and tested to understand the implementation and verify the results.

## Code0 Usage

This section will document 3–5 actual Code0 activities, including the task performed, how Code0 assisted, independent verification, and the outcome.

## Known Limitations

- Authentication and user accounts are not currently implemented.
- The application is under development.
- Further frontend functionality and testing are in progress.

## Author

**Khushi Prajapati**

GitHub: [khushi23p](https://github.com/khushi23p)
