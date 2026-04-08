require('dotenv').config();
const openrouter = require('./services/openrouter');

async function test() {
  console.log('API Key exists:', !!process.env.OPENROUTER_API_KEY);
  console.log('API Key starts with:', process.env.OPENROUTER_API_KEY?.substring(0, 15) + '...');
  
  try {
    console.log('\nGenerating roadmap...');
    const result = await openrouter.generateRoadmap('Frontend Developer', [
      { name: 'JavaScript', level: 70 },
      { name: 'React', level: 50 }
    ]);
    console.log('\nSuccess! Result:', JSON.stringify(result).substring(0, 200));
  } catch (error) {
    console.error('\nError:', error.message);
    console.error('Full error:', error);
  }
}

test();
