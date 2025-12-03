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

