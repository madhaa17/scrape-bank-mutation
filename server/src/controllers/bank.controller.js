const prisma = require("../config/database");
const { successResponse, errorResponse } = require("../utils/response");

exports.getAllBanks = async (req, res) => {
  try {
    const banks = await prisma.bank.findMany({
      where: { isActive: true },
      select: {
        id: true,
        code: true,
        name: true,
        logoUrl: true,
        supportsBalance: true,
        supportsTransactions: true,
        supportsMutation: true,
      },
    });
    return successResponse(res, banks);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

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
