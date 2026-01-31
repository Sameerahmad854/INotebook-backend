# iNotebook Backend

## Description

iNotebook is a note-taking application backend built with Node.js, Express, MongoDB, and JWT authentication.

## Requirements

- Node.js >= 18
- MongoDB

## Installation

1. Clone the repository:
   git clone https://github.com/Sameerahmad854/INotebook-backend.git
   cd backend
   Install dependencies:

1. npm install
   Start the server:
1. Start the server
   npm run dev
   npm start

## Auth Routes

POST /api/auth/createuser - Create new user
Body: { "name": "Sameer", "email": "sameer@example.com", "password": "123456" }

POST /api/auth/login - Login user
Body: { "email": "sameer@example.com", "password": "123456" }

POST /api/auth/getuser - Get logged-in user info
Header: auth-token: <jwt-token>

## Notes Routes

GET /api/notes/fetchallnote - Get all notes for user
Header: auth-token: <jwt-token>

POST /api/notes/addnote - Add a note
Header: auth-token: <jwt-token>
Body: { "title": "Note title", "description": "Note description", "tag": "tag" }

PUT /api/notes/updatenote/:id - Update note
Header: auth-token: <jwt-token>
Body: { "title": "...", "description": "...", "tag": "..." }

DELETE /api/notes/deletenote/:id - Delete note
Header: auth-token: <jwt-token>
