import { useState, useEffect, useRef } from 'react';
import './App.css';

// ==================== ДАННЫЕ ====================

const SPECIALTIES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'DevOps Engineer',
  'Machine Learning Engineer',
  'AI Engineer',
  'Data Scientist',
  'Data Analyst',
  'Data Engineer',
  'Software Architect',
  'Mobile Developer',
  'QA Engineer',
  'Security Engineer',
  'Blockchain Developer',
  'Game Developer',
  'Product Manager',
  'UX Designer',
  'UI Designer',
  'Cloud Engineer',
  'Database Administrator',
];

const SKILLS_BY_SPECIALTY = {
  'frontend': ['JavaScript', 'TypeScript', 'React', 'Vue', 'Angular', 'HTML', 'CSS', 'SASS', 'Next.js', 'Tailwind CSS', 'Webpack', 'Redux', 'jQuery', 'Responsive Design', 'Web Performance', 'Accessibility'],
  'backend': ['Python', 'JavaScript', 'Java', 'Go', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'REST API', 'GraphQL', 'Microservices', 'Docker', 'System Design'],
  'full-stack': ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker', 'HTML', 'CSS', 'REST API', 'GraphQL', 'Git', 'AWS', 'System Design', 'Next.js'],
  'machine learning': ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Deep Learning', 'Computer Vision', 'NLP', 'Data Analysis', 'Statistics', 'Matplotlib', 'Keras', 'Transformers', 'MLOps', 'SQL', 'Jupyter', 'XGBoost'],
  'ai': ['Python', 'TensorFlow', 'PyTorch', 'LangChain', 'Transformers', 'NLP', 'Deep Learning', 'Machine Learning', 'Statistics', 'Data Engineering', 'Docker', 'API Development'],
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
  'architect': ['System Design', 'Microservices', 'API Design', 'Cloud Architecture', 'Database Design', 'Security Patterns', 'Performance Optimization', 'DevOps', 'Message Queues', 'CQRS', 'Event Sourcing', 'Domain-Driven Design'],
};

const ALL_SKILLS = [...new Set(Object.values(SKILLS_BY_SPECIALTY).flat())];

