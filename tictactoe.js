function Gameboard() {
  const rows = 3;
  const columns = 3;
  const board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;



  const printBoard = () => {
    const boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.getValue())
    );
    console.log(boardWithCellValues);
  };

const placeToken = (row, column, player) => {
  // Only place the token if the cell is empty
  if (board[row][column].getValue() !== "") return false;

  board[row][column].addToken(player);
  return true;
};

return { getBoard, placeToken, printBoard };

};

function Cell() {
  let value = "";

  const addToken = (player) => {
    value = player;
  };

  const getValue = () => value;

  return {
    addToken,
    getValue,
  };
}

function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const board = Gameboard();

  const players = [
    { name: playerOneName, token: "X" },
    { name: playerTwoName, token: "O" },
  ];

  let activePlayer = players[0];
  let winner = null;
  let isTie = false;

  const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;
  const getWinner = () => winner;
  const getIsTie = () => isTie;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`);
  };

  const getCellValues = () =>
    board.getBoard().flat().map((cell) => cell.getValue());

  const checkWin = () => {
    const cells = getCellValues();
    return winCombos.some((combo) =>
      ["XXX", "OOO"].includes(combo.map((i) => cells[i]).join(""))
    );
  };

  const checkTie = () => getCellValues().every((value) => value !== "");

  const playRound = (row, column) => {
    if (winner || isTie) return; // game is over, ignore clicks

    const moveMade = board.placeToken(row, column, getActivePlayer().token);
    if (!moveMade) return; // cell was taken, same player tries again

    if (checkWin()) {
      winner = getActivePlayer();
      board.printBoard();
      console.log(`${winner.name} wins!`);
      return;
    }

    if (checkTie()) {
      isTie = true;
      board.printBoard();
      console.log("It's a tie!");
      return;
    }

    switchPlayerTurn();
    printNewRound();
  };

  printNewRound();

  return {
    playRound,
    getActivePlayer,
    getWinner,
    getIsTie,
    getBoard: board.getBoard,
  };
}



function ScreenController() {
  const game = GameController();
  const playerTurnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");

  const updateScreen = () => {
    // clear the board
    boardDiv.textContent = "";

    // get the newest version of the board and player turn
    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();

    const winner = game.getWinner();

if (winner) {
  playerTurnDiv.textContent = `${winner.name} wins!`;
} else if (game.getIsTie()) {
  playerTurnDiv.textContent = "It's a tie!";
} else {
  playerTurnDiv.textContent = `${activePlayer.name}'s turn...`;
}

    // Render board squares
   board.forEach((row, rowIndex) => {
  row.forEach((cell, columnIndex) => {
    const cellButton = document.createElement("button");
    cellButton.classList.add("cell");
    cellButton.dataset.row = rowIndex;
    cellButton.dataset.column = columnIndex;
    cellButton.textContent = cell.getValue();
    boardDiv.appendChild(cellButton);
  });
});
  };

function clickHandlerBoard(e) {
  const selectedRow = e.target.dataset.row;
  const selectedColumn = e.target.dataset.column;
  if (selectedRow === undefined || selectedColumn === undefined) return;

  game.playRound(selectedRow, selectedColumn);
  updateScreen();
}
  boardDiv.addEventListener("click", clickHandlerBoard);

  updateScreen();
}   // closes ScreenController

ScreenController();

const restartButton = document.querySelector('.restart').addEventListener('click', function(){
  window.location.reload();
  return false;
});

/* The .flat() call turns the 3x3 grid into one array of 9 cells, 
which is why your 0-8 winCombos now line up with it. Once this works,
 a natural next step is a restart button that creates a fresh GameController() and re-renders. */