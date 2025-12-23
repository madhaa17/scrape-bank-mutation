const prisma = require("../config/database");
const { successResponse, errorResponse } = require("../utils/response");

exports.generateReport = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { format = "PDF" } = req.body;

    await prisma.scrapingSession.update({
      where: { id: sessionId },
      data: { status: "GENERATING_REPORT" },
    });

    // Generate report logic here
    const report = await prisma.report.create({
      data: {
        scrapingSessionId: sessionId,
        format,
        fileName: `report-${sessionId}.pdf`,
        fileUrl: `/reports/${sessionId}.pdf`,
      },
    });

    await prisma.scrapingSession.update({
      where: { id: sessionId },
      data: {
        status: "COMPLETED",
        reportUrl: report.fileUrl,
        completedAt: new Date(),
      },
    });

    return successResponse(res, report, "Report generated", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.getReport = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const report = await prisma.report.findUnique({
      where: { scrapingSessionId: sessionId },
    });

    if (!report) {
      return errorResponse(res, "Report not found", 404);
    }

    return successResponse(res, report);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.downloadReport = async (req, res) => {
  try {
    const { sessionId } = req.params;
    // Implement file download
    res.download(`./reports/${sessionId}.pdf`);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
