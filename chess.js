// Chess Pieces Unicode
const pieces = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
};

// Initial board setup
let board = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

let currentPlayer = 'white';
let selectedSquare = null;
let validMoves = [];
let gameOver = false;
let winner = null;

// Get valid moves for a piece
function getValidMoves(row, col, piece, boardState) {
    const moves = [];
    const pieceType = piece.toLowerCase();
    const color = piece === piece.toUpperCase() ? 'white' : 'black';
    
    if (pieceType === 'p') {
        const direction = color === 'white' ? -1 : 1;
        const startRow = color === 'white' ? 6 : 1;
        
        if (row + direction >= 0 && row + direction < 8 && !boardState[row + direction][col]) {
            moves.push({ row: row + direction, col });
            if (row === startRow && !boardState[row + direction * 2][col]) {
                moves.push({ row: row + direction * 2, col });
            }
        }
        
        for (const dcol of [-1, 1]) {
            const newRow = row + direction;
            const newCol = col + dcol;
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                const target = boardState[newRow][newCol];
                if (target && (target === target.toUpperCase() ? 'white' : 'black') !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        }
    }
    else if (pieceType === 'n') {
        const offsets = [[-2,-1], [-2,1], [-1,-2], [-1,2], [1,-2], [1,2], [2,-1], [2,1]];
        for (const [dr, dc] of offsets) {
            const newRow = row + dr;
            const newCol = col + dc;
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                const target = boardState[newRow][newCol];
                if (!target || (target === target.toUpperCase() ? 'white' : 'black') !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        }
    }
    else if (pieceType === 'b') {
        const directions = [[-1,-1], [-1,1], [1,-1], [1,1]];
        for (const [dr, dc] of directions) {
            for (let i = 1; i <= 7; i++) {
                const newRow = row + dr * i;
                const newCol = col + dc * i;
                if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
                const target = boardState[newRow][newCol];
                if (!target) {
                    moves.push({ row: newRow, col: newCol });
                } else {
                    if ((target === target.toUpperCase() ? 'white' : 'black') !== color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }
            }
        }
    }
    else if (pieceType === 'r') {
        const directions = [[-1,0], [1,0], [0,-1], [0,1]];
        for (const [dr, dc] of directions) {
            for (let i = 1; i <= 7; i++) {
                const newRow = row + dr * i;
                const newCol = col + dc * i;
                if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
                const target = boardState[newRow][newCol];
                if (!target) {
                    moves.push({ row: newRow, col: newCol });
                } else {
                    if ((target === target.toUpperCase() ? 'white' : 'black') !== color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }
            }
        }
    }
    else if (pieceType === 'q') {
        const directions = [[-1,-1], [-1,0], [-1,1], [0,-1], [0,1], [1,-1], [1,0], [1,1]];
        for (const [dr, dc] of directions) {
            for (let i = 1; i <= 7; i++) {
                const newRow = row + dr * i;
                const newCol = col + dc * i;
                if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
                const target = boardState[newRow][newCol];
                if (!target) {
                    moves.push({ row: newRow, col: newCol });
                } else {
                    if ((target === target.toUpperCase() ? 'white' : 'black') !== color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }
            }
        }
    }
    else if (pieceType === 'k') {
        const offsets = [[-1,-1], [-1,0], [-1,1], [0,-1], [0,1], [1,-1], [1,0], [1,1]];
        for (const [dr, dc] of offsets) {
            const newRow = row + dr;
            const newCol = col + dc;
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                const target = boardState[newRow][newCol];
                if (!target || (target === target.toUpperCase() ? 'white' : 'black') !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        }
    }
    
    return moves;
}

function isSquareAttacked(row, col, color, boardState) {
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const piece = boardState[i][j];
            if (piece && (piece === piece.toUpperCase() ? 'white' : 'black') !== color) {
                const moves = getValidMoves(i, j, piece, boardState);
                if (moves.some(m => m.row === row && m.col === col)) {
                    return true;
                }
            }
        }
    }
    return false;
}

function findKing(color) {
    const targetKing = color === 'white' ? 'K' : 'k';
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            if (board[i][j] === targetKing) {
                return { row: i, col: j };
            }
        }
    }
    return { row: -1, col: -1 };
}

function isCheck(color) {
    const kingPos = findKing(color);
    return isSquareAttacked(kingPos.row, kingPos.col, color, board);
}

function hasAnyLegalMoves(color) {
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const piece = board[i][j];
            if (piece && (piece === piece.toUpperCase() ? 'white' : 'black') === color) {
                const moves = getValidMoves(i, j, piece, board);
                for (const move of moves) {
                    const targetPiece = board[move.row][move.col];
                    board[move.row][move.col] = piece;
                    board[i][j] = '';
                    const kingPos = findKing(color);
                    const safe = !isSquareAttacked(kingPos.row, kingPos.col, color, board);
                    board[i][j] = piece;
                    board[move.row][move.col] = targetPiece;
                    if (safe) return true;
                }
            }
        }
    }
    return false;
}

