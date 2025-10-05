


// ==================== controllers/apiDocController.js ====================
import ApiDocumentation from '../models/ApiDocumentation.js';

export const getAllApiDocs = async (req, res) => {
  try {
    const { vertical, method, tags } = req.query;
    
    const filter = {};
    if (vertical) filter.vertical = vertical;
    if (method) filter.method = method;
    if (tags) filter.tags = { $in: tags.split(',') };

    const apiDocs = await ApiDocumentation.find(filter)
      .sort({ vertical: 1, order: 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: apiDocs.length,
      data: apiDocs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching API documentation',
      error: error.message
    });
  }
};

export const getApiDocsByVertical = async (req, res) => {
  try {
    const { vertical } = req.params;

    const apiDocs = await ApiDocumentation.find({ vertical })
      .sort({ order: 1 })
      .lean();

    if (!apiDocs.length) {
      return res.status(404).json({
        success: false,
        message: `No API documentation found for vertical: ${vertical}`
      });
    }

    res.status(200).json({
      success: true,
      vertical,
      count: apiDocs.length,
      data: apiDocs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching API documentation',
      error: error.message
    });
  }
};

export const getApiDocById = async (req, res) => {
  try {
    const apiDoc = await ApiDocumentation.findById(req.params.id).lean();

    if (!apiDoc) {
      return res.status(404).json({
        success: false,
        message: 'API documentation not found'
      });
    }

    res.status(200).json({
      success: true,
      data: apiDoc
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching API documentation',
      error: error.message
    });
  }
};

export const createApiDoc = async (req, res) => {
  try {
    const apiDoc = await ApiDocumentation.create(req.body);

    res.status(201).json({
      success: true,
      message: 'API documentation created successfully',
      data: apiDoc
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating API documentation',
      error: error.message
    });
  }
};

export const updateApiDoc = async (req, res) => {
  try {
    const apiDoc = await ApiDocumentation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!apiDoc) {
      return res.status(404).json({
        success: false,
        message: 'API documentation not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'API documentation updated successfully',
      data: apiDoc
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating API documentation',
      error: error.message
    });
  }
};

export const deleteApiDoc = async (req, res) => {
  try {
    const apiDoc = await ApiDocumentation.findByIdAndDelete(req.params.id);

    if (!apiDoc) {
      return res.status(404).json({
        success: false,
        message: 'API documentation not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'API documentation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting API documentation',
      error: error.message
    });
  }
};

export const bulkCreateApiDocs = async (req, res) => {
  try {
    const { apiDocs } = req.body;

    if (!Array.isArray(apiDocs)) {
      return res.status(400).json({
        success: false,
        message: 'apiDocs must be an array'
      });
    }

    const createdDocs = await ApiDocumentation.insertMany(apiDocs);

    res.status(201).json({
      success: true,
      message: 'API documentation bulk created successfully',
      count: createdDocs.length,
      data: createdDocs
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error bulk creating API documentation',
      error: error.message
    });
  }
};
