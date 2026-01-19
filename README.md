# Tic-Tac-Toe Web Application

A modern, interactive Tic-Tac-Toe game built with HTML, CSS, and JavaScript. Features both Player vs Player and Player vs Computer modes with a clean, responsive design.

## Features

- **Two Game Modes:**
  - Player vs Player (PvP)
  - Player vs Computer (PvC) with intelligent AI

- **Interactive UI:**
  - Clean, modern design with smooth animations
  - Responsive layout for mobile and desktop
  - Visual feedback for moves and game states
  - Winning cells highlighting

- **Game Logic:**
  - Turn-based gameplay
  - Win condition detection (rows, columns, diagonals)
  - Draw scenario handling
  - Move validation (prevents overwriting cells)

- **Smart Computer AI:**
  - Attempts to win when possible
  - Blocks player winning moves
  - Strategic positioning (center, corners)
  - Fallback to random moves

## Files Structure

```
SCT_WD_3/
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # Game logic and interactions
└── README.md       # Project documentation
```

## How to Play

1. Open `index.html` in any modern web browser
2. Choose your game mode:
   - **Player vs Player**: Two players take turns on the same device
   - **Player vs Computer**: Play against an AI opponent
3. Click on any empty cell to make your move
4. First player to get three in a row (horizontally, vertically, or diagonally) wins
5. Click "New Game" to restart at any time

## Technical Implementation

- **HTML**: Semantic structure with game board grid and controls
- **CSS**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript**: ES6 class-based architecture with modular game logic

## Browser Compatibility

Works on all modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Mobile Support

Fully responsive design optimized for:
- Smartphones (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)

No external dependencies required - runs entirely in the browser!