const ROADMAPS = {
  'frontend': {
    name: 'Frontend Developer',
    description: 'Создание пользовательских интерфейсов для веба',
    skills: ['JavaScript', 'HTML', 'CSS', 'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Web Performance', 'Accessibility'],
    learningPath: [
      { step: 1, skill: 'HTML & CSS', weeks: 2, desc: 'Семантическая вёрстка, Flexbox, Grid, адаптивный дизайн', resources: ['MDN Web Docs', 'CSS-Tricks'] },
      { step: 2, skill: 'JavaScript', weeks: 4, desc: 'ES6+, асинхронность, DOM, работа с API', resources: ['JavaScript.info', 'Eloquent JavaScript'] },
      { step: 3, skill: 'React', weeks: 3, desc: 'Компоненты, хуки, состояние, роутинг', resources: ['React Docs', 'React Patterns'] },
      { step: 4, skill: 'TypeScript', weeks: 2, desc: 'Типизация, интерфейсы, дженерики', resources: ['TypeScript Handbook'] },
      { step: 5, skill: 'Next.js', weeks: 2, desc: 'SSR, SSG, API Routes, оптимизация', resources: ['Next.js Docs'] },
    ],
    totalWeeks: 13,
    recommendations: ['Практикуйтесь на реальных проектах', 'Изучите паттерны проектирования', 'Следите за трендами в UI/UX'],
  },
  'backend': {
    name: 'Backend Developer',
    description: 'Серверная логика, базы данных, API',
    skills: ['Python', 'Node.js', 'PostgreSQL', 'REST API', 'Docker', 'Microservices', 'Redis', 'GraphQL'],
    learningPath: [
      { step: 1, skill: 'Python/Node.js', weeks: 3, desc: 'Основы языка, ООП, асинхронность', resources: ['Python.org', 'Node.js Docs'] },
      { step: 2, skill: 'REST API', weeks: 2, desc: 'HTTP методы, статусы, авторизация', resources: ['RESTful API Design'] },
      { step: 3, skill: 'PostgreSQL', weeks: 3, desc: 'SQL запросы, индексы, транзакции', resources: ['PostgreSQL Docs'] },
      { step: 4, skill: 'Docker', weeks: 2, desc: 'Контейнеризация, docker-compose', resources: ['Docker Docs'] },
      { step: 5, skill: 'Microservices', weeks: 3, desc: 'Архитектура, message queues, сервисы', resources: ['Microservices.io'] },
    ],
    totalWeeks: 13,
    recommendations: ['Изучите основы системного дизайна', 'Практикуйте написание тестов', 'Изучите паттерны проектирования'],
  },
  'machine learning': {
    name: 'Machine Learning Engineer',
    description: 'Обучение моделей, анализ данных, нейросети',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Deep Learning', 'Computer Vision', 'NLP'],
    learningPath: [
      { step: 1, skill: 'Python & Math', weeks: 4, desc: 'Линейная алгебра, статистика, calculus', resources: ['Khan Academy', '3Blue1Brown'] },
      { step: 2, skill: 'Pandas & NumPy', weeks: 2, desc: 'Работа с данными, анализ, визуализация', resources: ['Pandas Docs'] },
      { step: 3, skill: 'Scikit-learn', weeks: 3, desc: 'Классические алгоритмы ML', resources: ['Scikit-learn Docs'] },
      { step: 4, skill: 'TensorFlow/PyTorch', weeks: 4, desc: 'Нейросети, обучение, оптимизация', resources: ['TensorFlow Tutorials', 'PyTorch Tutorials'] },
      { step: 5, skill: 'Deep Learning', weeks: 4, desc: 'CNN, RNN, Transformer, GAN', resources: ['DeepLearning.AI'] },
    ],
    totalWeeks: 17,
    recommendations: ['Участвуйте в Kaggle соревнованиях', 'Читайте научные статьи', 'Практикуйтесь на реальных данных'],
  },
  'data': {
    name: 'Data Analyst',
    description: 'Анализ данных, визуализация, инсайты',
    skills: ['Python', 'SQL', 'Pandas', 'Statistics', 'Tableau', 'Power BI', 'Data Visualization'],
    learningPath: [
      { step: 1, skill: 'SQL', weeks: 2, desc: 'Запросы, JOIN, агрегации, оконные функции', resources: ['SQLZoo', 'LeetCode SQL'] },
      { step: 2, skill: 'Python & Pandas', weeks: 3, desc: 'Анализ данных, очистка, трансформация', resources: ['Pandas Docs'] },
      { step: 3, skill: 'Statistics', weeks: 3, desc: 'Описательная статистика, гипотезы, A/B тесты', resources: ['StatQuest'] },
      { step: 4, skill: 'Визуализация', weeks: 2, desc: 'Matplotlib, Seaborn, дашборды', resources: ['Tableau Public'] },
      { step: 5, skill: 'Business Intelligence', weeks: 2, desc: 'Power BI/Tableau, отчёты, KPI', resources: ['Microsoft Learn'] },
    ],
    totalWeeks: 12,
    recommendations: ['Решайте бизнес-задачи', 'Изучите доменную область', 'Развивайте навыки презентации'],
  },
  'devops': {
    name: 'DevOps Engineer',
    description: 'Инфраструктура, автоматизация, CI/CD',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD', 'Terraform', 'Monitoring'],
    learningPath: [
      { step: 1, skill: 'Linux & Networking', weeks: 3, desc: 'Команды, bash, сети, DNS', resources: ['Linux Journey'] },
      { step: 2, skill: 'Docker', weeks: 2, desc: 'Контейнеры, образы, docker-compose', resources: ['Docker Docs'] },
      { step: 3, skill: 'CI/CD', weeks: 2, desc: 'GitHub Actions, Jenkins, пайплайны', resources: ['GitHub Actions Docs'] },
      { step: 4, skill: 'Cloud (AWS)', weeks: 3, desc: 'EC2, S3, RDS, IAM, Lambda', resources: ['AWS Free Tier'] },
      { step: 5, skill: 'Kubernetes', weeks: 4, desc: 'Оркестрация, деплой, мониторинг', resources: ['Kubernetes.io'] },
    ],
    totalWeeks: 14,
    recommendations: ['Автоматизируйте всё', 'Изучите Infrastructure as Code', 'Практикуйтесь на pet-проектах'],
  },
};

