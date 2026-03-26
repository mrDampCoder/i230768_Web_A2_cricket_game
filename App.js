import React, { useState, useCallback } from 'react';
import CricketField from './components/CricketField';
import PowerBar from './components/PowerBar';
import Scoreboard from './components/Scoreboard';
import BattingControls from './components/BattingControls';
import GameOverModal from './components/GameOverModal';
import Commentary from './components/Commentary';
import './styles/App.css';

const AGGRESSIVE_PROBS = [
  { outcome: 'Wicket', probability: 0.40, color: '#d32f2f' },
  { outcome: '0',      probability: 0.10, color: '#1565c0' },
  { outcome: '1',      probability: 0.10, color: '#2e7d32' },
  { outcome: '2',      probability: 0.10, color: '#f9a825' },
  { outcome: '3',      probability: 0.05, color: '#6a1b9a' },
  { outcome: '4',      probability: 0.10, color: '#e65100' },
  { outcome: '6',      probability: 0.15, color: '#00838f' },
];

const DEFENSIVE_PROBS = [
  { outcome: 'Wicket', probability: 0.15, color: '#d32f2f' },
  { outcome: '0',      probability: 0.30, color: '#1565c0' },
  { outcome: '1',      probability: 0.25, color: '#2e7d32' },
  { outcome: '2',      probability: 0.15, color: '#f9a825' },
  { outcome: '3',      probability: 0.05, color: '#6a1b9a' },
  { outcome: '4',      probability: 0.07, color: '#e65100' },
  { outcome: '6',      probability: 0.03, color: '#00838f' },
];

const TOTAL_OVERS = 2;
const TOTAL_BALLS = TOTAL_OVERS * 6;
const MAX_WICKETS = 2;

const COMMENTARY = {
  'Wicket': [
    "BOWLED! The stumps are shattered! What a delivery!",
    "OUT! The batsman has to walk back. Huge wicket!",
    "GONE! Caught behind! The crowd goes wild!",
    "WICKET! That's a massive blow to the batting side!",
  ],
  '0': [
    "Dot ball. Good tight bowling, no run scored.",
    "Defended solidly. The batsman chooses caution.",
    "No run there. The bowler wins that battle.",
  ],
  '1': [
    "Pushed into the gap for a quick single!",
    "Smart cricket. One run added to the total.",
    "Tapped to mid-on, easy single taken.",
  ],
  '2': [
    "Driven through the covers! They come back for two!",
    "Good running between the wickets — two runs!",
    "Placed nicely into the gap, two runs taken.",
  ],
  '3': [
    "Beautiful shot! Three runs, great placement!",
    "Driven wide of mid-off, they scamper back for three!",
    "Superb running! Three added to the scoreboard.",
  ],
  '4': [
    "FOUR! Crashing through the boundary! Excellent shot!",
    "BOUNDARY! Pierces the field, races to the rope!",
    "FOUR! Timed to perfection, nobody stopping that!",
  ],
  '6': [
    "SIX! That's massive! Out of the ground!",
    "HUGE SIX! The ball sails over the boundary!",
    "MAXIMUM! What a shot! The crowd is on its feet!",
    "SIX! That's been launched into the stands!",
  ],
};

function getCommentary(outcome) {
  const messages = COMMENTARY[outcome] || ["Good delivery."];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getOutcomeFromPosition(position, probs) {
  let cumulative = 0;
  for (const segment of probs) {
    cumulative += segment.probability;
    if (position < cumulative) {
      return segment.outcome;
    }
  }
  return probs[probs.length - 1].outcome;
}

function App() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [ballsBowled, setBallsBowled] = useState(0);
  const [battingStyle, setBattingStyle] = useState('aggressive');
  const [gamePhase, setGamePhase] = useState('idle');
  const [lastOutcome, setLastOutcome] = useState(null);
  const [commentaryText, setCommentaryText] = useState('Select your batting style and play!');
  const [bestScore, setBestScore] = useState(0);

  const currentOvers = Math.floor(ballsBowled / 6);
  const currentBalls = ballsBowled % 6;
  const oversDisplay = `${currentOvers}.${currentBalls}`;
  const strikeRate = ballsBowled > 0 ? ((runs / ballsBowled) * 100).toFixed(2) : '0.00';
  const isGameOver = ballsBowled >= TOTAL_BALLS || wickets >= MAX_WICKETS;
  const currentProbs = battingStyle === 'aggressive' ? AGGRESSIVE_PROBS : DEFENSIVE_PROBS;

  const handlePlayShot = useCallback((sliderPos) => {
    if (isGameOver || gamePhase !== 'idle') return;

    const outcome = getOutcomeFromPosition(sliderPos, currentProbs);

    setGamePhase('bowling');

    setTimeout(() => {
      setGamePhase('batting');
      setLastOutcome(outcome);

      setTimeout(() => {
        const newBalls = ballsBowled + 1;
        let newRuns = runs;
        let newWickets = wickets;

        if (outcome === 'Wicket') {
          newWickets = wickets + 1;
        } else {
          newRuns = runs + parseInt(outcome);
        }

        setRuns(newRuns);
        setWickets(newWickets);
        setBallsBowled(newBalls);
        setCommentaryText(getCommentary(outcome));

        const gameEnded = newBalls >= TOTAL_BALLS || newWickets >= MAX_WICKETS;
        if (gameEnded) {
          setBestScore(prev => Math.max(prev, newRuns));
          setGamePhase('gameover');
        } else {
          setGamePhase('result');
          setTimeout(() => setGamePhase('idle'), 1200);
        }
      }, 800);
    }, 1000);
  }, [isGameOver, gamePhase, currentProbs, ballsBowled, runs, wickets]);

  const handleRestart = useCallback(() => {
    setRuns(0);
    setWickets(0);
    setBallsBowled(0);
    setBattingStyle('aggressive');
    setGamePhase('idle');
    setLastOutcome(null);
    setCommentaryText('Select your batting style and play!');
  }, []);

  const handleStyleChange = useCallback((style) => {
    if (gamePhase === 'idle' || gamePhase === 'result') {
      setBattingStyle(style);
    }
  }, [gamePhase]);

  return (
    <div className="app-container">
      <h1 className="game-title">2D CRICKET GAME</h1>

      <div className="game-layout">
        <div className="field-section">
          <CricketField
            gamePhase={gamePhase}
            lastOutcome={lastOutcome}
          />
          <Commentary text={commentaryText} outcome={lastOutcome} />
        </div>

        <div className="controls-section">
          <Scoreboard
            runs={runs}
            wickets={wickets}
            overs={oversDisplay}
            strikeRate={strikeRate}
            bestScore={bestScore}
            totalWickets={MAX_WICKETS}
          />

          <BattingControls
            battingStyle={battingStyle}
            onStyleChange={handleStyleChange}
            disabled={gamePhase !== 'idle'}
          />

          <PowerBar
            probabilities={currentProbs}
            onPlayShot={handlePlayShot}
            disabled={gamePhase !== 'idle' || isGameOver}
            battingStyle={battingStyle}
          />

          <button className="restart-btn" onClick={handleRestart}>
            🔄 Restart Game
          </button>
        </div>
      </div>

      {gamePhase === 'gameover' && (
        <GameOverModal
          runs={runs}
          wickets={wickets}
          overs={oversDisplay}
          strikeRate={strikeRate}
          onRestart={handleRestart}
          maxWickets={MAX_WICKETS}
          totalBalls={TOTAL_BALLS}
          ballsBowled={ballsBowled}
        />
      )}
    </div>
  );
}

export default App;
