# InternTrack – Internship Application Management System

InternTrack is a MERN stack web application designed to help students manage and track their internship applications in one place. It provides a centralized dashboard to organize applications, monitor their progress, and manage interview details.

## Live Demo

- **Frontend:** https://intern-track-olive.vercel.app/
- **Backend:** Hosted on Render.
- **Database:** MongoDB Atlas.

## Features

- Add new internship applications.
- View all saved applications.
- Edit application details and status.
- Delete internship records.
- Search applications by company name or job role.
- Filter applications by status.
- Dashboard statistics for total applications, Applied, Interview, Selected, and Rejected.
- Track application dates and interview dates.
- Add additional notes to applications.
- Store application data in MongoDB.
- Validate required form fields.
- Handle invalid requests and API errors.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – JavaScript runtime
- **Mongoose** – MongoDB object modelling
- **CSS** – Frontend styling
- **Vite** – Frontend development and build tool

## Project Architecture

The application follows the MERN stack architecture:

1. React frontend handles the user interface and user interactions.
2. Express.js and Node.js handle backend API requests.
3. MongoDB stores internship application records.
4. Mongoose manages database models and operations.
5. The frontend communicates with the backend using HTTP requests.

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
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/khushi23p/InternTrack.git
cd InternTrack
```

### 2. Set Up the Backend

Open a terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs locally at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal from the project root and run:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

For local development, the frontend uses the local backend API by default. For deployment, configure the `VITE_API_URL` environment variable with the backend API URL.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Fetch all applications |
| POST | `/api/internships` | Add an application |
| PUT | `/api/internships/:id` | Update an application |
| DELETE | `/api/internships/:id` | Delete an application |

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend communicates with the deployed backend through the configured API URL.

## Testing

### Backend API Testing

The backend CRUD API endpoints were tested using PowerShell HTTP requests.

- **POST:** Created an internship record.
- **GET:** Retrieved saved records.
- **PUT:** Updated an application's details and status.
- **DELETE:** Deleted an internship record.
- **POST Validation:** Verified that missing company names are rejected.
- **Invalid Status:** Verified that unsupported application statuses are rejected.
- **Invalid PUT ID:** Returned HTTP 400 with an "Invalid internship ID" message.
- **Invalid DELETE ID:** Returned HTTP 400 with an "Invalid internship ID" message.
- **Nonexistent DELETE ID:** Returned HTTP 404 with an "Internship not found" message.

All the above tests passed.

### Frontend Testing

The following workflows were tested through the dashboard:

- Added an internship application.
- Edited an existing application and changed its status.
- Searched by company name and job role.
- Filtered applications by status.
- Deleted an application.
- Refreshed the browser and verified that saved data remained available.
- Checked required-field validation by attempting to submit an incomplete form.

- Tested the deployed application through the Vercel live demo.
- Verified adding, editing and deleting internship applications.
- Verified search and status filtering.
- Confirmed that application data persisted after refreshing the website.
- Verified communication between the deployed frontend, backend and MongoDB database. 

## AI-Assisted Development Experience

AI tools were used as development assistance during project development for understanding concepts, generating implementation guidance, and troubleshooting.

The suggested code and changes were reviewed and tested during development to understand their functionality.

## Code0 Usage

One repository-analysis activity was performed:

- **Task:** Analyse the InternTrack GitHub repository structure.
- **Code0 assistance:** Helped identify the existing backend structure, API endpoints, and frontend features that were still needed.
- **Independent verification:** Checked the local project files and confirmed that the frontend initially contained the Vite starter application.
- **Outcome:** Identified the remaining frontend implementation work.

Additional Code0 activities will be documented after they are genuinely completed and independently verified.

## Known Limitations

- Authentication and user accounts are not currently implemented.
- The application does not yet support multiple users.
- Further edge-case testing and improvements may be added.

## Future Improvements

- User authentication and individual application dashboards.
- Additional dashboard insights and application statistics.
- Improved security and access control.

## Author

**Khushi Prajapati**

GitHub: https://github.com/khushi23p
