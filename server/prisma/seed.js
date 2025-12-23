const { PrismaClient } = require("../prisma/generated/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("🌱 Seeding database...");

  // Create Users
  const hashedPassword = await bcrypt.hash("password123", 10);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      password: hashedPassword,
      name: "Admin User",
      role: "ADMIN",
      isActive: true,
    },
  });

  const clientUser = await prisma.user.upsert({
    where: { email: "client@example.com" },
    update: {},
    create: {
      email: "client@example.com",
      password: hashedPassword,
      name: "Client User",
      role: "CLIENT",
      isActive: true,
    },
  });

  console.log(`✅ Created admin user: ${adminUser.email}`);
  console.log(`✅ Created client user: ${clientUser.email}`);

  // Create Banks
  const banks = await Promise.all([
    prisma.bank.upsert({
      where: { code: "BCA" },
      update: {
        selectors: {
          username: 'input[name="txt_user_id"]',
          password: 'input[name="txt_pswd"]',
          loginButton: "input#btnSubmit",
          balance: ".balance-amount",
          transactionTable: "#transaction-table",
        },
      },
      create: {
        code: "BCA",
        name: "Bank Central Asia",
        logoUrl: "https://example.com/bca-logo.png",
        loginUrl: "https://ibank.klikbca.com",
        baseUrl: "https://ibank.klikbca.com",
        selectors: {
          username: 'input[name="txt_user_id"]',
          password: 'input[name="txt_pswd"]',
          loginButton: "input#btnSubmit",
          balance: ".balance-amount",
          transactionTable: "#transaction-table",
        },
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: true,
        isActive: true,
      },
    }),
    prisma.bank.upsert({
      where: { code: "MANDIRI" },
      update: {},
      create: {
        code: "MANDIRI",
        name: "Bank Mandiri",
        logoUrl: "https://example.com/mandiri-logo.png",
        loginUrl: "https://ibank.bankmandiri.co.id",
        baseUrl: "https://ibank.bankmandiri.co.id",
        selectors: {
          username: "#username",
          password: "#password",
          loginButton: "#login-button",
          balance: ".saldo",
          transactionTable: ".mutasi-table",
        },
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: true,
        isActive: false,
      },
    }),
    prisma.bank.upsert({
      where: { code: "BNI" },
      update: {},
      create: {
        code: "BNI",
        name: "Bank Negara Indonesia",
        logoUrl: "https://example.com/bni-logo.png",
        loginUrl: "https://ibank.bni.co.id",
        baseUrl: "https://ibank.bni.co.id",
        selectors: {
          username: "#user_id",
          password: "#password",
          loginButton: "#btnLogin",
          balance: "#balance",
          transactionTable: "#trx-table",
        },
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: false,
        isActive: false,
      },
    }),
    prisma.bank.upsert({
      where: { code: "BRI" },
      update: {},
      create: {
        code: "BRI",
        name: "Bank Rakyat Indonesia",
        logoUrl: "https://example.com/bri-logo.png",
        loginUrl: "https://ib.bri.co.id",
        baseUrl: "https://ib.bri.co.id",
        selectors: {
          username: 'input[name="j_username"]',
          password: 'input[name="j_password"]',
          loginButton: 'button[type="submit"]',
          balance: ".balance-info",
          transactionTable: ".transaction-list",
        },
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: true,
        isActive: false,
      },
    }),
    prisma.bank.upsert({
      where: { code: "CIMB" },
      update: {},
      create: {
        code: "CIMB",
        name: "CIMB Niaga",
        logoUrl: "https://example.com/cimb-logo.png",
        loginUrl: "https://www.cimbclicks.co.id",
        baseUrl: "https://www.cimbclicks.co.id",
        selectors: {
          username: "#username",
          password: "#password",
          loginButton: "#login-btn",
          balance: ".account-balance",
          transactionTable: ".history-table",
        },
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: false,
        isActive: false,
      },
    }),
  ]);

  console.log(`✅ Created ${banks.length} banks`);
  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
