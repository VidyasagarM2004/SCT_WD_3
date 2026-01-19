class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameMode = 'pvp'; // 'pvp' or 'pvc'
        this.gameActive = true;
        this.winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6] // diagonals
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.bindEvents();
        this.updateDisplay();
    }
    
    bindEvents() {
        // Cell clicks
        document.querySelectorAll('.cell').forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        // Mode buttons
        document.getElementById('pvp-btn').addEventListener('click', () => this.setGameMode('pvp'));
        document.getElementById('pvc-btn').addEventListener('click', () => this.setGameMode('pvc'));
        
        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => this.resetGame());
    }
    
    handleCellClick(e) {
        const index = parseInt(e.target.dataset.index);
        
        if (!this.gameActive || this.board[index] !== '') return;
        
        this.makeMove(index, this.currentPlayer);
        
        if (this.gameActive && this.gameMode === 'pvc' && this.currentPlayer === 'O') {
            setTimeout(() => this.computerMove(), 500);
        }
    }
    
    makeMove(index, player) {
        this.board[index] = player;
        this.updateCell(index, player);
        
        if (this.checkWinner()) {
            this.endGame(`Player ${player} Wins!`);
            this.highlightWinningCells();
        } else if (this.board.every(cell => cell !== '')) {
            this.endGame("It's a Draw!");
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateDisplay();
        }
    }
    
    computerMove() {
        if (!this.gameActive) return;
        
        const bestMove = this.getBestMove();
        this.makeMove(bestMove, 'O');
    }
    
    getBestMove() {
        // Try to win
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                if (this.checkWinner()) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }
        
        // Block player from winning
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'X';
                if (this.checkWinner()) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }
        
        // Take center if available
        if (this.board[4] === '') return 4;
        
        // Take corners
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(i => this.board[i] === '');
        if (availableCorners.length > 0) {
            return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        }
        
        // Take any available spot
        const availableMoves = this.board.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
        return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }
    
    checkWinner() {
        return this.winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c];
        });
    }
    
    highlightWinningCells() {
        this.winPatterns.forEach(pattern => {
            const [a, b, c] = pattern;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                [a, b, c].forEach(index => {
                    document.querySelector(`[data-index="${index}"]`).classList.add('winning');
                });
            }
        });
    }
    
    updateCell(index, player) {
        const cell = document.querySelector(`[data-index="${index}"]`);
        cell.textContent = player;
        cell.classList.add(player.toLowerCase());
    }
    
    updateDisplay() {
        const currentPlayerEl = document.getElementById('current-player');
        const gameStatusEl = document.getElementById('game-status');
        
        if (this.gameActive) {
            if (this.gameMode === 'pvc' && this.currentPlayer === 'O') {
                currentPlayerEl.textContent = "Computer's Turn";
            } else {
                currentPlayerEl.textContent = `Player ${this.currentPlayer}'s Turn`;
            }
            gameStatusEl.textContent = '';
        }
    }
    
    endGame(message) {
        this.gameActive = false;
        const gameStatusEl = document.getElementById('game-status');
        const currentPlayerEl = document.getElementById('current-player');
        
        currentPlayerEl.textContent = 'Game Over';
        gameStatusEl.textContent = message;
        
        if (message.includes('Wins')) {
            gameStatusEl.className = 'winner-announcement';
        } else {
            gameStatusEl.className = 'draw-announcement';
        }
        
        document.getElementById('game-board').classList.add('game-over');
    }
    
    setGameMode(mode) {
        this.gameMode = mode;
        
        // Update button states
        document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`${mode}-btn`).classList.add('active');
        
        this.resetGame();
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        // Clear board display
        document.querySelectorAll('.cell').forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
        });
        
        // Clear game over state
        document.getElementById('game-board').classList.remove('game-over');
        document.getElementById('game-status').textContent = '';
        document.getElementById('game-status').className = '';
        
        this.updateDisplay();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});