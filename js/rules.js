function valideMoves(board,x,y){
    const piece = board[y][x];
    if(!piece){
        return [];
    }

    let moveDir = [];
    let captureDir = [];

    if(piece.isKing){
        moveDir = [[1,1], [1,-1], [-1,1],[-1,-1]];
        captureDir = moveDir;
    } else{
        if(piece.color === "white"){
        moveDir = [[-1,-1],[-1,1]];
    } else if(piece.color === "black"){
        moveDir = [[1,-1],[1,1]];
    }else{
        console.warn("Unknown piece or color:", piece);
    }
       captureDir = [[1,1], [1,-1], [-1,1], [-1,-1]];
    }
      
    let moves = [];
    let captures = [];

    moveDir.forEach(([dy,dx]) => {
        if(piece.isKing){
            let step = 1;
            while(true){
                const nx = x + dx * step;
                const ny = y +dy * step;
                if(nx < 0 || nx >= 8 || ny < 0 || ny >= 8){
                    break;
                }if(board[ny][nx]){
                    break;
                }
                moves.push({x:nx, y:ny});
                step++;
            } 
        } else{
            const nx = x + dx;
            const ny = y + dy;
            
            if(nx >= 0 && nx < 8 && ny >= 0 && ny < 8 && !board[ny][nx]){
            moves.push({x: nx, y: ny});
        }
        }
        });
        captureDir.forEach(([dy, dx]) => {
            if(piece.isKing){
                let step = 1;
                let jumped = false;
                let jumpY, jumX;
                while(true){
                    const nx = x + dx * step;
                    const ny = y + dy * step;
                    if(nx < 0 || nx >= 8 || ny < 0 || ny >= 8){
                        break;
                    } if(!board[ny][nx]){
                        if(jumped){
                            captures.push({x:nx,y:ny,capture: {x: jumX,y:jumpY}});
                        }
                    } else if(board[ny][nx].color !== piece.color && !jumped){
                        jumped = true;
                        jumX = nx;
                        jumpY = ny;
                    } else{
                        break;
                    }
                    step++;
                }
            } else{
                 const midX = x + dx;
                 const midY = y + dy;
                 const landX = x + dx * 2;
                 const landY = y + dy * 2;

                 if(midX >= 0 && midX < 8 &&
                    midY >= 0 && midY < 8 &&
                    landX >= 0 && landX < 8 &&
                    landY >= 0 && landY < 8 &&
                    board[midY][midX] &&
                    board[midY][midX].color !== piece.color &&
                    !board[landY][landX]
        ){
            captures.push({
                x:landX,
                y: landY,
                capture:{x: midX, y: midY}
            });
        }
            }
       
        });
    return captures.length > 0 ? captures : moves;
} 

function hasCapture(board,color){
    for(let y = 0;y < 8; y++){
        for(let x = 0; x < 8; x++){
            const piece = board[y][x];
            if(piece && piece.color === color){
                const moves = valideMoves(board,x,y);
                if(moves.some(m => m.capture)){
                    return true;
                }
            }
        }
    }
    return false;
}

function hasPieces(board, color){
    return board.some(row =>
         row.some(cell => cell && cell.color === color));
}

function hasMove(board,color){
    for(let y = 0; y < 8;y++){
        for(let x = 0; x < 8;x++){
            const piece = board[y][x];
            if(piece && piece.color === color){
                const moves = valideMoves(board,x,y);
                if(moves.length > 0){
                    return true;
                }
            }
        }
    }
    return false;
}