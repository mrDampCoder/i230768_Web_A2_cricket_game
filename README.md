# 2D Cricket Web Application

A single-player 2D cricket batting game built with **React**, **HTML/CSS**, **JavaScript**, and **SVG-based rendering**.

## CS-4032: Web Programming — Assignment #02

**Student:** Mirza  
**Roll Number:** 23i-0768  
**Section:** C

---

## Features

- **Probability-Based Power Bar**: Each outcome (Wicket, 0, 1, 2, 3, 4, 6) has an assigned probability. The power bar is divided into proportional colored segments.
- **Moving Slider**: A slider continuously oscillates across the power bar. The player clicks "Play Shot" and the slider's position determines the outcome — no randomness involved.
- **Two Batting Styles**:
  - **Aggressive**: Higher wicket probability (40%), higher boundary chance (4s: 10%, 6s: 15%)
  - **Defensive**: Lower wicket probability (15%), lower boundary chance (4s: 7%, 6s: 3%)
- **Bowling Animation**: Ball visibly travels from bowler to batsman before each shot.
- **Batting Animation**: Bat swing animation triggered on shot.
- **Dynamic Scoreboard**: Runs, wickets, overs, strike rate, and best score updated in real-time.
- **Game Over Screen**: Displays final stats and performance rating.
- **Dynamic Commentary (Bonus)**: Multiple hardcoded commentary messages per outcome, randomly selected after each ball.
- **Mobile Responsive**: Layout stacks vertically on smaller screens.

## Game Rules

- **Total Overs**: 2 (12 balls)
- **Total Wickets**: 2
- Game ends when overs finish or all wickets are lost.

## Probability Distributions

### Aggressive Style
| Outcome | Probability |
|---------|-------------|
| Wicket  | 0.40        |
| 0 Runs  | 0.10        |
| 1 Run   | 0.10        |
| 2 Runs  | 0.10        |
| 3 Runs  | 0.05        |
| 4 Runs  | 0.10        |
| 6 Runs  | 0.15        |
| **Total** | **1.00**  |

### Defensive Style
| Outcome | Probability |
|---------|-------------|
| Wicket  | 0.15        |
| 0 Runs  | 0.30        |
| 1 Run   | 0.25        |
| 2 Runs  | 0.15        |
| 3 Runs  | 0.05        |
| 4 Runs  | 0.07        |
| 6 Runs  | 0.03        |
| **Total** | **1.00**  |

## How to Run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
cricket-game/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BattingControls.js    # Aggressive/Defensive style selector
│   │   ├── Commentary.js         # Dynamic commentary display (Bonus)
│   │   ├── CricketField.js       # SVG cricket ground with animations
│   │   ├── GameOverModal.js      # Game over screen with stats
│   │   ├── PowerBar.js           # Probability bar with moving slider
│   │   └── Scoreboard.js         # Live score display
│   ├── styles/
│   │   ├── App.css
│   │   ├── BattingControls.css
│   │   ├── Commentary.css
│   │   ├── CricketField.css      # Bowling & batting animations
│   │   ├── GameOverModal.css
│   │   ├── PowerBar.css
│   │   ├── Scoreboard.css
│   │   └── index.css
│   ├── App.js                    # Main game controller & state
│   └── index.js                  # Entry point
├── package.json
└── README.md
```

## Technologies Used

- React 18
- HTML5 / CSS3
- JavaScript (ES6+)
- SVG for 2D graphics and animations
- CSS Keyframe Animations
