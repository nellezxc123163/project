const express = require('express');
const router = express.Router();
const openrouter = require('../services/openrouter');

// Generate tests for skills
router.post('/generate', async (req, res) => {
  try {
    const { specialty, skills } = req.body;

    if (!specialty || !skills || !Array.isArray(skills)) {
      return res.status(400).json({ 
        error: 'Specialty and skills array are required' 
      });
    }

    const tests = await openrouter.generateTests(specialty, skills);

    res.json({ tests });
  } catch (error) {
    console.error('Test generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate tests',
      message: error.message 
    });
  }
});

// Validate test answers
router.post('/validate', (req, res) => {
  try {
    const { tests, answers } = req.body;

    if (!tests || !answers || !Array.isArray(tests) || !Array.isArray(answers)) {
      return res.status(400).json({ 
        error: 'Tests and answers arrays are required' 
      });
    }

    const results = tests.map((test, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === test.correctAnswer;
      
      return {
        skill: test.skill,
        question: test.question,
        userAnswer,
        correctAnswer: test.correctAnswer,
        isCorrect,
        explanation: test.explanation,
      };
    });

    const correctCount = results.filter(r => r.isCorrect).length;
    const score = Math.round((correctCount / tests.length) * 100);

    res.json({ 
      results,
      score,
      totalQuestions: tests.length,
      correctAnswers: correctCount,
    });
  } catch (error) {
    console.error('Answer validation error:', error);
    res.status(500).json({ 
      error: 'Failed to validate answers',
      message: error.message 
    });
  }
});

module.exports = router;