const TESTS = {
  'JavaScript': [
    { q: 'Что выведет console.log(typeof null)?', options: ['"null"', '"object"', '"undefined"', '"boolean"'], correct: 1, explanation: 'Это известный баг в JavaScript — typeof null возвращает "object"' },
    { q: 'Какой метод НЕ мутирует исходный массив?', options: ['push()', 'splice()', 'slice()', 'sort()'], correct: 2, explanation: 'slice() возвращает новый массив, не изменяя оригинал' },
    { q: 'Что такое замыкание (closure)?', options: ['Функция внутри функции', 'Функция, запоминающая внешнюю область видимости', 'Рекурсивная функция', 'Асинхронная функция'], correct: 1, explanation: 'Замыкание — это функция, которая имеет доступ к переменным из внешней функции даже после её завершения' },
  ],
  'Python': [
    { q: 'Какой тип данных НЕ является изменяемым (mutable)?', options: ['list', 'dict', 'set', 'tuple'], correct: 3, explanation: 'tuple — неизменяемый тип данных в Python' },
    { q: 'Что делает декоратор @staticmethod?', options: ['Делает метод асинхронным', 'Метод не принимает self', 'Кэширует результат', 'Делает метод приватным'], correct: 1, explanation: '@staticmethod создаёт метод, который не имеет доступа к экземпляру класса (self)' },
    { q: 'Какой результат: bool([])?', options: ['True', 'False', 'Ошибка', 'None'], correct: 1, explanation: 'Пустой список в Python оценивается как False' },
  ],
  'React': [
    { q: 'Что такое Virtual DOM?', options: ['Реальный DOM', 'Лёгкая копия DOM в памяти', 'CSS-фреймворк', 'Библиотека для анимаций'], correct: 1, explanation: 'Virtual DOM — это лёгкое JS-представление реального DOM для оптимизации обновлений' },
    { q: 'Какой хук используется для side-эффектов?', options: ['useState', 'useMemo', 'useEffect', 'useRef'], correct: 2, explanation: 'useEffect предназначен для выполнения side-эффектов (запросы, подписки, DOM манипуляции)' },
    { q: 'Когда вызывается useEffect с пустым массивом зависимостей []?', options: ['При каждом рендере', 'Только при монтировании', 'При размонтировании', 'Никогда'], correct: 1, explanation: 'Пустой массив зависимостей означает выполнение только при монтировании компонента' },
  ],
  'TypeScript': [
    { q: 'Что такое интерфейс (interface)?', options: ['Класс', 'Контракт для объектов', 'Функция', 'Переменная'], correct: 1, explanation: 'Interface определяет форму объекта — какие свойства и методы он должен иметь' },
    { q: 'Чем type отличается от interface?', options: ['Ничем', 'type может создавать union types', 'interface быстрее', 'type только для функций'], correct: 1, explanation: 'type может создавать union, intersection, mapped types, а interface — только объекты' },
    { q: 'Что означает знак "?" в свойстве объекта?', options: ['Обязательное свойство', 'Необязательное свойство', 'Приватное свойство', 'Статическое свойство'], correct: 1, explanation: 'Знак "?" делает свойство необязательным — оно может отсутствовать в объекте' },
  ],
  'SQL': [
    { q: 'Какой JOIN возвращает все строки из обеих таблиц?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], correct: 3, explanation: 'FULL OUTER JOIN возвращает все строки из обеих таблиц, заполняя NULL где нет совпадений' },
    { q: 'Что делает GROUP BY?', options: ['Сортирует данные', 'Группирует строки по значению', 'Фильтрует данные', 'Объединяет таблицы'], correct: 1, explanation: 'GROUP BY группирует строки с одинаковыми значениями для агрегатных функций' },
    { q: 'Какой тип индекса самый быстрый для поиска по точному совпадению?', options: ['B-Tree', 'Hash', 'Bitmap', 'Full-text'], correct: 1, explanation: 'Hash индекс обеспечивает O(1) для точных совпадений' },
  ],
  'Docker': [
    { q: 'Что такое Docker image?', options: ['Запущенный контейнер', 'Шаблон для создания контейнеров', 'Файловая система', 'Сеть'], correct: 1, explanation: 'Docker image — это неизменяемый шаблон, из которого создаются контейнеры' },
    { q: 'Какая команда запускает контейнер?', options: ['docker build', 'docker run', 'docker start', 'docker exec'], correct: 1, explanation: 'docker run создаёт и запускает новый контейнер из образа' },
    { q: 'Что делает Dockerfile?', options: ['Запускает контейнер', 'Определяет образ', 'Создаёт сеть', 'Монтирует volumes'], correct: 1, explanation: 'Dockerfile — это текстовый файл с инструкциями для создания Docker образа' },
  ],
  'HTML': [
    { q: 'Какой тег используется для семантической навигации?', options: ['<div>', '<nav>', '<menu>', '<section>'], correct: 1, explanation: '<nav> — семантический тег для навигационных блоков' },
    { q: 'Что такое accessibility (a11y)?', options: ['Скорость загрузки', 'Доступность для людей с ограничениями', 'SEO оптимизация', 'Кроссбраузерность'], correct: 1, explanation: 'Accessibility — обеспечение доступности сайта для людей с различными ограничениями' },
    { q: 'Какой атрибут обязателен для <img>?', options: ['title', 'alt', 'src', 'class'], correct: 2, explanation: 'Атрибут src обязателен — он указывает путь к изображению' },
  ],
  'CSS': [
    { q: 'Что такое specificity в CSS?', options: ['Скорость загрузки', 'Приоритет селекторов', 'Размер файла', 'Совместимость браузеров'], correct: 1, explanation: 'Specificity определяет, какой стиль применится при конфликте селекторов' },
    { q: 'Какой display позволяет использовать flexbox?', options: ['block', 'inline', 'flex', 'grid'], correct: 2, explanation: 'display: flex включает flexbox модель для дочерних элементов' },
    { q: 'Что делает box-sizing: border-box?', options: ['Добавляет отступы', 'Включает padding и border в ширину', 'Убирает границы', 'Делает элемент блочным'], correct: 1, explanation: 'border-box включает padding и border в расчёт width/height элемента' },
  ],
  'default': [
    { q: 'Что такое REST API?', options: ['База данных', 'Архитектурный стиль для API', 'Язык программирования', 'Фреймворк'], correct: 1, explanation: 'REST — архитектурный стиль для создания веб-API с использованием HTTP методов' },
    { q: 'Что такое Git?', options: ['Язык программирования', 'Система контроля версий', 'Операционная система', 'База данных'], correct: 1, explanation: 'Git — распределённая система контроля версий для отслеживания изменений в коде' },
    { q: 'Что такое Agile?', options: ['Язык программирования', 'Методология разработки', 'Инструмент тестирования', 'Система безопасности'], correct: 1, explanation: 'Agile — гибкая методология разработки с итеративным подходом' },
  ],
};

// ==================== КОМПОНЕНТЫ ====================

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, skills, roadmap, test, results
  const [specialty, setSpecialty] = useState('');
  const [skills, setSkills] = useState([]);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);
  const [generatedTests, setGeneratedTests] = useState([]);
  const [currentTestIndex, setCurrentTestIndex] = useState(0);
  const [testAnswers, setTestAnswers] = useState({});
  const [testResults, setTestResults] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const roadmapRef = useRef(null);
  const testRef = useRef(null);
  const resultsRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const getSkillsForSpecialty = (spec) => {
    if (!spec) return ALL_SKILLS;
    const lower = spec.toLowerCase();
    for (const [key, skillList] of Object.entries(SKILLS_BY_SPECIALTY)) {
      if (lower.includes(key)) return skillList;
    }
    return ALL_SKILLS;
  };

  const generateRoadmap = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const specKey = Object.keys(SKILLS_BY_SPECIALTY).find(key =>
        specialty.toLowerCase().includes(key)
      ) || 'default';

      const roadmap = ROADMAPS[specKey] || ROADMAPS['frontend'];

      const skillGaps = skills
        .filter(s => s.level < 5)
        .map(s => ({
          name: s.name,
          currentLevel: s.level,
          requiredLevel: Math.min(s.level + 2, 7),
          priority: s.level < 3 ? 'high' : s.level < 5 ? 'medium' : 'low',
        }));

      // Добавляем навыки из roadmap которых нет у пользователя
      roadmap.skills.forEach(skill => {
        if (!skills.find(s => s.name === skill)) {
          skillGaps.push({
            name: skill,
            currentLevel: 0,
            requiredLevel: 5,
            priority: 'high',
          });
        }
      });

      setGeneratedRoadmap({
        ...roadmap,
        skillGaps,
      });
      setIsGenerating(false);
      setTimeout(() => scrollTo(roadmapRef), 100);
    }, 1500);
  };

  const generateTests = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const tests = skills.map(skill => {
        const skillTests = TESTS[skill.name] || TESTS['default'];
        const randomTest = skillTests[Math.floor(Math.random() * skillTests.length)];
        return {
          skill: skill.name,
          ...randomTest,
        };
      });
      setGeneratedTests(tests);
      setCurrentTestIndex(0);
      setTestAnswers({});
      setIsGenerating(false);
      setTimeout(() => scrollTo(testRef), 100);
    }, 1500);
  };

  const submitTests = () => {
    const results = generatedTests.map((test, index) => ({
      ...test,
      userAnswer: testAnswers[index],
      isCorrect: testAnswers[index] === test.correct,
    }));

    const correctCount = results.filter(r => r.isCorrect).length;
    const score = Math.round((correctCount / results.length) * 100);

    setTestResults({ results, score, correctCount, total: results.length });
    setTimeout(() => scrollTo(resultsRef), 100);
  };

  const resetAll = () => {
    setCurrentView('home');
    setSpecialty('');
    setSkills([]);
    setGeneratedRoadmap(null);
    setGeneratedTests([]);
    setTestResults(null);
    setCurrentTestIndex(0);
    setTestAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-content">
          <h1 className="logo" onClick={resetAll} style={{ cursor: 'pointer' }}>SKILLPATH</h1>
          <div className="nav-links">
            {generatedRoadmap && (
              <button className="nav-link" onClick={() => scrollTo(roadmapRef)}>Дорожная карта</button>
            )}
            {generatedTests.length > 0 && (
              <button className="nav-link" onClick={() => scrollTo(testRef)}>Тестирование</button>
            )}
            {testResults && (
              <button className="nav-link" onClick={() => scrollTo(resultsRef)}>Результаты</button>
            )}
          </div>
        </div>
      </nav>

      <div className="container">
        {/* HERO */}
        <section className="hero">
          <p className="label">AI-помощник в обучении</p>
          <h1 className="hero-title">
            Учись умнее.<br />
            <span style={{ color: 'var(--accent)' }}>Не сложнее.</span>
          </h1>
          <p className="subtitle">
            Выберите специальность, оцените свои навыки, получите персональную дорожную карту и пройдите проверку знаний.
          </p>
        </section>

        {/* HOW IT WORKS */}
        <section className="bento-grid mb-lg">
          <div className="bento-item large">
            <div className="bento-content">
              <div className="bento-icon">📊</div>
              <h3 className="card-title">1. Оцените свои навыки</h3>
              <p className="text-secondary">
                Выберите специальность и оцените свой уровень по 7-балльной шкале.
              </p>
            </div>
          </div>
          <div className="bento-item">
            <div className="bento-content">
              <div className="bento-icon">🗺️</div>
              <h4 className="card-subtitle">2. Дорожная карта</h4>
              <p className="text-secondary small">Персональный путь обучения с ресурсами</p>
            </div>
          </div>
          <div className="bento-item">
            <div className="bento-content">
              <div className="bento-icon">🧪</div>
              <h4 className="card-subtitle">3. Проверка знаний</h4>
              <p className="text-secondary small">Тесты для каждого навыка</p>
            </div>
          </div>
          <div className="bento-item">
            <div className="bento-content">
              <div className="bento-icon">📈</div>
              <h4 className="card-subtitle">4. Результаты</h4>
              <p className="text-secondary small">Подробный разбор с объяснениями</p>
            </div>
          </div>
          <div className="bento-item wide">
            <div className="bento-content">
              <h3 className="card-title">✨ Почему это работает</h3>
              <div className="stats-grid">
                <div><p className="stat-number">20+</p><p className="text-secondary small">Специальностей</p></div>
                <div><p className="stat-number">100+</p><p className="text-secondary small">Навыков</p></div>
                <div><p className="stat-number">7</p><p className="text-secondary small">Балльная шкала</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* STEP 1: SPECIALTY */}
        {!specialty ? (
          <section className="card center">
            <h2 className="card-title">Готовы начать?</h2>
            <p className="text-secondary mb-md">Выберите вашу специальность</p>
            <div className="specialty-grid">
              {SPECIALTIES.map((spec) => (
                <button
                  key={spec}
                  className="specialty-btn"
                  onClick={() => {
                    setSpecialty(spec);
                    setTimeout(() => {
                      document.querySelector('.skills-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  {spec}
                </button>
              ))}
            </div>
          </section>
        ) : (
          <>
            {/* STEP 2: SKILLS */}
            <section className="skills-section">
              <div className="card">
                <div className="flex-between mb-md">
                  <div>
                    <p className="label">Выбрана специальность</p>
                    <h2 className="card-title">{specialty}</h2>
                  </div>
                  <button className="btn-ghost" onClick={() => setSpecialty('')}>Сменить</button>
                </div>

                <div className="scale-info mb-md">
                  <p className="text-secondary small">
                    📊 0 = Не знаю · 1-2 = Начинающий · 3-4 = Средний · 5-6 = Продвинутый · 7 = Эксперт
                  </p>
                </div>

                <div className="skills-list">
                  {skills.map((skill, index) => (
                    <div key={index} className="skill-card">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <button className="btn-remove" onClick={() => setSkills(skills.filter((_, i) => i !== index))}>×</button>
                      </div>
                      <div className="skill-level-wrapper">
                        <input
                          type="range"
                          min="0"
                          max="7"
                          value={skill.level}
                          onChange={(e) => {
                            const updated = [...skills];
                            updated[index].level = parseInt(e.target.value);
                            setSkills(updated);
                          }}
                          className="skill-slider"
                        />
                        <span className="skill-level-label">{skill.level}/7</span>
                      </div>
                      <div className="level-dots">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((level) => (
                          <span key={level} className={`dot ${skill.level >= level ? 'active' : ''}`} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="skill-suggestions">
                  <p className="label">Добавить навык</p>
                  <div className="suggestions-grid">
                    {getSkillsForSpecialty(specialty)
                      .filter(s => !skills.find(sk => sk.name === s))
                      .slice(0, 12)
                      .map((skillName) => (
                        <button
                          key={skillName}
                          className="suggestion-btn"
                          onClick={() => setSkills([...skills, { name: skillName, level: 4 }])}
                        >
                          + {skillName}
                        </button>
                      ))}
                  </div>
                </div>

                {skills.length > 0 && (
                  <button
                    className="btn-primary btn-large w-full mt-md"
                    onClick={generateRoadmap}
                    disabled={isGenerating}
                  >
                    {isGenerating ? '⏳ Создание...' : '🚀 Создать дорожную карту'}
                  </button>
                )}
              </div>
            </section>

            {/* ROADMAP */}
            {generatedRoadmap && (
              <section ref={roadmapRef} className="roadmap-section">
                <div className="card">
                  <div className="flex-between mb-md">
                    <div>
                      <p className="label">Дорожная карта</p>
                      <h2 className="card-title">{generatedRoadmap.name}</h2>
                      <p className="text-secondary small">{generatedRoadmap.description}</p>
                    </div>
                  </div>

                  <div className="mb-lg">
                    <p className="label">Пробелы в навыках</p>
                    <div className="gaps-grid">
                      {generatedRoadmap.skillGaps.map((gap, i) => (
                        <div key={i} className={`gap-card ${gap.priority}`}>
                          <div className="gap-header">
                            <span className="gap-name">{gap.name}</span>
                            <span className={`priority-badge ${gap.priority}`}>{gap.priority === 'high' ? '🔴' : gap.priority === 'medium' ? '🟡' : '🟢'}</span>
                          </div>
                          <div className="gap-levels">
                            <span className="gap-current">{gap.currentLevel}/7</span>
                            <span className="gap-arrow">→</span>
                            <span className="gap-required">{gap.requiredLevel}/7</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-lg">
                    <p className="label">Путь обучения</p>
                    {generatedRoadmap.learningPath.map((step, i) => (
                      <div key={i} className="learning-step">
                        <div className="step-header">
                          <span className="step-number">Шаг {step.step}</span>
                          <span className="step-weeks">{step.weeks} нед.</span>
                        </div>
                        <h3 className="step-skill">{step.skill}</h3>
                        <p className="step-desc">{step.desc}</p>
                        <div className="step-resources">
                          {step.resources.map((r, j) => (
                            <span key={j} className="resource-tag">{r}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="total-time-card">
                    <p className="label">Общее время обучения</p>
                    <p className="total-weeks">{generatedRoadmap.totalWeeks}</p>
                    <p className="text-secondary small">недель</p>
                  </div>

                  <div className="recommendations">
                    <p className="label">Рекомендации</p>
                    <div className="rec-list">
                      {generatedRoadmap.recommendations.map((rec, i) => (
                        <div key={i} className="rec-item">💡 {rec}</div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="btn-primary btn-large w-full mt-lg"
                    onClick={generateTests}
                    disabled={isGenerating}
                  >
                    {isGenerating ? '⏳ Создание...' : '🧪 Пройти проверку навыков'}
                  </button>
                </div>
              </section>
            )}

            {/* TESTS */}
            {generatedTests.length > 0 && (
              <section ref={testRef} className="test-section">
                <div className="card">
                  <div className="test-header">
                    <p className="label">Вопрос {currentTestIndex + 1} из {generatedTests.length}</p>
                    <h2 className="card-title">{generatedTests[currentTestIndex]?.skill}</h2>
                  </div>

                  <div className="progress-bar mb-md">
                    <div className="progress-fill" style={{ width: `${((currentTestIndex + 1) / generatedTests.length) * 100}%` }} />
                  </div>

                  <div className="question-card">
                    <h3 className="question-text">{generatedTests[currentTestIndex]?.q}</h3>
                    <div className="options-grid">
                      {generatedTests[currentTestIndex]?.options.map((opt, i) => (
                        <button
                          key={i}
                          className={`option-btn ${testAnswers[currentTestIndex] === i ? 'selected' : ''}`}
                          onClick={() => setTestAnswers({ ...testAnswers, [currentTestIndex]: i })}
                        >
                          <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-between">
                    <button
                      className="btn-secondary"
                      onClick={() => setCurrentTestIndex(Math.max(0, currentTestIndex - 1))}
                      disabled={currentTestIndex === 0}
                    >
                      ← Назад
                    </button>
                    {currentTestIndex < generatedTests.length - 1 ? (
                      <button className="btn-primary" onClick={() => setCurrentTestIndex(currentTestIndex + 1)}>
                        Далее →
                      </button>
                    ) : (
                      <button
                        className="btn-primary"
                        onClick={submitTests}
                        disabled={Object.keys(testAnswers).length < generatedTests.length}
                      >
                        Отправить все ответы
                      </button>
                    )}
                  </div>

                  <p className="text-center text-secondary small mt-md">
                    Отвечено: {Object.keys(testAnswers).length} / {generatedTests.length}
                  </p>
                </div>
              </section>
            )}

            {/* RESULTS */}
            {testResults && (
              <section ref={resultsRef} className="results-section">
                <div className="card center">
                  <p className="label">Проверка завершена</p>
                  <h2 className="card-title">Ваши результаты</h2>

                  <div className="score-circle" style={{ borderColor: testResults.score >= 80 ? 'var(--success)' : testResults.score >= 60 ? 'var(--warning)' : 'var(--error)' }}>
                    <p className="score-number" style={{ color: testResults.score >= 80 ? 'var(--success)' : testResults.score >= 60 ? 'var(--warning)' : 'var(--error)' }}>
                      {testResults.score}%
                    </p>
                  </div>

                  <p className="result-message">
                    {testResults.score >= 80 ? '🎉 Отлично! Навыки подтверждены' :
                     testResults.score >= 60 ? '👍 Хорошо, но есть куда расти' :
                     '📚 Рекомендуем изучить дорожную карту'}
                  </p>

                  <p className="text-secondary mb-lg">
                    Правильных ответов: {testResults.correctCount} из {testResults.total}
                  </p>

                  <div className="results-breakdown">
                    {testResults.results.map((result, i) => (
                      <div key={i} className={`result-card ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                        <div className="result-header">
                          <span className="result-icon">{result.isCorrect ? '✓' : '✗'}</span>
                          <span className="result-skill">{result.skill}</span>
                        </div>
                        <p className="result-question">{result.q}</p>
                        {!result.isCorrect && (
                          <div className="result-explanation">
                            <p className="label small">Объяснение</p>
                            <p className="text-secondary small">{result.explanation}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="grid-2 gap-md mt-lg">
                    <button className="btn-primary btn-large" onClick={resetAll}>
                      🔄 Начать заново
                    </button>
                    <button className="btn-secondary btn-large" onClick={() => scrollTo(roadmapRef)}>
                      📚 К дорожной карте
                    </button>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
