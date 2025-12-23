// ==================== README.MD ====================
/\*

# Bank Scraping API

API untuk scraping data bank dengan authentication, browser automation, dan report generation.

## 🚀 Features

- ✅ User Authentication (JWT)
- ✅ Multi-bank Support (BCA, Mandiri, BNI, BRI, CIMB)
- ✅ Browser Automation dengan Puppeteer
- ✅ Transaction Scraping
- ✅ Balance Checking
- ✅ Bank Mutation (Transfer, Payment)
- ✅ Report Generation (PDF, Excel, CSV)
- ✅ Session Management
- ✅ Activity Logging
- ✅ Webhook Notifications

## 📋 Prerequisites

- Node.js v18+
- PostgreSQL 14+
- npm atau yarn

## 🔧 Installation

### 1. Clone & Install Dependencies

```bash
git clone <repository-url>
cd bank-scraping-api
npm install
```

### 2. Setup Database

```bash
# Create PostgreSQL database
createdb bank_scraping

# Or using psql
psql -U postgres
CREATE DATABASE bank_scraping;
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env dengan konfigurasi Anda
```

**Required Environment Variables:**

```env
DATABASE_URL="postgresql://user:password@localhost:5432/bank_scraping?schema=public"
PORT=3000
NODE_ENV=development

JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your-refresh-token-secret

ENCRYPTION_KEY=your-32-char-encryption-key-12345

CORS_ORIGIN=http://localhost:3000
```

### 4. Run Migrations & Seed

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed initial data (banks)
npm run prisma:seed
```

### 5. Start Server

```bash
# Development
npm run dev

# Production
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### Authentication

```
POST   /api/auth/register      - Register user
POST   /api/auth/login         - Login
POST   /api/auth/refresh       - Refresh token
POST   /api/auth/logout        - Logout
GET    /api/auth/me            - Get profile
```

### Banks

```
GET    /api/banks              - Get all banks
GET    /api/banks/:id          - Get bank by ID
```

### Scraping Flow

```
POST   /api/scraping/session                  - Create session & choose bank
GET    /api/scraping/session/:sessionId       - Get session details
POST   /api/scraping/launch/:sessionId        - Launch browser
POST   /api/scraping/login/:sessionId         - Login to bank
POST   /api/scraping/scrape/:sessionId        - Scrape data
POST   /api/scraping/mutation/:sessionId      - Perform mutation
```

### Reports

```
POST   /api/reports/generate/:sessionId       - Generate report
GET    /api/reports/:sessionId                - Get report info
GET    /api/reports/download/:sessionId       - Download report
```

## 🔄 Complete Flow Example

### 1. Register & Login

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 2. Choose Bank & Create Session

```bash
curl -X POST http://localhost:3000/api/scraping/session \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bankId": "BANK_UUID_FROM_GET_BANKS"
  }'
```

### 3. Launch Browser

```bash
curl -X POST http://localhost:3000/api/scraping/launch/SESSION_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Login to Bank

```bash
curl -X POST http://localhost:3000/api/scraping/login/SESSION_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "your_bank_username",
    "password": "your_bank_password",
    "pin": "123456"
  }'
```

### 5. Scrape Data

```bash
curl -X POST http://localhost:3000/api/scraping/scrape/SESSION_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateFrom": "2024-01-01",
    "dateTo": "2024-12-31"
  }'
```

### 6. Perform Mutation (Optional)

```bash
curl -X POST http://localhost:3000/api/scraping/mutation/SESSION_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "TRANSFER",
    "toAccount": "1234567890",
    "amount": "100000",
    "description": "Test transfer"
  }'
```

### 7. Generate Report

```bash
curl -X POST http://localhost:3000/api/reports/generate/SESSION_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "format": "PDF"
  }'
```

## 🗄️ Database Schema

Lihat `prisma/schema.prisma` untuk detail lengkap. Main tables:

- `users` - User accounts
- `sessions` - Auth sessions
- `banks` - Bank configurations
- `scraping_sessions` - Scraping flow state
- `session_steps` - Step-by-step tracking
- `scraped_transactions` - Transaction data
- `scraped_balances` - Balance snapshots
- `bank_mutations` - Transfer/payment records
- `reports` - Generated reports

## 🔐 Security

- Passwords di-hash dengan bcrypt
- Bank credentials dienkripsi dengan AES-256
- JWT untuk authentication
- Session expiration (30 menit)
- Rate limiting
- CORS protection
- Helmet.js untuk security headers

## 🛠️ Development

```bash
# Run in development mode with auto-reload
npm run dev

# View database with Prisma Studio
npm run prisma:studio

# Run migrations
npm run prisma:migrate
```

## 📝 Notes

- Session otomatis expire setelah 30 menit
- Browser automation menggunakan Puppeteer
- Credentials bank tidak disimpan permanent, hanya selama session
- Report disimpan sementara dan dapat di-download

## 🐛 Troubleshooting

### Database connection error

```bash
# Check PostgreSQL is running
pg_isready

# Check connection string in .env
DATABASE_URL="postgresql://user:password@localhost:5432/bank_scraping"
```

### Puppeteer installation error

```bash
# Install dependencies
sudo apt-get install -y chromium-browser

# Or set path manually
PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
```

## 📄 License

MIT

## 👤 Author

Your Name
\*/