function isCheckmate(color) {
    return isCheck(color) && !hasAnyLegalMoves(color);
}

function isStalemate(color) {
    return !isCheck(color) && !hasAnyLegalMoves(color);
}

function makeMove(fromRow, fromCol, toRow, toCol) {
    const piece = board[fromRow][fromCol];
    const targetPiece = board[toRow][toCol];
    
    board[toRow][toCol] = piece;
    board[fromRow][fromCol] = '';
    
    let kingPos = findKing(currentPlayer);
    if (isSquareAttacked(kingPos.row, kingPos.col, currentPlayer, board)) {
        board[fromRow][fromCol] = piece;
        board[toRow][toCol] = targetPiece;
        return false;
    }
    
    if (isCheckmate(currentPlayer)) {
        gameOver = true;
        winner = currentPlayer === 'white' ? 'black' : 'white';
        updateStatus();
    } else if (isStalemate(currentPlayer)) {
        gameOver = true;
        winner = null;
        updateStatus();
    }
    
    return true;
}

function handleSquareClick(row, col) {
    if (gameOver) return;
    
    const piece = board[row][col];
    
    if (selectedSquare === null) {
        if (piece && (piece === piece.toUpperCase() ? 'white' : 'black') === currentPlayer) {
            selectedSquare = { row, col };
            validMoves = getValidMoves(row, col, piece, board);
            renderBoard();
        }
    } else {
        const isValid = validMoves.some(m => m.row === row && m.col === col);
        if (isValid) {
            const success = makeMove(selectedSquare.row, selectedSquare.col, row, col);
            if (success) {
                currentPlayer = currentPlayer === 'white' ? 'black' : 'white';
                selectedSquare = null;
                validMoves = [];
                renderBoard();
                updateTurnDisplay();
                updateStatus();
            } else {
                selectedSquare = null;
                validMoves = [];
                renderBoard();
            }
        } else {
            selectedSquare = null;
            validMoves = [];
            renderBoard();
        }
    }
}

function renderBoard() {
    const boardElement = document.getElementById('chessboard');
    boardElement.innerHTML = '';
    
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const piece = board[i][j];
            const pieceChar = piece ? pieces[piece] : '';
            const isLight = (i + j) % 2 === 0;
            const isSelected = selectedSquare && selectedSquare.row === i && selectedSquare.col === j;
            const isValidMove = validMoves.some(m => m.row === i && m.col === j);
            const isCapture = isValidMove && board[i][j] !== '';
            
            const square = document.createElement('div');
            square.className = `square ${isLight ? 'light' : 'dark'}`;
            if (isSelected) square.classList.add('selected');
            if (isValidMove) square.classList.add('valid-move');
            if (isCapture && isValidMove) square.classList.add('capture-move');
            square.textContent = pieceChar;
            square.onclick = () => handleSquareClick(i, j);
            boardElement.appendChild(square);
        }
    }
}

function updateTurnDisplay() {
    const turnDiv = document.getElementById('turnIndicator');
    turnDiv.innerHTML = `${currentPlayer === 'white' ? 'White' : 'Black'}'s Turn`;
    turnDiv.className = `turn-indicator turn-${currentPlayer}`;
}

function updateStatus() {
    const statusDiv = document.getElementById('status');
    if (gameOver) {
        if (winner) {
            statusDiv.innerHTML = `🏆 Game Over! ${winner === 'white' ? 'White' : 'Black'} wins! 🏆`;
            statusDiv.style.color = '#ffd700';
        } else {
            statusDiv.innerHTML = `♟️ Stalemate! Game is a draw. ♟️`;
            statusDiv.style.color = '#ffa500';
        }
    } else if (isCheck(currentPlayer)) {
        statusDiv.innerHTML = `⚠️ CHECK! ${currentPlayer === 'white' ? 'White' : 'Black'} King is in check! ⚠️`;
        statusDiv.classList.add('check');
    } else {
        statusDiv.innerHTML = '';
        statusDiv.classList.remove('check');
    }
}

function resetGame() {
    board = [
        ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
        ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
        ['', '', '', '', '', '', '', ''],
        ['', '', '', '', '', '', '', ''],
        ['', '', '', '', '', '', '', ''],
        ['', '', '', '', '', '', '', ''],
        ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
        ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
    ];
    currentPlayer = 'white';
    selectedSquare = null;
    validMoves = [];
    gameOver = false;
    winner = null;
    renderBoard();
    updateTurnDisplay();
    updateStatus();
}

// Initialize game
renderBoard();
updateTurnDisplay();
updateStatus();
