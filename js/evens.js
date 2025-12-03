let selectedPiece = null;
let currentPlayer = "white";
let mustContinueCapture = false;
document.querySelector(".new-game").addEventListener("click", newGameStart);

function isClickHere(board){
    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
         cell.addEventListener("click",(e) => {
            const targetCell = e.currentTarget;
            const x = parseInt(targetCell.dataset.x);
            const y = parseInt(targetCell.dataset.y);
        
            const piece = board[y][x];

             if(piece && piece.color === currentPlayer){
                selectPiece(cell);
                selectedPiece = {x, y};
    }

            const mustCapture = hasCapture(board,currentPlayer) ;

            if(piece && piece.color === currentPlayer && !mustContinueCapture){
                let  moves = valideMoves(board,x,y);
                let hasCapture = moves.some(m => m.capture);
                if(mustCapture && !hasCapture){
                    console.log("This checker can´t fight. You can´t choose it.")
                    return;
                }
                selectedPiece = {x,y};
                highLight(moves);
                return;
            }
           
             if(selectedPiece){
                let moves = valideMoves(board,selectedPiece.x,selectedPiece.y);

                if(mustCapture || mustContinueCapture){
                    moves = moves.filter(m => m.capture);
                }
                const isValidMove = moves.some(m => m.x === x && m.y === y);

                 if(isValidMove){
                      const move = moves.find(m => m.x === x && m.y === y);
                    
                      if(move.capture){
                        const cx = move.capture.x;
                        const cy = move.capture.y;
                        board[cy][cx] = null;
                    }
                    
                board[y][x] = board[selectedPiece.y][selectedPiece.x];
                board[selectedPiece.y][selectedPiece.x] = null;

                if(board[y][x].color === "white" && y === 0){
                    board[y][x].isKing = true;
                } else if(board[y][x].color === "black" && y === 7){
                    board[y][x].isKing = true;
                }

                selectedPiece = {x,y};

                const newMoves = valideMoves(board,x,y);
                const canCaptureAgain = newMoves.some(m => m.capture);

                if(canCaptureAgain && move.capture){
                    mustContinueCapture = true;
                    selectedPiece = {x,y}; 
                    highLight(newMoves.filter(m => m.capture));

                     drawBoard(board,selectedPiece);

                    console.log("Continue to fight!");

                } else{
                    mustContinueCapture = false;
                    selectedPiece = null;
                    highLight([]);

                    currentPlayer = currentPlayer === "white" ? "black" : "white";
                    updateTurnDisplay();
                }
               
                drawBoard(board, selectedPiece);
                checkTheWinner(board);

                if (mustContinueCapture) {
                     highLight(newMoves.filter(m => m.capture));
                    }
                isClickHere(board);
            }
        }
         });
    });
   
}
function newGameStart(){
    selectedPiece = null;
    currentPlayer = "white";
    mustContinueCapture = false;
    const board = Array(8)
.fill(null)
.map(() => Array(8).fill(null));

for(let y = 0; y < 8; y++){
    for(let x = 0; x <8 ;x++){
        let isDark = (x + y) % 2 !== 0;
        if(isDark && y < 3){
            board[y][x] = {color: "black"}; 
        } else if(isDark && y > 4){
            board[y][x] = {color: "white"};
        }
    }
}

    drawBoard(board,selectedPiece);
    isClickHere(board);
    console.log("New game started!");
}

function updateTurnDisplay() {
    const turnEl = document.getElementById("current-turn");
    turnEl.textContent = currentPlayer === "white" ? "White" : "Black";
}

isClickHere(board);