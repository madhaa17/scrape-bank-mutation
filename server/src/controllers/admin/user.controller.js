const bcrypt = require("bcryptjs");
const prisma = require("../../config/database");
const { successResponse, errorResponse } = require("../../utils/response");

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, role, isActive } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const where = {};

    if (search) {
      where.OR = [
        { email: { contains: search, mode: "insensitive" } },
        { name: { contains: search, mode: "insensitive" } },
      ];
    }

    if (role) {
      where.role = role;
    }

    if (isActive !== undefined) {
      where.isActive = isActive === "true";
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: parseInt(limit),
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: {
              sessions: true,
              scrapingSessions: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.user.count({ where }),
    ]);

    return successResponse(res, {
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            sessions: true,
            scrapingSessions: true,
          },
        },
      },
    });

    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    return successResponse(res, user);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { email, password, name, role, isActive } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse(res, "Email already registered", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: role || "CLIENT",
        isActive: isActive !== undefined ? isActive : true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return successResponse(res, user, "User created successfully", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, isActive, password } = req.body;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Prevent admin from changing their own role
    if (id === req.user.id && role && role !== user.role) {
      return errorResponse(
        res,
        "You cannot change your own role",
        400
      );
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (role) updateData.role = role;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    return successResponse(res, updatedUser, "User updated successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Prevent admin from deleting themselves
    if (id === req.user.id) {
      return errorResponse(res, "You cannot delete your own account", 400);
    }

    await prisma.user.delete({ where: { id } });

    return successResponse(res, null, "User deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Activate/Deactivate user
exports.toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Prevent admin from deactivating themselves
    if (id === req.user.id && !user.isActive) {
      return errorResponse(
        res,
        "You cannot deactivate your own account",
        400
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isActive: !user.isActive },
      select: {
        id: true,
        email: true,
        isActive: true,
      },
    });

    return successResponse(
      res,
      updatedUser,
      `User ${updatedUser.isActive ? "activated" : "deactivated"} successfully`
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

