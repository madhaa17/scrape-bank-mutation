const prisma = require("../../config/database");
const { successResponse, errorResponse } = require("../../utils/response");

// Get all banks (including inactive)
exports.getAllBanks = async (req, res) => {
  try {
    const banks = await prisma.bank.findMany({
      orderBy: { createdAt: "desc" },
    });
    return successResponse(res, banks);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Get bank by ID
exports.getBankById = async (req, res) => {
  try {
    const { id } = req.params;
    const bank = await prisma.bank.findUnique({ where: { id } });

    if (!bank) {
      return errorResponse(res, "Bank not found", 404);
    }

    return successResponse(res, bank);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Create new bank
exports.createBank = async (req, res) => {
  try {
    const {
      code,
      name,
      logoUrl,
      loginUrl,
      baseUrl,
      selectors,
      supportsBalance,
      supportsTransactions,
      supportsMutation,
      isActive,
    } = req.body;

    // Check if code already exists
    const existingBank = await prisma.bank.findUnique({ where: { code } });
    if (existingBank) {
      return errorResponse(res, "Bank code already exists", 400);
    }

    const bank = await prisma.bank.create({
      data: {
        code,
        name,
        logoUrl,
        loginUrl,
        baseUrl,
        selectors: selectors || {},
        supportsBalance: supportsBalance ?? true,
        supportsTransactions: supportsTransactions ?? true,
        supportsMutation: supportsMutation ?? false,
        isActive: isActive ?? true,
      },
    });

    return successResponse(res, bank, "Bank created successfully", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Update bank
exports.updateBank = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      logoUrl,
      loginUrl,
      baseUrl,
      selectors,
      supportsBalance,
      supportsTransactions,
      supportsMutation,
      isActive,
    } = req.body;

    const bank = await prisma.bank.findUnique({ where: { id } });
    if (!bank) {
      return errorResponse(res, "Bank not found", 404);
    }

    const updatedBank = await prisma.bank.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(logoUrl !== undefined && { logoUrl }),
        ...(loginUrl && { loginUrl }),
        ...(baseUrl && { baseUrl }),
        ...(selectors && { selectors }),
        ...(supportsBalance !== undefined && { supportsBalance }),
        ...(supportsTransactions !== undefined && { supportsTransactions }),
        ...(supportsMutation !== undefined && { supportsMutation }),
        ...(isActive !== undefined && { isActive }),
      },
    });

    return successResponse(res, updatedBank, "Bank updated successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// Delete bank
exports.deleteBank = async (req, res) => {
  try {
    const { id } = req.params;

    const bank = await prisma.bank.findUnique({ where: { id } });
    if (!bank) {
      return errorResponse(res, "Bank not found", 404);
    }

    await prisma.bank.delete({ where: { id } });

    return successResponse(res, null, "Bank deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
