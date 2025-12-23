# Auto Mutation - Bank Transaction Scraping System

A modern web application for automated bank transaction scraping with real-time browser streaming and activity logging. Built with React, Express.js, Puppeteer, and PostgreSQL.

## 🚀 Features

- **Multi-Bank Support**: Support for multiple banks (currently BCA)
- **Real-time Browser Streaming**: Watch scraping process in real-time via browser screenshots
- **Activity Logging**: Comprehensive activity logs with different log types (info, success, error)
- **Data Export**: Download scraped data in multiple formats (Excel, CSV, JSON)
- **Modern Dark Mode UI**: Beautiful, production-ready dark mode interface
- **Secure Authentication**: JWT-based authentication with encrypted credentials
- **Date Range Validation**: Automatic validation for transaction date ranges (max 31 days)
- **Session Management**: Track and manage scraping sessions

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/auto-mutation.git
cd auto-mutation
```

### 2. Install dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd ../server
npm install
```

### 3. Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE auto_mutation;
```

2. Configure environment variables in `server/.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/auto_mutation"
JWT_SECRET="your-secret-key-here"
PORT=3000
FRONTEND_URL="http://localhost:5173"
```

3. Run Prisma migrations:
```bash
cd server
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 4. Run the application

#### Start the backend server:
```bash
cd server
npm run dev
```

#### Start the frontend (in a new terminal):
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 📁 Project Structure

```
auto-mutation/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── App.css          # Application styles
│   │   ├── services/        # API service files
│   │   └── utils/           # Utility functions
│   └── package.json
│
├── server/                   # Express.js backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── services/        # Business logic (scraping, browser)
│   │   ├── routes/          # API routes
│   │   ├── middlewares/     # Express middlewares
│   │   └── utils/           # Utility functions
│   ├── prisma/              # Prisma schema and migrations
│   └── package.json
│
└── README.md
```

## 🔧 Configuration

### Backend Configuration

Create a `server/.env` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/auto_mutation"

# JWT
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV=development

# Frontend
FRONTEND_URL="http://localhost:5173"

# Encryption
ENCRYPTION_KEY="your-encryption-key-here"
```

### Frontend Configuration

The frontend automatically connects to the backend API. Make sure the backend URL is correctly configured in `frontend/src/utils/axios.js`.

## 📖 Usage

1. **Login**: Use your credentials to log in to the application
2. **Select Bank**: Choose a bank from the sidebar
3. **Enter Credentials**: Input your bank username and PIN
4. **Set Date Range**: Select the date range (max 31 days)
5. **Start Scraping**: Click "Start Scraping" to begin the process
6. **Monitor Progress**: Watch the real-time browser stream and activity logs
7. **Download Data**: Once complete, download the scraped data in your preferred format

## 🎨 Features in Detail

### Real-time Browser Streaming
- Live browser screenshots during scraping
- Fullscreen mode for better viewing
- Automatic updates as the scraping progresses

### Activity Logging
- Color-coded log entries (info, success, error)
- Timestamp for each log entry
- Auto-scrolling to latest logs
- Real-time updates via Socket.IO

### Data Export
- **Excel**: Full-featured Excel files with formatting
- **CSV**: Comma-separated values for easy import
- **JSON**: Structured JSON format for programmatic use

## 🔒 Security

- JWT-based authentication
- Encrypted credential storage
- Secure session management
- Input validation and sanitization
- Rate limiting on API endpoints

## 🧪 Development

### Running in Development Mode

Backend:
```bash
cd server
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

### Database Migrations

```bash
cd server
npm run prisma:migrate
```

### Prisma Studio (Database GUI)

```bash
cd server
npm run prisma:studio
```

## 📦 Build for Production

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

### Backend
```bash
cd server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Puppeteer for browser automation
- Prisma for database management
- React for the frontend framework
- Express.js for the backend framework

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

