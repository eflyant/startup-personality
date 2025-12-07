const { useState } = React;

const PERSONALITIES = {
    unicorn: {
        emoji: '🦄',
        name: 'Accidental Unicorn',
        description: 'You move fast. Life somehow keeps up.',
        power: 'momentum',
        trap: 'impatience',
        vibe: '"Didn\'t overthink. Won. Easy."',
        overthink: {
            insight: 'You confuse speed with clarity — and somehow the universe keeps rewarding you.',
            life: 'You act first, understand later, and call it intuition.',
            notDo: 'Start another project before finishing the current one.'
        }
    },
    zombie: {
        emoji: '🧟',
        name: 'Zombie Mode',
        description: 'You function. Barely. But you do.',
        power: 'resilience',
        trap: 'emotional fatigue',
        vibe: '"Still alive. That counts."',
        overthink: {
            insight: 'You\'re running on discipline, not desire.',
            life: 'You survive things you forgot to quit.',
            notDo: 'Pretend that everything is totally fine.'
        }
    },
    overhyped: {
        emoji: '🔥',
        name: 'Overhyped Human',
        description: 'High energy. High expectations. Mixed results.',
        power: 'drive',
        trap: 'burnout',
        vibe: '"Nice fluff. Let\'s see the numbers."',
        overthink: {
            insight: 'You run on expectations more than on energy.',
            life: 'You promise a lot — mostly to yourself.',
            notDo: 'Tie your self-worth to the next big win.'
        }
    },
    chaos: {
        emoji: '🤹',
        name: 'Chaos-but-Genius',
        description: 'No stability. No plan. Somehow — progress.',
        power: 'adaptability',
        trap: 'self-sabotage',
        vibe: '"No system. Still works."',
        overthink: {
            insight: 'Your structure lives in other people\'s systems.',
            life: 'You create clarity through disorder.',
            notDo: 'Assume chaos will always save you.'
        }
    },
    grinder: {
        emoji: '🧯',
        name: 'Silent Grinder',
        description: 'You don\'t talk. You just do.',
        power: 'consistency',
        trap: 'invisibility',
        vibe: '"Not PR star, but very investable."',
        overthink: {
            insight: 'You trade visibility for stability.',
            life: 'You\'d rather be right than loud.',
            notDo: 'Wait forever before showing results.'
        }
    }
};

const QUESTIONS = [
    {
        text: 'When you get extra money, you…',
        answers: [
            { text: 'Instantly plan how to grow it', personality: 'unicorn' },
            { text: 'Finally relax for one evening', personality: 'grinder' },
            { text: 'Pretend it doesn\'t exist', personality: 'zombie' },
            { text: 'Spend it and feel weird about it later', personality: 'overhyped' }
        ]
    },
    {
        text: 'Your default state:',
        answers: [
            { text: 'Ambitious', personality: 'overhyped' },
            { text: 'Anxious', personality: 'chaos' },
            { text: 'Exhausted', personality: 'zombie' },
            { text: '"It is what it is"', personality: 'grinder' }
        ]
    },
    {
        text: 'How you make decisions:',
        answers: [
            { text: 'Fast', personality: 'unicorn' },
            { text: 'Carefully', personality: 'grinder' },
            { text: 'Emotionally', personality: 'chaos' },
            { text: 'After 17 tabs of research', personality: 'zombie' }
        ]
    },
    {
        text: 'Your relationship with work:',
        answers: [
            { text: 'It\'s my identity', personality: 'overhyped' },
            { text: 'It\'s my survival', personality: 'zombie' },
            { text: 'It\'s my playground', personality: 'unicorn' },
            { text: 'It\'s complicated', personality: 'chaos' }
        ]
    },
    {
        text: 'When things go wrong, you:',
        answers: [
            { text: 'Push harder', personality: 'unicorn' },
            { text: 'Freeze', personality: 'zombie' },
            { text: 'Joke about it', personality: 'chaos' },
            { text: 'Rebuild quietly', personality: 'grinder' }
        ]
    }
];

