function drawBoard(board){
    const boardElement = document.getElementById("board");
    boardElement.innerHTML = "";

    for(let y = 0; y < 8; y++){
        for(let x = 0; x < 8; x++){
            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.x = x;
            cell.dataset.y = y;

            if((x + y) % 2 == 0){
                cell.classList.add("light");
            } else{
                cell.classList.add("dark");
            }

            const piece = board[y][x];
            if(piece){
                if(piece.isKing){
                    const pieceEl  = document.createElement("div");
                    pieceEl .classList.add("piece", piece.color);
                     if(piece.isKing){
                        pieceEl.classList.add("king"); 
                        }

                    if(selectedPiece && selectedPiece.x === x && selectedPiece.y === y){
                        pieceEl.classList.add("selected");
                    }
                    cell.appendChild(pieceEl );
                } else{
                    const pieceEl = document.createElement("div");
                pieceEl.classList.add("piece", piece.color);
                cell.appendChild(pieceEl);
                }
            }
            boardElement.appendChild(cell);
        }
    }
}

function highLight(moves){
    document.querySelectorAll(".cell.highlight").forEach(cell => {
        cell.classList.remove("highlight");
    });

    moves.forEach((move => {
       const cell = document.querySelector(`.cell[data-x='${move.x}'][data-y='${move.y}']`);
        if(cell){
            cell.classList.add("highlight");
        }
    }))
}
console.log(board);
drawBoard(board);


function highLight(moves){
    document.querySelectorAll(".cell.highlight").forEach(cell => {
        cell.classList.remove("highlight");
    });

    moves.forEach((move => {
       const cell = document.querySelector(`.cell[data-x='${move.x}'][data-y='${move.y}']`);
        if(cell){
            cell.classList.add("highlight");
        }
    }))
}
function selectPiece(cell) {
    document.querySelectorAll(".piece.selected").forEach(p => p.classList.remove("selected"));

    const pieceEl = cell.querySelector(".piece");
    if(pieceEl){
        pieceEl.classList.add("selected");
    }
}
console.log(board);
drawBoard(board);


