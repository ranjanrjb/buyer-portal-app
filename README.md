# Buyer Portal – Fullstack Assignment

## Overview

This is a fullstack buyer portal application built using **Node.js, Express, MongoDB, and EJS**.

The application allows users to:

- Register and log in
- View available properties
- Save and manage favourite properties

The focus of this project was to implement clean backend logic, proper data persistence, and an intuitive user experience.

---

## Features

### Authentication

- User registration with hashed passwords (bcrypt)
- Login using JWT authentication
- Protected routes using token verification

### Buyer Dashboard

- Displays user name and role
- Lists available properties
- Shows user-specific favourite properties

### Favourites Management

- Add properties to favourites
- Remove properties from favourites
- Persistent storage in MongoDB
- UI reflects backend state accurately

### Validation & Error Handling

- Basic server-side validation
- Error handling for invalid requests
- Token verification for secure actions

---

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Frontend:** EJS, CSS
- **Authentication:** JWT, bcrypt

---

## Database Design

User data is stored in MongoDB with the following structure:

```
{
  name: String,
  email: String,
  password: String,
  role: String,
  favourites: [String]
}
```

Favourites are stored as an array of property IDs inside the user document for efficient access.

---

## How It Works

1. User registers or logs in.
2. A JWT token is generated and used for authentication.
3. Dashboard displays properties and user favourites.
4. Users can:
   - Save a property
   - Remove a property from favourites

5. Changes are stored in MongoDB and reflected in the UI.

---

## Setup Instructions

1. Clone the repository:

```
git clone <your-repo-link>
cd buyer-portal
```

2. Install dependencies:

```
npm install
```

3. Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

4. Start the server:

```
npm run dev
```

5. Open in browser:

```
http://localhost:3000/login
```

---

## Notes

- Properties are static (mock data)
- Token is passed via URL (simplified for assignment)
- Focus was on backend logic and functionality

---

## Future Improvements

- Store JWT in cookies instead of URL
- Add client-side validation
- Use a frontend framework (React)
- Store properties in database
