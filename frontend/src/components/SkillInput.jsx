import '../App.css';

const ALL_SKILLS = [
  // Programming Languages
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'R', 'Scala', 'Perl',
  // Web Frontend
  'React', 'Vue', 'Angular', 'HTML', 'CSS', 'SASS', 'Next.js', 'Nuxt', 'Tailwind CSS', 'Webpack', 'Redux', 'jQuery',
  // Web Backend
  'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Laravel', 'ASP.NET', 'GraphQL', 'REST API', 'Socket.io',
  // Databases
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'SQL Server', 'Firebase', 'DynamoDB', 'Cassandra', 'Elasticsearch',
  // ML / AI
  'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Keras', 'OpenCV', 'NLTK', 'Transformers', 'LangChain', 'Computer Vision', 'NLP', 'Deep Learning', 'Reinforcement Learning', 'MLOps', 'Data Visualization', 'Matplotlib', 'Seaborn', 'XGBoost',
  // Data Science
  'Data Analysis', 'Statistics', 'A/B Testing', 'SQL', 'Spark', 'Hadoop', 'Tableau', 'Power BI', 'Jupyter', 'Data Engineering', 'ETL', 'Data Warehousing',
  // DevOps / Cloud
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx', 'Apache',
  // Mobile
  'React Native', 'Flutter', 'Swift', 'Kotlin', 'Android Development', 'iOS Development',
  // Testing
  'Jest', 'Mocha', 'Cypress', 'Selenium', 'Pytest', 'JUnit', 'Postman', 'Unit Testing', 'Integration Testing', 'TDD',
  // Architecture / Concepts
  'System Design', 'Microservices', 'REST', 'GraphQL', 'OOP', 'Functional Programming', 'Design Patterns', 'Agile', 'Git',
  // Security
  'Cybersecurity', 'Penetration Testing', 'OWASP', 'Cryptography', 'Network Security',
  // Other
  'Blockchain', 'Solidity', 'Web3', 'Game Development', 'Unity', 'Unreal Engine',
];

const SKILLS_BY_CATEGORY = {
  'frontend': ['JavaScript', 'TypeScript', 'React', 'Vue', 'Angular', 'HTML', 'CSS', 'SASS', 'Next.js', 'Tailwind CSS', 'Webpack', 'Redux', 'jQuery', 'Responsive Design', 'Web Performance', 'Accessibility'],
  'backend': ['Python', 'JavaScript', 'Java', 'Go', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'REST API', 'GraphQL', 'Microservices', 'Docker', 'System Design'],
  'full-stack': ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker', 'HTML', 'CSS', 'REST API', 'GraphQL', 'Git', 'AWS', 'System Design', 'Next.js'],
  'machine learning': ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Deep Learning', 'Computer Vision', 'NLP', 'Data Analysis', 'Statistics', 'Matplotlib', 'Keras', 'Transformers', 'MLOps', 'SQL', 'Jupyter', 'XGBoost'],
  'ai': ['Python', 'TensorFlow', 'PyTorch', 'LangChain', 'Transformers', 'NLP', 'Deep Learning', 'Python', 'API Development', 'Docker', 'Machine Learning', 'Statistics', 'Data Engineering'],
  'data': ['Python', 'SQL', 'Pandas', 'NumPy', 'Data Analysis', 'Statistics', 'Tableau', 'Power BI', 'Spark', 'A/B Testing', 'Data Engineering', 'ETL', 'Machine Learning', 'Jupyter', 'Scikit-learn', 'Data Visualization'],
  'devops': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Terraform', 'Jenkins', 'CI/CD', 'Linux', 'Ansible', 'GitHub Actions', 'Nginx', 'Apache', 'Monitoring', 'Prometheus', 'Grafana', 'Git'],
  'mobile': ['Swift', 'Kotlin', 'React Native', 'Flutter', 'iOS Development', 'Android Development', 'Mobile UI', 'REST API', 'Git', 'Firebase'],
  'qa': ['Selenium', 'Cypress', 'Jest', 'Pytest', 'JUnit', 'Postman', 'API Testing', 'Integration Testing', 'Unit Testing', 'TDD', 'CI/CD', 'Git'],
  'security': ['Cybersecurity', 'Penetration Testing', 'OWASP', 'Cryptography', 'Network Security', 'Linux', 'Python', 'Docker', 'Cloud Security', 'Firewalls'],
  'blockchain': ['Solidity', 'Blockchain', 'Web3', 'Ethereum', 'Smart Contracts', 'JavaScript', 'Python', 'Cryptography', 'Node.js'],
  'game': ['Unity', 'C#', 'Unreal Engine', 'C++', 'Game Design', '3D Math', 'Physics', 'Git'],
  'cloud': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'Networking', 'CI/CD', 'Serverless'],
  'design': ['Figma', 'UI Design', 'UX Research', 'Prototyping', 'Design Systems', 'CSS', 'HTML', 'User Testing', 'Accessibility'],
  'management': ['Agile', 'Scrum', 'Jira', 'Product Management', 'Leadership', 'Communication', 'Project Management', 'Stakeholder Management'],
};

function getSkillsForSpecialty(specialty) {
  if (!specialty) return ALL_SKILLS;
  
  const lower = specialty.toLowerCase();
  
  for (const [key, skills] of Object.entries(SKILLS_BY_CATEGORY)) {
    if (lower.includes(key)) {
      return skills;
    }
  }
  
  return ALL_SKILLS;
}

function SkillInput({ skill, index, onUpdate, onRemove, specialty }) {
  const skillSuggestions = getSkillsForSpecialty(specialty);

  return (
    <div className="skill-item">
      <input
        type="text"
        value={skill.name}
        onChange={(e) => onUpdate(index, 'name', e.target.value)}
        placeholder="Введите или выберите навык..."
        className="input-field"
        list={`skills-list-${index}`}
        style={{ marginBottom: '0.75rem' }}
      />
      <datalist id={`skills-list-${index}`}>
        {skillSuggestions.map((s, i) => (
          <option key={i} value={s} />
        ))}
      </datalist>
      <div className="skill-level-container">
        <label>Уровень: {skill.level}/7</label>
        <input
          type="range"
          min="0"
          max="7"
          value={skill.level}
          onChange={(e) => onUpdate(index, 'level', parseInt(e.target.value))}
          className="skill-slider"
        />
        <button 
          type="button"
          onClick={onRemove} 
          className="btn btn-ghost"
          style={{ padding: '0.5rem 1rem', fontSize: '1.25rem' }}
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default SkillInput;
