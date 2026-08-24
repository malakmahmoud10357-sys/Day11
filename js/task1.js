var player1 = "Nada";
var player2 = "Malak";

if (player1 === player2) {
    console.log("It's a tie");
}
else if (
    (player1 === "Nada" && player2 === "Malak") ||
    (player1 === "Paper" && player2 === "Nada") ||
    (player1 === "Malak" && player2 === "Paper")
) {
    console.log("Player 1 wins");
}
else {
    console.log("Player 2 wins");
}