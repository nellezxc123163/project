const axios = require('axios');
const path = require('path');
const dotenv = require('dotenv');

// Load .env from backend directory
dotenv.config({ path: path.join(__dirname, '..', '.env') });

class OpenRouterService {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY;
    this.apiUrl = process.env.OPENROUTER_API_URL || 'https://openrouter.ai/api/v1/chat/completions';
    
    console.log('OpenRouterService initialized');
    console.log('API Key loaded:', !!this.apiKey);
  }

  async generateResponse(messages, model = 'qwen/qwen-2.5-72b-instruct') {
    try {
      console.log('Using model:', model);
      console.log('API Key exists:', !!this.apiKey);
      
      const response = await axios.post(
        this.apiUrl,
        {
          model,
          messages,
          temperature: 0.7,
          max_tokens: 3000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:3000',
            'X-Title': 'Skill Roadmap Generator',
          },
          timeout: 60000,
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API Error:', error.response?.data || error.message);
      console.error('Status:', error.response?.status);
      console.error('Headers:', JSON.stringify(error.response?.headers));
      throw new Error('Failed to generate response from AI model');
    }
  }

  async generateRoadmap(specialty, skills) {
    const prompt = this.buildRoadmapPrompt(specialty, skills);
    
    const response = await this.generateResponse([
      {
        role: 'system',
        content: 'You are an expert career advisor. Create detailed learning roadmaps for IT professionals.'
      },
      {
        role: 'user',
        content: prompt
      }
    ]);

    return this.safeJSONParse(this.extractJSON(response));
  }

  buildRoadmapPrompt(specialty, skills) {
    return `Create a learning roadmap for ${specialty}.

Current skills (0-7 scale):
${skills.map(s => `${s.name}: ${s.level}/7`).join(', ')}

Skill levels: 0=none, 1-2=beginner, 3-4=intermediate, 5-6=advanced, 7=expert

Return ONLY JSON:
{
  "specialty": "${specialty}",
  "skillGaps": [{"name": "skill", "currentLevel": 0-7, "requiredLevel": 0-7, "priority": "high/medium/low"}],
  "learningPath": [{"step": 1, "skill": "name", "estimatedWeeks": 2, "resources": ["url"], "description": "what to learn"}],
  "totalEstimatedWeeks": 20,
  "recommendations": ["tip1", "tip2"]
}`;
  }

  async generateTests(specialty, skills) {
    const prompt = this.buildTestPrompt(specialty, skills);
    
    const response = await this.generateResponse([
      {
        role: 'system',
        content: 'You are a technical interviewer. Create assessment questions for IT professionals.'
      },
      {
        role: 'user',
        content: prompt
      }
    ]);

    return this.safeJSONParse(this.extractJSON(response));
  }

  buildTestPrompt(specialty, skills) {
    return `Create test questions for ${specialty}.

Skills (0-7 scale): ${skills.map(s => `${s.name} (${s.level}/7)`).join(', ')}

Return ONLY JSON:
{
  "tests": [
    {"skill": "name", "question": "practical question", "type": "multiple_choice", "options": ["A", "B", "C", "D"], "correctAnswer": 0, "explanation": "why", "difficulty": "easy/medium/hard"}
  ]
}

One question per skill. 4 options each. Index 0-3 correct.`;
  }

  extractJSON(text) {
    // Try markdown code blocks first
    const jsonMatch = text.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      return jsonMatch[1];
    }
    
    // Find first { and last }
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      return text.substring(firstBrace, lastBrace + 1);
    }
    
    return text;
  }

  safeJSONParse(str) {
    try {
      return JSON.parse(str);
    } catch (e) {
      console.error('JSON parse error, trying to fix...');
      // Try to fix common JSON issues
      let fixed = str
        .replace(/,\s*}/g, '}')  // Remove trailing commas
        .replace(/,\s*]/g, ']')
        .replace(/"([^"]*)"([^:}])/g, '"$1"$2') // Fix quotes
        .replace(/\/\/.*$/gm, '') // Remove comments
        .replace(/[\u0000-\u001F]+/g, ' '); // Remove control chars
      
      try {
        return JSON.parse(fixed);
      } catch (e2) {
        console.error('Still failed, returning minimal structure');
        return { 
          specialty: 'Unknown',
          skillGaps: [],
          learningPath: [],
          totalEstimatedWeeks: 0,
          recommendations: ['Could not parse AI response']
        };
      }
    }
  }
}

module.exports = new OpenRouterService();
