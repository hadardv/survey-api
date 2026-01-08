import express from 'express';
import {
  createSurvey,
  getAllSurveys,
  getSurveyById,
  voteForOption,
  deleteSurvey
} from '../controllers/surveyController.js';

const router = express.Router();

// GET all surveys
router.get('/', getAllSurveys);

// POST create new survey
router.post('/', createSurvey);

// GET single survey by ID
router.get('/:id', getSurveyById);

// POST vote for an option
router.post('/:id/vote', voteForOption);

// DELETE survey by ID (bonus endpoint)
router.delete('/:id', deleteSurvey);

export default router;

