import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SkillInput from '../components/SkillInput';
import '../App.css';
import API_BASE_URL from '../config';

const API_URL = API_BASE_URL;

function HomePage({ specialty, setSpecialty, skills, setSkills, roadmap }) {
  const [availableSpecialties, setAvailableSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSpecialties();
  }, []);

  const fetchSpecialties = async () => {
    try {
      const response = await axios.get(`${API_URL}/roadmap/specialties`);
      const specs = response.data?.specialties?.specialties || [];
      setAvailableSpecialties(specs);
      console.log('Загружены специальности:', specs.length, 'штук');
    } catch (err) {
      console.error('Ошибка при загрузке специальностей:', err);
    }
  };

  const addSkill = () => {
    setSkills([...skills, { name: '', level: 4 }]);
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const updateSkill = (index, field, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index][field] = value;
    setSkills(updatedSkills);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!specialty) {
      setError('Пожалуйста, выберите специальность');
      return;
    }

    if (skills.length === 0) {
      setError('Добавьте хотя бы один навык');
      return;
    }

    setLoading(true);
    setError('');

    try {
      navigate('/roadmap');
    } catch (err) {
      setError('Не удалось продолжить. Попробуйте снова.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <p className="label" style={{ marginBottom: '1.5rem' }}>AI-помощник в обучении</p>
        <h1 className="hero-title" style={{ marginBottom: '2rem' }}>
          Учись умнее.<br />
          <span style={{ color: 'var(--accent)' }}>Не сложнее.</span>
        </h1>
        <p className="subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
          SkillPath анализирует ваши текущие навыкики, находит пробелы и создаёт персональную дорожную карту с AI-тестами для проверки знаний.
        </p>
      </div>

      {/* How It Works Section */}
      <div className="bento-grid" style={{ marginBottom: '4rem' }}>
        <div className="bento-item large">
          <div className="bento-content">
            <div className="bento-icon">📊</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.75rem' }}>
              1. Оцените свои навыки
            </h3>
            <p className="text-secondary">
              Выберите специальность и оцените свой уровень по 7-балльной шкале. 
              Умный выпадающий список подскажет подходящие навыки для вашей карьеры.
            </p>
          </div>
        </div>

        <div className="bento-item">
          <div className="bento-content">
            <div className="bento-icon">🤖</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.5rem' }}>
              2. AI создаёт
            </h4>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
              Qwen AI создаёт детальную дорожную карту на основе ваших пробелов и данных roadmap.sh.
            </p>
          </div>
        </div>

        <div className="bento-item">
          <div className="bento-content">
            <div className="bento-icon">🧪</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.5rem' }}>
              3. Проверка знаний
            </h4>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
              Пройдите AI-тесты, чтобы подтвердить свои навыки. Один практический вопрос на каждый навык.
            </p>
          </div>
        </div>

        <div className="bento-item">
          <div className="bento-content">
            <div className="bento-icon">📈</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.5rem' }}>
              4. Получите результат
            </h4>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
              Смотрите свой балл, подробный разбор и обновлённую дорожную карту.
            </p>
          </div>
        </div>

        <div className="bento-item wide">
          <div className="bento-content">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '1rem' }}>
              ✨ Почему это важно
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk', color: 'var(--accent)', marginBottom: '0.5rem' }}>40+</p>
                <p className="text-secondary" style={{ fontSize: '0.875rem' }}>IT-специальностей включая ML, AI, Web, Mobile, DevOps</p>
              </div>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk', color: 'var(--accent)', marginBottom: '0.5rem' }}>AI</p>
                <p className="text-secondary" style={{ fontSize: '0.875rem' }}>На базе Qwen 2.5 через OpenRouter (есть бесплатный тариф)</p>
              </div>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk', color: 'var(--accent)', marginBottom: '0.5rem' }}>✓</p>
                <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Официальные дорожные карты с roadmap.sh</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Using Section */}
      <div className="card" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {step === 1 && (
          <div className="text-center">
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Готовы начать?</h2>
            <p className="text-secondary mb-md">
              3 простых шага к персональной дорожной карте
            </p>
            <button 
              onClick={() => setStep(2)} 
              className="btn btn-primary btn-large"
            >
              Начать → Выберите специальность
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-md">
              <div>
                <p className="label">Шаг 1 из 3</p>
                <h2 className="section-title" style={{ fontSize: '1.75rem' }}>Выберите специальность</h2>
              </div>
              <button onClick={() => setStep(1)} className="btn btn-ghost">← Назад</button>
            </div>
            
            <p className="text-secondary mb-md">
              Выберите из 40+ IT-специальностей или введите свою
            </p>

            <input
              type="text"
              list="specialties-list"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="Например: Machine Learning Engineer, Frontend Developer..."
              className="input-field"
              style={{ marginBottom: '1.5rem' }}
            />
            <datalist id="specialties-list">
              {availableSpecialties.map((spec, index) => (
                <option key={index} value={spec} />
              ))}
            </datalist>

            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="btn btn-ghost">← Назад</button>
              <button 
                onClick={() => setStep(3)} 
                className="btn btn-primary"
                disabled={!specialty}
              >
                Далее: Добавить навыки →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between mb-md">
              <div>
                <p className="label">Шаг 2 из 3</p>
                <h2 className="section-title" style={{ fontSize: '1.75rem' }}>Оцените свои навыки</h2>
              </div>
              <button onClick={() => setStep(2)} className="btn btn-ghost">← Назад</button>
            </div>

            <p className="text-secondary mb-md">
              Специальность: <strong style={{ color: 'var(--text-primary)' }}>{specialty}</strong> — будьте честны, AI проверит!
            </p>
            
            <div style={{ 
              padding: '1rem',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '1rem'
            }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                📊 Шкала: 0 = Не знаю, 1-2 = Начинающий, 3-4 = Средний, 5-6 = Продвинутый, 7 = Эксперт
              </p>
            </div>
            
            <div style={{ maxHeight: '350px', overflowY: 'auto', marginBottom: '1rem' }}>
              {skills.map((skill, index) => (
                <SkillInput
                  key={index}
                  skill={skill}
                  index={index}
                  onUpdate={updateSkill}
                  onRemove={() => removeSkill(index)}
                  specialty={specialty}
                />
              ))}
            </div>

            <button type="button" onClick={addSkill} className="btn btn-ghost mb-md" style={{ width: '100%' }}>
              + Добавить ещё навык
            </button>

            {error && <div className="error">{error}</div>}

            <div className="flex justify-between">
              <button type="button" onClick={() => setStep(2)} className="btn btn-ghost">← Назад</button>
              <button 
                type="submit" 
                className="btn btn-primary btn-large"
                disabled={loading || skills.length === 0}
              >
                {loading ? 'Обработка...' : 'Создать дорожную карту 🚀'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default HomePage;
