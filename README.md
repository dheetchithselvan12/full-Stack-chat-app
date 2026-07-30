# Chat App

A real-time chat application built with React, Node.js, Express, and Socket.io.

## Features

- Real-time messaging
- User authentication
- Online status indicators
- Profile pictures with Cloudinary
- Responsive design
- Password reset functionality

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB
- **Authentication**: JWT
- **File Upload**: Cloudinary

## Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file based on `.env.example`
4. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment on Render.com

### Prerequisites

1. Create a Render.com account
2. Connect your GitHub/GitLab repository
3. Set up MongoDB Atlas or another hosted MongoDB database
4. Create Cloudinary credentials for profile image uploads

### Deployment Steps

1. **Fork/Clone this repository** to your GitHub account

2. **Create a new project on Render.com**:
   - Go to Render.com dashboard
   - Click "New" → "Blueprint"
   - Connect your repository
   - Render will automatically detect the `render.yaml` file

3. **Configure Environment Variables**:
   Set the following variables on the `chat-app` web service:

   - `NODE_ENV=production`
   - `MONGODB_URI=your-mongodb-connection-string`
   - `JWT_SECRET=your-secure-jwt-secret`
   - `EMAIL_USER=your-email@gmail.com`
   - `EMAIL_PASS=your-email-app-password`
   - `CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name`
   - `CLOUDINARY_API_KEY=your-cloudinary-api-key`
   - `CLOUDINARY_API_SECRET=your-cloudinary-api-secret`
   - Optional: `CLIENT_URL=https://your-render-app.onrender.com` for password reset links

4. **Deploy**:
   - Click "Create Blueprint"
   - Render will install server and client dependencies, build the Vite client, and start the Express server
   - The app, API, and Socket.IO server will all be available on the same Render URL

### Manual Service Creation (Alternative)

If you prefer to create services manually:

1. **Create one Web Service from the repository root**:
   - Runtime: Node
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Add environment variables as listed above

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secure random string for JWT signing
- `EMAIL_USER`/`EMAIL_PASS`: Gmail credentials for password reset
- `CLOUDINARY_*`: Cloudinary credentials for image uploads
- `CLIENT_URL`: Optional deployed app URL for CORS and password reset links

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/users` - Get all users
- `GET /api/messages/:userId` - Get messages with specific user
- `POST /api/profile` - Update user profile

## Socket Events

- `join` - User joins chat
- `sendMessage` - Send message to user
- `receiveMessage` - Receive message from user
- `typing`/`stopTyping` - Typing indicators

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC
