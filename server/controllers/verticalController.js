
// ==================== controllers/verticalController.js ====================
import Vertical from '../models/Vertical.js';

export const getAllVerticals = async (req, res) => {
  try {
    const verticals = await Vertical.find({ enabled: true })
      .sort({ order: 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: verticals.length,
      data: verticals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching verticals',
      error: error.message
    });
  }
};

export const createVertical = async (req, res) => {
  try {
    const vertical = await Vertical.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Vertical created successfully',
      data: vertical
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating vertical',
      error: error.message
    });
  }
};

export const updateVertical = async (req, res) => {
  try {
    const vertical = await Vertical.findOneAndUpdate(
      { name: req.params.name },
      req.body,
      { new: true, runValidators: true }
    );

    if (!vertical) {
      return res.status(404).json({
        success: false,
        message: 'Vertical not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vertical updated successfully',
      data: vertical
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating vertical',
      error: error.message
    });
  }
};