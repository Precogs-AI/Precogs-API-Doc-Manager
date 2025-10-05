// ==================== middleware/validation.js ====================
export const validateApiDoc = (req, res, next) => {
  const { vertical, method, path, title, description } = req.body;

  if (!vertical || !method || !path || !title || !description) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: vertical, method, path, title, description'
    });
  }

  next();
};
