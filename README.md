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
3. Set up MongoDB (Render.com or external)

### Deployment Steps

1. **Fork/Clone this repository** to your GitHub account

2. **Create a new project on Render.com**:
   - Go to Render.com dashboard
   - Click "New" → "Blueprint"
   - Connect your repository
   - Render will automatically detect the `render.yaml` file

3. **Configure Environment Variables**:
   For each service, set the following environment variables:

   **Server Service**:
   - `NODE_ENV=production`
   - `MONGODB_URI=your-mongodb-connection-string`
   - `JWT_SECRET=your-secure-jwt-secret`
   - `EMAIL_USER=your-email@gmail.com`
   - `EMAIL_PASS=your-email-app-password`
   - `CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name`
   - `CLOUDINARY_API_KEY=your-cloudinary-api-key`
   - `CLOUDINARY_API_SECRET=your-cloudinary-api-secret`

   **Client Service**:
   - Environment variables are automatically linked via `render.yaml`

4. **Deploy**:
   - Click "Create Blueprint"
   - Render will build and deploy both services
   - The client will be available at `https://your-app-name.onrender.com`
   - The API will be available at `https://your-api-name.onrender.com`

### Manual Service Creation (Alternative)

If you prefer to create services manually:

1. **Create Web Service for Server**:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables as listed above

2. **Create Web Service for Client**:
   - Runtime: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run preview`
   - Publish Directory: `dist`
   - Add `VITE_API_URL` and `VITE_SOCKET_URL` pointing to your server service

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secure random string for JWT signing
- `EMAIL_USER`/`EMAIL_PASS`: Gmail credentials for password reset
- `CLOUDINARY_*`: Cloudinary credentials for image uploads
- `CLIENT_URL`: Your deployed client URL (for CORS)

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