function App() {
    const [screen, setScreen] = useState('start');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [scores, setScores] = useState({
        unicorn: 0,
        zombie: 0,
        overhyped: 0,
        chaos: 0,
        grinder: 0
    });
    const [result, setResult] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const handleStart = () => {
        setScreen('question');
        setCurrentQuestion(0);
        setScores({
            unicorn: 0,
            zombie: 0,
            overhyped: 0,
            chaos: 0,
            grinder: 0
        });
    };

    const handleAnswer = (personality) => {
        const newScores = { ...scores };
        newScores[personality] += 1;
        setScores(newScores);

        if (currentQuestion < QUESTIONS.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResult(newScores);
        }
    };

    const calculateResult = (finalScores) => {
        const maxScore = Math.max(...Object.values(finalScores));
        const winners = Object.keys(finalScores).filter(
            key => finalScores[key] === maxScore
        );
        
        const winner = winners[Math.floor(Math.random() * winners.length)];
        setResult(winner);
        setScreen('result');
    };

    const handleRestart = () => {
        setScreen('start');
        setCurrentQuestion(0);
        setScores({
            unicorn: 0,
            zombie: 0,
            overhyped: 0,
            chaos: 0,
            grinder: 0
        });
        setResult(null);
    };

    const handleCopy = async () => {
        if (!result) return;
        
        const personality = PERSONALITIES[result];
        const text = `---
🚀 My Startup Personality Result:

${personality.emoji} ${personality.name}

Power: ${personality.power}
Trap: ${personality.trap}
Vibe: ${personality.vibe}

Apparently, this is who I am now.
---`;

        try {
            await navigator.clipboard.writeText(text);
            alert('Copied to clipboard! 📋');
        } catch (err) {
            console.error('Failed to copy:', err);
            alert('Failed to copy. Please try again.');
        }
    };

    const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

    return (
        <div className="container">
            {screen === 'start' && (
                <div className="start-screen">
                    <h1>Which Startup Personality Are You?</h1>
                    <p className="subtitle">Find out in 60 seconds. No pitch deck required.</p>
                    <button className="btn" onClick={handleStart}>
                        Start the test
                    </button>
                </div>
            )}

            {screen === 'question' && (
                <div className="question-screen">
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="question-card">
                        <div className="question-number">
                            Question {currentQuestion + 1} of {QUESTIONS.length}
                        </div>
                        <h2 className="question-text">{QUESTIONS[currentQuestion].text}</h2>
                        <div className="answer-options">
                            {QUESTIONS[currentQuestion].answers.map((answer, index) => (
                                <button
                                    key={index}
                                    className="answer-option"
                                    onClick={() => handleAnswer(answer.personality)}
                                >
                                    {answer.text}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {screen === 'result' && result && (
                <div className="result-screen">
                    <div className="result-card">
                        <span className="personality-emoji">{PERSONALITIES[result].emoji}</span>
                        <h2 className="personality-name">{PERSONALITIES[result].name}</h2>
                        <p className="personality-description">{PERSONALITIES[result].description}</p>
                        <div className="personality-details">
                            <div className="detail-item">
                                <span className="detail-label">Power:</span>
                                <span className="detail-value">{PERSONALITIES[result].power}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Trap:</span>
                                <span className="detail-value">{PERSONALITIES[result].trap}</span>
                            </div>
                        </div>
                        <div className="vibe-comment">
                            Vibe: {PERSONALITIES[result].vibe}
                        </div>
                    </div>
                    <div className="btn-group">
                        <button className="btn" onClick={handleRestart}>
                            🔁 Try again
                        </button>
                        <button className="btn btn-secondary" onClick={handleCopy}>
                            📋 Copy for Slack
                        </button>
                        <button className="btn btn-secondary" onClick={() => setShowModal(true)}>
                            🧠 Overthink your result
                        </button>
                    </div>
                </div>
            )}

            {showModal && result && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {PERSONALITIES[result].emoji} {PERSONALITIES[result].name} — Overthink Mode
                            </h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>
                                ×
                            </button>
                        </div>
                        <div className="modal-section">
                            <div className="modal-section-title">Deep Insight:</div>
                            <div className="modal-section-content">
                                {PERSONALITIES[result].overthink.insight}
                            </div>
                        </div>
                        <div className="modal-section">
                            <div className="modal-section-title">What this says about your life:</div>
                            <div className="modal-section-content">
                                {PERSONALITIES[result].overthink.life}
                            </div>
                        </div>
                        <div className="modal-section">
                            <div className="modal-section-title">What you should absolutely NOT do next:</div>
                            <div className="modal-section-content">
                                {PERSONALITIES[result].overthink.notDo}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));

