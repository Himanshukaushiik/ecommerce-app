# E-Commerce App

A full-stack e-commerce application built with Node.js, React, and MongoDB.

## Project Structure

```
ecommerce-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── services/
    │   ├── hooks/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── vite.config.js
    ├── package.json
    └── tailwind.config.js
```

## Getting Started

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- User authentication (Register/Login)
- Product catalog
- Shopping cart
- Order management
- Admin dashboard
- Responsive design with Tailwind CSS

## Technologies

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Vite, React Router, Axios, Tailwind CSS
- **Authentication**: JWT

## License

ISC
