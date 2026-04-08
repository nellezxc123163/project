const axios = require('axios');

class RoadmapService {
  constructor() {
    this.baseUrl = 'https://roadmap.sh';
    this.apiBaseUrl = 'https://roadmap.sh/api';
  }

  async fetchRoadmapData(roadmapId) {
    try {
      // Fetch roadmap data from roadmap.sh
      const response = await axios.get(`${this.apiBaseUrl}/roadmap/${roadmapId}`, {
        timeout: 10000,
      });

      return response.data;
    } catch (error) {
      console.warn('Roadmap.sh API unavailable, using fallback:', error.message);
      return null;
    }
  }

  async getAllRoadmaps() {
    try {
      const response = await axios.get(`${this.apiBaseUrl}/roadmaps`, {
        timeout: 10000,
      });

      return response.data;
    } catch (error) {
      console.warn('Could not fetch roadmaps from roadmap.sh:', error.message);
      // Fallback list of common IT roadmaps from roadmap.sh
      return {
        data: [
          { id: 'frontend', title: 'Frontend Developer', group: 'web' },
          { id: 'backend', title: 'Backend Developer', group: 'web' },
          { id: 'full-stack', title: 'Full Stack Developer', group: 'web' },
          { id: 'devops', title: 'DevOps Engineer', group: 'web' },
          { id: 'software-architect', title: 'Software Architect', group: 'web' },
          { id: 'qa', title: 'QA Engineer', group: 'web' },
          { id: 'software-design-architecture', title: 'Software Design & Architecture', group: 'web' },
          { id: 'javascript', title: 'JavaScript Developer', group: 'web' },
          { id: 'nodejs', title: 'Node.js Developer', group: 'web' },
          { id: 'react', title: 'React Developer', group: 'web' },
          { id: 'vue', title: 'Vue Developer', group: 'web' },
          { id: 'angular', title: 'Angular Developer', group: 'web' },
          { id: 'python', title: 'Python Developer', group: 'web' },
          { id: 'java', title: 'Java Developer', group: 'web' },
          { id: 'go', title: 'Go Developer', group: 'web' },
          { id: 'rust', title: 'Rust Developer', group: 'web' },
          { id: 'graphql', title: 'GraphQL Developer', group: 'web' },
          { id: 'postgresql-dba', title: 'PostgreSQL DBA', group: 'database' },
          { id: 'sql', title: 'SQL Engineer', group: 'database' },
          { id: 'mongo-db', title: 'MongoDB Developer', group: 'database' },
          { id: 'ai-data-scientist', title: 'AI & Data Scientist', group: 'ai-data'},
          { id: 'ai-engineer', title: 'AI Engineer', group: 'ai-data' },
          { id: 'data-analyst', title: 'Data Analyst', group: 'ai-data' },
          { id: 'machine-learning-engineer', title: 'Machine Learning Engineer', group: 'ai-data' },
          { id: 'deep-learning', title: 'Deep Learning Engineer', group: 'ai-data' },
          { id: 'computer-vision', title: 'Computer Vision Engineer', group: 'ai-data' },
          { id: 'nlp-engineer', title: 'NLP Engineer', group: 'ai-data' },
          { id: 'mlops-engineer', title: 'MLOps Engineer', group: 'ai-data' },
          { id: 'data-engineer', title: 'Data Engineer', group: 'ai-data' },
          { id: 'android', title: 'Android Developer', group: 'mobile' },
          { id: 'flutter', title: 'Flutter Developer', group: 'mobile' },
          { id: 'react-native', title: 'React Native Developer', group: 'mobile' },
          { id: 'ios', title: 'iOS Developer', group: 'mobile' },
          { id: 'technical-writer', title: 'Technical Writer', group: 'engineering-management' },
          { id: 'engineering-manager', title: 'Engineering Manager', group: 'engineering-management' },
          { id: 'product-manager', title: 'Product Manager', group: 'engineering-management' },
          { id: 'cyber-security', title: 'Cyber Security', group: 'security' },
          { id: 'ux-design', title: 'UX Design', group: 'design' },
          { id: 'ui-design', title: 'UI Design', group: 'design' },
          { id: 'blockchain', title: 'Blockchain Developer', group: 'blockchain' },
          { id: 'computer-science', title: 'Computer Science', group: 'cs' },
          { id: 'game-developer', title: 'Game Developer', group: 'game' },
          { id: 'cloudflare', title: 'Cloudflare Developer', group: 'cloud' },
          { id: 'aws', title: 'AWS Cloud Practitioner', group: 'cloud' },
        ]
      };
    }
  }

  async searchRoadmap(query) {
    try {
      const roadmaps = await this.getAllRoadmaps();
      const results = roadmaps.data.filter(roadmap => 
        roadmap.title.toLowerCase().includes(query.toLowerCase())
      );
      return results;
    } catch (error) {
      console.error('Error searching roadmap:', error);
      return [];
    }
  }

  mapToSpecialtyName(roadmapTitle) {
    // Map roadmap.sh titles to user-friendly specialty names
    const mapping = {
      'frontend': 'Frontend Developer',
      'backend': 'Backend Developer',
      'full-stack': 'Full Stack Developer',
      'devops': 'DevOps Engineer',
      'ai-data-scientist': 'AI & Data Scientist',
      'ai-engineer': 'AI Engineer',
      'machine-learning-engineer': 'Machine Learning Engineer',
      'deep-learning': 'Deep Learning Engineer',
      'data-analyst': 'Data Analyst',
      'data-engineer': 'Data Engineer',
      'mlops-engineer': 'MLOps Engineer',
      'nlp-engineer': 'NLP Engineer',
      'computer-vision': 'Computer Vision Engineer',
      'qa': 'QA Engineer',
      'android': 'Android Developer',
      'ios': 'iOS Developer',
      'flutter': 'Flutter Developer',
      'react-native': 'React Native Developer',
      'product-manager': 'Product Manager',
      'cyber-security': 'Security Engineer',
      'ux-design': 'UX Designer',
      'blockchain': 'Blockchain Developer',
      'game-developer': 'Game Developer',
    };

    return mapping[roadmapTitle] || roadmapTitle;
  }

  mergeWithAIResponse(roadmapShData, aiGeneratedData) {
    if (!roadmapShData) {
      return aiGeneratedData;
    }

    // Enhance AI roadmap with roadmap.sh structure
    return {
      ...aiGeneratedData,
      roadmapShSource: roadmapShData,
      officialRoadmap: true,
      // Combine resources from both sources
      resources: [
        ...(aiGeneratedData.resources || []),
        ...(roadmapShData.resources || []),
      ],
    };
  }
}

module.exports = new RoadmapService();
