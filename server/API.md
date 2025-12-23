# Bank Scraping API – HTTP Documentation

Base URL default: `http://localhost:${PORT}/api`

Semua response menggunakan format:

```json
{
  "success": true,
  "message": "Optional message",
  "data": { "..." }
}
```

atau untuk error:

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Authentication

### POST `/auth/register`

Register user baru (role default `CLIENT`).

**Body**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response 201**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2025-01-01T00:00:00.000Z"
  },
  "message": "User registered successfully"
}
```

---

### POST `/auth/login`

Login dan mendapatkan JWT + refresh token.

**Body**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response 200**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "CLIENT"
    },
    "token": "jwt-access-token",
    "refreshToken": "jwt-refresh-token"
  },
  "message": "Login successful"
}
```

Header yang dipakai untuk endpoint protected:

```http
Authorization: Bearer <token>
```

---

### POST `/auth/refresh-token`

Refresh access token menggunakan refresh token.

**Body**

```json
{
  "refreshToken": "jwt-refresh-token"
}
```

---

### POST `/auth/logout` (Protected)

Logout dari session saat ini (menghapus record `Session`).

---

### GET `/auth/profile` (Protected)

Mendapatkan profil user yang sedang login.

**Response 200**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

---

## Client API (`/client`)

Semua endpoint di bawah ini **wajib** menggunakan header:

```http
Authorization: Bearer <token>
```

### 1. Banks (Client)

#### GET `/client/banks`

Mengambil daftar bank aktif.

