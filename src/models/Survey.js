import mongoose from 'mongoose';

const surveySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Survey title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  question: {
    type: String,
    required: [true, 'Survey question is required'],
    trim: true,
    maxlength: [500, 'Question cannot exceed 500 characters']
  },
  type: {
    type: String,
    enum: ['multiple-choice', 'free-text'],
    default: 'multiple-choice',
    required: true
  },
  options: {
    type: [String],
    required: function() {
      return this.type === 'multiple-choice';
    },
    validate: {
      validator: function(options) {
        if (this.type === 'free-text') return true;
        return options && options.length >= 2;
      },
      message: 'Multiple choice survey must have at least 2 options'
    }
  },
  votes: {
    type: [Number],
    default: []
  },
  responses: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Pre-save hook to initialize votes array to match options length
surveySchema.pre('save', function() {
  if (this.type === 'multiple-choice' && (this.isNew || this.isModified('options'))) {
    this.votes = new Array(this.options.length).fill(0);
  }
  if (this.type === 'free-text') {
    this.options = [];
    this.votes = [];
  }
});

// Instance method to vote for an option (multiple choice)
surveySchema.methods.voteForOption = function(optionIndex) {
  if (this.type !== 'multiple-choice') {
    throw new Error('This method is only for multiple-choice surveys');
  }
  if (optionIndex < 0 || optionIndex >= this.options.length) {
    throw new Error('Invalid option index');
  }
  this.votes[optionIndex] += 1;
  return this.save();
};

// Instance method to add text response (free text)
surveySchema.methods.addTextResponse = function(responseText) {
  if (this.type !== 'free-text') {
    throw new Error('This method is only for free-text surveys');
  }
  if (!responseText || typeof responseText !== 'string') {
    throw new Error('Response text is required');
  }
  this.responses.push(responseText.trim());
  return this.save();
};

// Virtual to get total votes (for multiple choice)
surveySchema.virtual('totalVotes').get(function() {
  if (this.type === 'multiple-choice') {
    return this.votes.reduce((sum, count) => sum + count, 0);
  }
  return 0;
});

// Virtual to get total responses (for free text)
surveySchema.virtual('totalResponses').get(function() {
  if (this.type === 'free-text') {
    return this.responses.length;
  }
  return 0;
});

// Ensure virtuals are included in JSON
surveySchema.set('toJSON', { virtuals: true });
surveySchema.set('toObject', { virtuals: true });

const Survey = mongoose.model('Survey', surveySchema);

export default Survey;

