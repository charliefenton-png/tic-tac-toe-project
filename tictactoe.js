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
    {
      name: playerOneName,
      token: "X",
    },
    {
      name: playerTwoName,
      token: "O",
    },
  ];

  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`);
  };

const playRound = (row, column) => {
  console.log(
    `Placing ${getActivePlayer().name}'s token at row ${row}, column ${column}...`
  );

  const moveMade = board.placeToken(row, column, getActivePlayer().token);
  if (!moveMade) return; // cell was taken, same player tries again
  


  /* check for a winner here */

  switchPlayerTurn();
  printNewRound();
};

  printNewRound();

  return {
    playRound,
    getActivePlayer,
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

    // Display player's turn
    playerTurnDiv.textContent = `${activePlayer.name}'s turn...`;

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

  // Initial render
  updateScreen();

  // We don't need to return anything from this module because everything is encapsulated inside this screen controller.
}

ScreenController();
