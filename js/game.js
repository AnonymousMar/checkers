function checkTheWinner(board){
    const whiteHasPieces = hasPieces(board, "white");
    const blackHasPieces = hasPieces(board,"black");

    if(!whiteHasPieces){
        showWinner("Black");
        return true;
    }
    if(!blackHasPieces){
        showWinner("White");
        return true;
    }
    return false;
}

function showWinner(winnerColor) {
    const modal = document.getElementById("winnerModal");
    const text = document.getElementById("winnerText");
    text.textContent = `${winnerColor} wins! Congratulations! 🎉`;
    modal.style.display = "flex";

}

function closeModal() {
    const modal = document.getElementById("winnerModal");
    modal.style.display = "none";
}