import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';
import API_BASE_URL from '../config';

const API_URL = API_BASE_URL;

function RoadmapPage({ specialty, skills, roadmap, setRoadmap, setTests }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const generateRoadmap = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('Sending request to generate roadmap...');
      const response = await axios.post(`${API_URL}/roadmap/generate`, {
        specialty,
        skills,
      });
      console.log('Roadmap response:', response.data);

      setRoadmap(response.data.roadmap);
    } catch (err) {
      console.error('Roadmap generation error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Неизвестная ошибка';
      setError(`Не удалось создать дорожную карту: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleTakeTest = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/tests/generate`, {
        specialty,
        skills,
      });

      setTests(response.data.tests);
      navigate('/test');
    } catch (err) {
      setError('Не удалось создать тесты. Попробуйте снова.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeSpecialty = () => {
    navigate('/');
  };

  if (!roadmap) {
    return (
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p className="label">Генератор дорожной карты</p>
          <h2 className="section-title">Ваш путь обучения</h2>
          <p className="text-secondary mb-md">
            Специальность: <strong style={{ color: 'var(--text-primary)' }}>{specialty}</strong> · Добавлено навыков: {skills.length}
          </p>

          <div className="card text-center">
            <button 
              onClick={generateRoadmap} 
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? 'Создание...' : 'Создать дорожную карту с AI'}
            </button>

            {error && <div className="error" style={{ marginTop: '1rem' }}>{error}</div>}
            
            <div className="flex justify-between mt-md">
              <button onClick={handleChangeSpecialty} className="btn btn-ghost">
                ← Сменить специальность
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div className="flex items-center justify-between mb-md">
          <div>
            <p className="label">Ваша персональная дорожная карта</p>
            <h2 className="section-title">{roadmap.specialty || specialty}</h2>
          </div>
          <button onClick={handleChangeSpecialty} className="btn btn-ghost">
            Сменить
          </button>
        </div>

        {roadmap.skillGaps && roadmap.skillGaps.length > 0 && (
          <div className="card mb-md">
            <p className="label">Анализ пробелов в навыках</p>
            <div className="grid-3">
              {roadmap.skillGaps.map((gap, index) => (
                <div key={index} className="card" style={{ padding: '1.5rem' }}>
                  <div className="flex items-center justify-between mb-sm">
                    <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{gap.name}</h4>
                    <span className={`badge ${gap.priority}`}>{gap.priority}</span>
                  </div>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                    {gap.currentLevel}/7 → {gap.requiredLevel}/7
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {roadmap.learningPath && (
          <div className="card mb-md">
            <p className="label">Путь обучения</p>
            <div>
              {roadmap.learningPath.map((step, index) => (
                <div 
                  key={index} 
                  className="card" 
                  style={{ 
                    padding: '1.5rem', 
                    marginBottom: '1rem',
                    borderLeft: `3px solid var(--accent)`
                  }}
                >
                  <div className="flex items-center justify-between mb-sm">
                    <span style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: 600, 
                      color: 'var(--accent)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Шаг {step.step}
                    </span>
                    <span className="text-muted" style={{ fontSize: '0.875rem' }}>
                      {step.estimatedWeeks} нед.
                    </span>
                  </div>
                  <h3 style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: 700, 
                    fontFamily: 'Space Grotesk',
                    marginBottom: '0.5rem'
                  }}>
                    {step.skill}
                  </h3>
                  <p className="text-secondary" style={{ marginBottom: '1rem' }}>
                    {step.description}
                  </p>
                  {step.resources && step.resources.length > 0 && (
                    <div style={{ 
                      padding: '1rem', 
                      background: 'var(--bg-secondary)', 
                      borderRadius: 'var(--radius-sm)' 
                    }}>
                      <p className="label" style={{ marginBottom: '0.5rem' }}>Ресурсы</p>
                      <ul style={{ marginLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                        {step.resources.map((resource, i) => (
                          <li key={i} style={{ marginBottom: '0.25rem' }}>{resource}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {roadmap.totalEstimatedWeeks && (
          <div className="card mb-md text-center">
            <p className="label">Общее время обучения</p>
            <p style={{ 
              fontSize: '3rem', 
              fontWeight: 700, 
              fontFamily: 'Space Grotesk',
              color: 'var(--accent)'
            }}>
              {roadmap.totalEstimatedWeeks}
            </p>
            <p className="text-muted">недель для завершения</p>
          </div>
        )}

        {roadmap.recommendations && (
          <div className="card mb-md">
            <p className="label">Рекомендации</p>
            <div className="grid-2">
              {roadmap.recommendations.map((rec, index) => (
                <div key={index} style={{ 
                  padding: '1rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  <p style={{ fontSize: '0.875rem' }}>{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && <div className="error">{error}</div>}

        <div className="card text-center">
          <button 
            onClick={handleTakeTest} 
            className="btn btn-primary btn-large"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? 'Создание тестов...' : '🧪 Пройти проверку навыков'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoadmapPage;
