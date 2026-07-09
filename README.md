# Chat App

A full-stack MERN real-time chat application with user authentication, private chats, messaging, profile management, image upload support, and Socket.IO powered live updates.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Node.js
- Express
- MongoDB with Mongoose
- Socket.IO
- JWT authentication
- Cloudinary

## Features

- User registration and login
- Protected chat routes
- Real-time messaging with Socket.IO
- Private chat support
- User profile page
- Image upload support through Cloudinary
- REST API for auth, users, chats, and messages

## Project Structure

```text
mern-chat-app/
  client/   React frontend
  server/   Express backend
```

## Getting Started

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the `server` folder and add the required values for your database, JWT secret, and Cloudinary account.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Author

Abhinav
