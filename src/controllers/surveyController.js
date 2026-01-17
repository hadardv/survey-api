import Survey from '../models/Survey.js';

export const createSurvey = async (req, res) => {
  try {
    const { title, question, type, options } = req.body;

    // Validation
    if (!title || !question) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title and question'
      });
    }

    const surveyType = type || 'multiple-choice';

    if (surveyType === 'multiple-choice') {
      if (!options || !Array.isArray(options) || options.length < 2) {
        return res.status(400).json({
          success: false,
          error: 'Multiple choice surveys require at least 2 options'
        });
      }
    }

    // Create survey
    const survey = await Survey.create({
      title,
      question,
      type: surveyType,
      options: surveyType === 'multiple-choice' ? options : []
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


export const voteForOption = async (req, res) => {
  try {
    const { optionIndex, responseText } = req.body;

    const survey = await Survey.findById(req.params.id);

    if (!survey) {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    // Handle based on survey type
    if (survey.type === 'multiple-choice') {
      if (optionIndex === undefined || optionIndex === null) {
        return res.status(400).json({
          success: false,
          error: 'Please provide optionIndex'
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
    } else if (survey.type === 'free-text') {
      if (!responseText || typeof responseText !== 'string' || !responseText.trim()) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a text response'
        });
      }

      // Use the model's instance method to add text response
      await survey.addTextResponse(responseText);
    }

    res.status(200).json({
      success: true,
      data: survey
    });
  } catch (error) {
    console.error('Error submitting response:', error);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Survey not found'
      });
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Server error while processing response'
    });
  }
};
