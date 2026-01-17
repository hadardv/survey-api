import express from 'express';
import {
  createSurvey,
  getAllSurveys,
  getSurveyById,
  voteForOption,
  
} from '../controllers/surveyController.js';

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

router.get('/', asyncHandler(getAllSurveys));

router.post('/', asyncHandler(createSurvey));

router.get('/:id', asyncHandler(getSurveyById));

router.post('/:id/vote', asyncHandler(voteForOption));

export default router;

