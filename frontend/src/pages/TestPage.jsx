import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';
import API_BASE_URL from '../config';

const API_URL = API_BASE_URL;

function TestPage({ specialty, skills, tests, setTests, setTestResults }) {
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const navigate = useNavigate();

  const generateTests = async () => {
    if (!specialty || skills.length === 0) {
      setError('Сначала выберите специальность и добавьте навыки');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Generating tests for:', specialty, skills);
      const response = await axios.post(`${API_URL}/tests/generate`, {
        specialty,
        skills,
      });
      console.log('Tests response:', response.data);

      setTests(response.data.tests);
    } catch (err) {
      console.error('Test generation error:', err);
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Неизвестная ошибка';
      setError(`Не удалось создать тесты: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setAnswers({ ...answers, [questionIndex]: answerIndex });
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < tests.length) {
      setError('Пожалуйста, ответьте на все вопросы перед отправкой');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const answersArray = tests.map((_, index) => answers[index] || 0);
      
      const response = await axios.post(`${API_URL}/tests/validate`, {
        tests,
        answers: answersArray,
      });

      setTestResults(response.data);
      navigate('/results');
    } catch (err) {
      setError('Не удалось отправить тесты. Попробуйте снова.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeSpecialty = () => {
    navigate('/');
  };

  if (!tests || tests.length === 0) {
    return (
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p className="label">Проверка навыков</p>
          <h2 className="section-title">Проверьте свои знания</h2>
          <p className="text-secondary mb-md">
            Проверьте свои навыки в {specialty} с помощью практических вопросов от AI
          </p>
          
          <div className="card text-center">
            <button 
              onClick={generateTests} 
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? 'Создание тестов...' : 'Создать вопросы'}
            </button>

            {error && <div className="error" style={{ marginTop: '1rem' }}>{error}</div>}
            
            <div className="mt-md">
              <button onClick={handleChangeSpecialty} className="btn btn-ghost">
                ← Сменить специальность
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentTest = tests[currentQuestion];
  const progress = ((currentQuestion + 1) / tests.length) * 100;

  return (
    <div className="container">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="flex items-center justify-between mb-md">
          <div>
            <p className="label">Вопрос {currentQuestion + 1} из {tests.length}</p>
            <h2 className="section-title" style={{ fontSize: '1.5rem' }}>
              {currentTest.skill}
            </h2>
          </div>
          <span className={`badge ${currentTest.difficulty}`}>
            {currentTest.difficulty}
          </span>
        </div>

        <div className="progress-bar mb-md">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="card mb-md">
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 600, 
            lineHeight: 1.5,
            marginBottom: '2rem'
          }}>
            {currentTest.question}
          </h3>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {currentTest.options.map((option, index) => (
              <button
                key={index}
                className={`btn ${answers[currentQuestion] === index ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleAnswerSelect(currentQuestion, index)}
                style={{ 
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  padding: '1.25rem 1.5rem',
                  fontSize: '0.9rem',
                  minHeight: '60px'
                }}
              >
                <span style={{ 
                  marginRight: '1rem',
                  fontWeight: 700,
                  fontFamily: 'Space Grotesk'
                }}>
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            className="btn btn-secondary"
            disabled={currentQuestion === 0}
          >
            ← Предыдущий
          </button>
          
          {currentQuestion < tests.length - 1 ? (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="btn btn-primary"
            >
              Следующий →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="btn btn-primary"
              disabled={loading || Object.keys(answers).length < tests.length}
            >
              {loading ? 'Отправка...' : 'Отправить все ответы'}
            </button>
          )}
        </div>

        {error && <div className="error" style={{ marginTop: '1rem' }}>{error}</div>}

        <div className="text-center mt-md">
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
            Отвечено: {Object.keys(answers).length} / {tests.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TestPage;
