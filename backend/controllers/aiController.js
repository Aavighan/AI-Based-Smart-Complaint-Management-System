const { analyzeWithOpenRouter } = require('../services/aiService');

const analyzeComplaint = async (req, res) => {
  const { title, description, category } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required for AI analysis' });
  }

  try {
    const aiResult = await analyzeWithOpenRouter(title, description, category);
    res.json(aiResult);
  } catch (error) {
    console.error('AI Analysis Controller Error:', error);
    res.status(500).json({ message: 'Failed to analyze complaint using AI' });
  }
};

module.exports = { analyzeComplaint };
