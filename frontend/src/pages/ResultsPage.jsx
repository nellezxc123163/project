import { useNavigate } from 'react-router-dom';
import '../App.css';

function ResultsPage({ testResults, roadmap }) {
  const navigate = useNavigate();

  if (!testResults) {
    return (
      <div className="container">
        <div className="card text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p className="label">Результаты теста</p>
          <h2 className="section-title">Результатов пока нет</h2>
          <p className="text-secondary mb-md">
            Сначала пройдите проверку навыков, чтобы увидеть результаты здесь.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            На главную
          </button>
        </div>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 60) return 'var(--warning)';
    return 'var(--error)';
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return 'Отлично! Ваши навыки подтверждены';
    if (score >= 60) return 'Хороший прогресс, есть куда расти';
    return 'Рекомендуем изучить дорожную карту внимательнее';
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <p className="label">Проверка завершена</p>
        <h2 className="section-title mb-md">Ваши результаты</h2>

        <div className="card text-center mb-md">
          <div style={{ 
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            border: `4px solid ${getScoreColor(testResults.score)}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem'
          }}>
            <div>
              <p style={{ 
                fontSize: '3rem', 
                fontWeight: 700, 
                fontFamily: 'Space Grotesk',
                color: getScoreColor(testResults.score),
                lineHeight: 1
              }}>
                {testResults.score}%
              </p>
            </div>
          </div>
          <h3 style={{ 
            fontSize: '1.5rem', 
            fontWeight: 700, 
            fontFamily: 'Space Grotesk',
            marginBottom: '0.5rem'
          }}>
            {getScoreMessage(testResults.score)}
          </h3>
          <p className="text-secondary">
            Правильных ответов: {testResults.correctAnswers} из {testResults.totalQuestions}
          </p>
        </div>

        <div className="mb-md">
          <p className="label">Подробный разбор</p>
          <div>
            {testResults.results.map((result, index) => (
              <div 
                key={index} 
                className="card mb-sm"
                style={{ 
                  borderLeft: `3px solid ${result.isCorrect ? 'var(--success)' : 'var(--error)'}`,
                  padding: '1.5rem'
                }}
              >
                <div className="flex items-center gap-sm mb-sm">
                  <span style={{ 
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    fontFamily: 'Space Grotesk',
                    color: result.isCorrect ? 'var(--success)' : 'var(--error)'
                  }}>
                    {result.isCorrect ? '✓' : '✗'}
                  </span>
                  <span className="badge">
                    {result.skill}
                  </span>
                </div>
                <p style={{ 
                  fontSize: '1rem',
                  fontWeight: 500,
                  marginBottom: '0.75rem'
                }}>
                  {result.question}
                </p>
                {!result.isCorrect && (
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    <p className="label" style={{ marginBottom: '0.5rem' }}>Объяснение</p>
                    <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                      {result.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {roadmap && (
          <div className="card mb-md">
            <div className="grid-2">
              <div>
                <p className="label">Итоги дорожной карты</p>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 700,
                  fontFamily: 'Space Grotesk',
                  marginBottom: '0.75rem'
                }}>
                  Найдено пробелов
                </h3>
                <p style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: 700, 
                  fontFamily: 'Space Grotesk',
                  color: 'var(--accent)',
                  lineHeight: 1
                }}>
                  {roadmap.skillGaps?.length || 0}
                </p>
              </div>
              <div>
                <p className="label">Расчётное время</p>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 700,
                  fontFamily: 'Space Grotesk',
                  marginBottom: '0.75rem'
                }}>
                  На изучение всего
                </h3>
                <p style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: 700, 
                  fontFamily: 'Space Grotesk',
                  color: 'var(--accent)',
                  lineHeight: 1
                }}>
                  {roadmap.totalEstimatedWeeks || '?'}
                </p>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>недель</p>
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <div className="grid-2" style={{ gap: '1rem' }}>
            <button 
              onClick={() => navigate('/')} 
              className="btn btn-primary btn-large"
            >
              🔄 Начать заново / Сменить специальность
            </button>
            <button 
              onClick={() => navigate('/roadmap')} 
              className="btn btn-secondary btn-large"
            >
              📚 Посмотреть дорожную карту
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
