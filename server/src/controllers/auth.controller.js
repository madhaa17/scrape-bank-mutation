const bcrypt = require("bcryptjs");
const prisma = require("../config/database");
const { generateToken, generateRefreshToken } = require("../utils/jwt");
const { successResponse, errorResponse } = require("../utils/response");

exports.register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse(res, "Email already registered", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    return successResponse(res, user, "User registered successfully", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    // Check if user is active
    if (!user.isActive) {
      return errorResponse(res, "Account is deactivated", 403);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    const token = generateToken({ userId: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ userId: user.id });

    const session = await prisma.session.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"],
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return successResponse(
      res,
      {
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
        token,
        refreshToken,
      },
      "Login successful"
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    // Implement refresh token logic
    return successResponse(res, {}, "Token refreshed");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.logout = async (req, res) => {
  try {
    await prisma.session.delete({ where: { id: req.session.id } });
    return successResponse(res, null, "Logout successful");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return successResponse(res, user);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
