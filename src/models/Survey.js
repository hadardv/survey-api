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
  options: {
    type: [String],
    required: [true, 'Survey options are required'],
    validate: {
      validator: function(options) {
        return options && options.length >= 2;
      },
      message: 'Survey must have at least 2 options'
    }
  },
  votes: {
    type: [Number],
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
surveySchema.pre('save', function(next) {
  if (this.isNew || this.isModified('options')) {
    this.votes = new Array(this.options.length).fill(0);
  }
  next();
});

// Instance method to vote for an option
surveySchema.methods.voteForOption = function(optionIndex) {
  if (optionIndex < 0 || optionIndex >= this.options.length) {
    throw new Error('Invalid option index');
  }
  this.votes[optionIndex] += 1;
  return this.save();
};

// Virtual to get total votes
surveySchema.virtual('totalVotes').get(function() {
  return this.votes.reduce((sum, count) => sum + count, 0);
});

// Ensure virtuals are included in JSON
surveySchema.set('toJSON', { virtuals: true });
surveySchema.set('toObject', { virtuals: true });

const Survey = mongoose.model('Survey', surveySchema);

export default Survey;