**Response 200**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "code": "BCA",
      "name": "Bank Central Asia",
      "logoUrl": "https://...",
      "supportsBalance": true,
      "supportsTransactions": true,
      "supportsMutation": true
    }
  ]
}
```

#### GET `/client/banks/:id`

Mengambil detail 1 bank berdasarkan `id`.

---

### 2. Scraping Flow (Client)

#### POST `/client/scraping/sessions`

Membuat scraping session baru dan memilih bank.

**Body**

```json
{
  "bankId": "uuid-bank"
}
```

**Response 201**

```json
{
  "success": true,
  "data": {
    "id": "session-uuid",
    "userId": "user-uuid",
    "bankId": "bank-uuid",
    "status": "BANK_SELECTED",
    "currentStep": "choose_bank",
    "bank": { "...": "bank data" }
  },
  "message": "Session created"
}
```

---

#### GET `/client/scraping/sessions/:sessionId`

Mengambil detail lengkap scraping session (bank, steps, transaksi, saldo).

---

#### POST `/client/scraping/sessions/:sessionId/launch`

Meluncurkan browser Puppeteer untuk session tertentu.

**Response 200**

```json
{
  "success": true,
  "data": {
    "session": {
      "id": "session-uuid",
      "status": "LAUNCHED",
      "browserSessionId": "browser-...",
      "currentStep": "launch_browser"
    }
  },
  "message": "Browser launched"
}
```

---

#### POST `/client/scraping/sessions/:sessionId/login`

Mengirimkan kredensial login ke bank untuk session ini.

**Body**

```json
{
  "username": "123456789",
  "password": "my-secret-password",
  "pin": "123456" // optional, tergantung bank
}
```

**Response 200**

```json
{
  "success": true,
  "data": {
    "session": {
      "id": "session-uuid",
      "status": "LOGGED_IN",
      "currentStep": "login_bank"
    }
  },
  "message": "Login successful"
}
```

---

#### POST `/client/scraping/sessions/:sessionId/scrape`

Memulai proses scraping mutasi/transaksi.

**Body (opsional filter tanggal)**:

```json
{
  "dateFrom": "2025-01-01",
  "dateTo": "2025-01-31"
}
```

**Response 200**

```json
{
  "success": true,
  "data": {
    "session": {
      "id": "session-uuid",
      "status": "SCRAPING",
      "currentStep": "scrape_data",
      "scrapedData": {
        "dateFrom": "2025-01-01",
        "dateTo": "2025-01-31",
        "rows": [
          ["01/01/2025", "DESC", "-100000", "900000"],
          ["02/01/2025", "DESC 2", "50000", "950000"]
        ]
      }
    },
    "rowCount": 2
  },
  "message": "Scraping completed"
}
```

---

#### POST `/client/scraping/sessions/:sessionId/mutation`

Membuat instruksi mutation (transfer/pembayaran/topup) yang nantinya dieksekusi oleh automation.

**Body**

```json
{
  "type": "TRANSFER", // TRANSFER | PAYMENT | TOPUP | OTHER
  "toAccount": "1234567890",
  "amount": 100000,
  "description": "Test transfer"
}
```

**Response 201**

```json
{
  "success": true,
  "data": {
    "id": "mutation-uuid",
    "scrapingSessionId": "session-uuid",
    "type": "TRANSFER",
    "status": "PENDING",
    "amount": "100000.00"
  },
  "message": "Mutation created"
}
```

---

### 3. Reports (Client)

#### POST `/client/reports/sessions/:sessionId/generate`

Generate report (PDF/EXCEL/CSV/JSON) dari session tertentu.

**Body**

```json
{
  "format": "PDF" // optional, default PDF
}
```

#### GET `/client/reports/sessions/:sessionId`

Mengambil metadata report untuk session.

#### GET `/client/reports/sessions/:sessionId/download`

Download file report (misal PDF).

---

## Admin API (`/admin`)

Semua endpoint admin:

- Wajib header `Authorization: Bearer <token>`
- User harus memiliki `role = "ADMIN"`

### 1. Bank Management

#### GET `/admin/banks`

Mengambil semua bank (termasuk yang non-aktif).

#### GET `/admin/banks/:id`

Detail bank.

#### POST `/admin/banks`

Membuat bank baru.

**Body**

```json
{
  "code": "BCA",
  "name": "Bank Central Asia",
  "logoUrl": "https://...",
  "loginUrl": "https://ibank.klikbca.com",
  "baseUrl": "https://ibank.klikbca.com",
  "selectors": {
    "username": "input[name='user_id']",
    "password": "input[name='pswd']",
    "loginButton": "input[type='submit']",
    "balance": ".balance-amount",
    "transactionTable": "#transaction-table"
  },
  "supportsBalance": true,
  "supportsTransactions": true,
  "supportsMutation": true,
  "isActive": true
}
```

#### PUT `/admin/banks/:id`

Update konfigurasi bank (semua field di atas opsional).

#### DELETE `/admin/banks/:id`

Menghapus bank.

---

### 2. User Management

#### GET `/admin/users`

List user dengan pagination & filter.

**Query params (opsional):**

- `page` (default `1`)
- `limit` (default `10`)
- `search` (cari di email/name)
- `role` (`ADMIN` / `CLIENT`)
- `isActive` (`true` / `false`)

#### GET `/admin/users/:id`

Detail user (termasuk count sessions & scrapingSessions).

#### POST `/admin/users`

Membuat user baru (admin atau client).

**Body**

```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "name": "New User",
  "role": "CLIENT", // optional, default CLIENT
  "isActive": true
}
```

#### PUT `/admin/users/:id`

Update user (name, role, isActive, password).
- Admin **tidak bisa** mengubah role dirinya sendiri.

#### DELETE `/admin/users/:id`

Menghapus user.
- Admin **tidak bisa** menghapus dirinya sendiri.

#### PATCH `/admin/users/:id/toggle-status`

Toggle `isActive` user (aktif/non‑aktif).

---

## Catatan Keamanan

- Simpan access token di sisi client secara aman (contoh: `httpOnly cookie` jika pakai web).
- Kredensial bank (username/password/pin) **tidak pernah** disimpan dalam bentuk plain text:
  - Disimpan terenkripsi di kolom `encryptedUsername`, `encryptedPassword`, `encryptedPin`.
- Jangan gunakan environment/DB yang sama antara development dan production.


