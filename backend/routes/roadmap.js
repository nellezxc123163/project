const express = require('express');
const router = express.Router();
const openrouter = require('../services/openrouter');
const roadmapService = require('../services/speedrunit');

// Generate roadmap based on specialty and skills
router.post('/generate', async (req, res) => {
  try {
    const { specialty, skills } = req.body;

    if (!specialty || !skills || !Array.isArray(skills)) {
      return res.status(400).json({ 
        error: 'Specialty and skills array are required' 
      });
    }

    // Search for matching roadmap on roadmap.sh
    const matchingRoadmaps = await roadmapService.searchRoadmap(specialty);
    let roadmapShData = null;
    
    if (matchingRoadmaps.length > 0) {
      const bestMatch = matchingRoadmaps[0];
      roadmapShData = await roadmapService.fetchRoadmapData(bestMatch.id);
    }
    
    // Generate AI-powered roadmap
    const aiRoadmap = await openrouter.generateRoadmap(specialty, skills);
    
    // Merge both sources
    const roadmap = roadmapService.mergeWithAIResponse(roadmapShData, aiRoadmap);

    res.json({ roadmap });
  } catch (error) {
    console.error('Roadmap generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate roadmap',
      message: error.message 
    });
  }
});

// Get available specialties from roadmap.sh
router.get('/specialties', async (req, res) => {
  try {
    const roadmaps = await roadmapService.getAllRoadmaps();

    // Handle different response structures
    let specialtiesList = [];
    if (roadmaps && roadmaps.data) {
      specialtiesList = roadmaps.data.map(r => r.title);
    } else if (Array.isArray(roadmaps)) {
      specialtiesList = roadmaps.map(r => r.title || r);
    }

    res.json({ specialties: { specialties: specialtiesList } });
  } catch (error) {
    console.error('Error fetching specialties:', error);
    // Return fallback specialties
    const fallbackSpecialties = [
      'Frontend Developer',
      'Backend Developer',
      'Full Stack Developer',
      'DevOps Engineer',
      'Machine Learning Engineer',
      'AI Engineer',
      'Data Scientist',
      'Data Analyst',
      'Data Engineer',
      'Mobile Developer',
      'QA Engineer',
      'Security Engineer',
      'Blockchain Developer',
      'Game Developer',
      'Product Manager',
      'UX Designer',
      'UI Designer',
    ];
    res.json({ specialties: { specialties: fallbackSpecialties } });
  }
});

module.exports = router;
