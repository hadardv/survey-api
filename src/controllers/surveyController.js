import Survey from '../models/Survey.js';

// @desc    Create a new survey
// @route   POST /api/surveys
// @access  Public
export const createSurvey = async (req, res) => {
  try {
    const { title, question, options } = req.body;

    // Validation
    if (!title || !question || !options) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title, question, and options'
      });
    }

    if (!Array.isArray(options) || options.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least 2 options'
      });
    }

    // Create survey
    const survey = await Survey.create({
      title,
      question,
      options
    });

    res.status(201).json({
      success: true,
      data: survey
    });
  } catch (error) {
    console.error('Error creating survey:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while creating survey'
    });
  }
};

// @desc    Get all surveys
// @route   GET /api/surveys
// @access  Public
export const getAllSurveys = async (req, res) => {
  try {
    const surveys = await Survey.find()
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: surveys.length,
      data: surveys
    });
  } catch (error) {
    console.error('Error fetching surveys:', error);
    res.status(500).json({
      success: false,
      error: 'Server error while fetching surveys'
    });
  }
};

// @desc    Get single survey by ID
// @route   GET /api/surveys/:id
// @access  Public
export const getSurveyById = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id).select('-__v');

    if (!survey) {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    res.status(200).json({
      success: true,
      data: survey
    });
  } catch (error) {
    console.error('Error fetching survey:', error);
    
    // Handle invalid MongoDB ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server error while fetching survey'
    });
  }
};

// @desc    Vote for an option in a survey
// @route   POST /api/surveys/:id/vote
// @access  Public
export const voteForOption = async (req, res) => {
  try {
    const { optionIndex } = req.body;

    if (optionIndex === undefined || optionIndex === null) {
      return res.status(400).json({
        success: false,
        error: 'Please provide optionIndex'
      });
    }

    const survey = await Survey.findById(req.params.id);

    if (!survey) {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    // Validate option index
    if (optionIndex < 0 || optionIndex >= survey.options.length) {
      return res.status(400).json({
        success: false,
        error: `Invalid option index. Must be between 0 and ${survey.options.length - 1}`
      });
    }

    // Use the model's instance method to vote
    await survey.voteForOption(optionIndex);

    res.status(200).json({
      success: true,
      data: survey
    });
  } catch (error) {
    console.error('Error voting on survey:', error);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Server error while processing vote'
    });
  }
};

// @desc    Delete a survey
// @route   DELETE /api/surveys/:id
// @access  Public (should be protected in production)
export const deleteSurvey = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);

    if (!survey) {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    await survey.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
      message: 'Survey deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting survey:', error);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server error while deleting survey'
    });
  }
};

