      function gameInterface() {
        document.querySelector(".app").innerHTML = `
        <h1 class="title">morpion</h1>

        <div class="result">
          <span class="playerO"
            >Player <i>&#9899;</i> <b class="player1_score"></b
          ></span>
          <span class="message"></span>
          <span class="playerX"
            >Player <i>&#10060;</i> <b class="player2_score"></b
          ></span>
        </div>

        <div id="gameBoard"></div>

        <div class="buttonOp">
          <button class="btn_reset" title="Restart game">Reset</button>
          <button class="btn_break" title="Break">Break</button>
        </div>
        `;
      }

      function morpionGame() {
        //---------DOM------------
        gameInterface();
      const player1 = document.querySelector(".player1_score");
      const player2 = document.querySelector(".player2_score");
      const message = document.querySelector(".message");
        //console.log("game play");
        
        //variable
        const game = {
          line: 15,
          column: 15,
          gameBoard: [],
          playerO: "&#9899;",
          playerX: "&#10060;",
          gameActive: true,
          alignToWin: 5
        };

        scorePlayerO = 0;
        scorePlayerX = 0;
        var currentPlayer = game.playerO;
        updateStatus(`First player ${currentPlayer}`);
        gameStart();

        function gameStart() {
          player1.textContent = scorePlayerO;
          player2.textContent = scorePlayerX;
          for (let row = 0; row < game.line; row++) {
            game.gameBoard[row] = [];
            for (let col = 0; col < game.column; col++) {
              game.gameBoard[row][col] = null;
              let div = document.createElement("div");
              div.id = row.toString() + "-" + col.toString();
              div.classList.add("box");
              div.addEventListener("click", handleCellClick);
              div.title = `How to Play :
*Click on an empty square to place your symbol.
*The first player who aligns 5 symbols horizontally, vertically or diagonally wins.
*Use "Reset" to reset the current board, and "Break" to take a break.
            `;
              document.querySelector("#gameBoard").appendChild(div);
            }
          }
        }

        
        function handleCellClick() {
          if (!game.gameActive) {
            return;
          }

          let coords = this.id.split("-");
          let x = parseInt(coords[0]);
          let y = parseInt(coords[1]);
          //console.log(`${x}:${y}`);

          if (game.gameBoard[x][y] != null) {
            return;
          }

          game.gameBoard[x][y] = currentPlayer;
          this.innerHTML = currentPlayer;

          if (currentPlayer == game.playerO) {
            currentPlayer = game.playerX;
          } else {
            currentPlayer = game.playerO;
          }

          updateStatus(`Next player ${currentPlayer}`);

          if (checkWin(x, y)) {
            game.gameActive = false;
            if (game.gameBoard[x][y] === game.playerO) {
              scorePlayerO++;
              player1.textContent = scorePlayerO;
              message.innerHTML = `Player ${game.playerO} win!`;
              messagePlayer(game.playerO);
              BcgWinner();
            } else {
              scorePlayerX++;
              player2.textContent = scorePlayerX;
              message.innerHTML = `Player ${game.playerX} win!`;
              messagePlayer(game.playerX);
              BcgWinner();
            }
            setTimeout(() => {
            nextpart();
          }, 2000);
            return;
          }

          if (checkDraw()) {
            game.gameActive = false;
            message.innerHTML = `It's a draw!`;
            messageDraw();
            setTimeout(() => {
              nextpart();
            }, 2000);
          }
        }

        function checkWin(ligne, column) {
          const directions = [
            { x: 1, y: 0 }, // horizontal
            { x: 0, y: 1 }, // vertical
            { x: 1, y: 1 }, // diagonal \
            { x: 1, y: -1 }, // diagonal /
          ];
          for (let dir of directions) {
            let count = 1;

            // Check in the positive direction
            let i = 1;
            while (true) {
              let newX = ligne + dir.x * i;
              let newY = column + dir.y * i;
              if (
                newX >= 0 &&
                newX < game.line &&
                newY >= 0 &&
                newY < game.column &&
                game.gameBoard[newX][newY] === game.gameBoard[ligne][column]
              ) {
                count++;
                i++;
              } else {
                break;
              }
            }

            // Check in the negative direction
            i = 1;
            while (true) {
              let newX = ligne - dir.x * i;
              let newY = column - dir.y * i;
              if (
                newX >= 0 &&
                newX < game.line &&
                newY >= 0 &&
                newY < game.column &&
                game.gameBoard[newX][newY] === game.gameBoard[ligne][column]
              ) {
                count++;
                i++;
              } else {
                break;
              }
            }

            if (count >= game.alignToWin) {
              return true;
            }
          }
          return false;
        }

        function checkDraw() {
          for (let row = 0; row < game.line; row++) {
            for (let col = 0; col < game.column; col++) {
              if (game.gameBoard[row][col] === null) {
                return false;
              }
            }
          }
          return true;
        }

        function nextpart() {
          // the game board for a new round
          game.gameBoard = Array(game.line)
            .fill()
            .map(() => Array(game.column).fill(null));
          game.gameActive = true;
          document.querySelectorAll(".box").forEach((cell) => {
            cell.innerHTML = "";
            cell.classList.remove("playerOWin", "playerXWin");
          });
          const playerRandom = [game.playerO, game.playerX];
          currentPlayer =
            playerRandom[Math.floor(Math.random() * playerRandom.length)];
          updateStatus(`First player ${currentPlayer}`);
        }

        function resetGame() {
          // Reset the game board and scores
          game.gameBoard = Array(game.line)
            .fill()
            .map(() => Array(game.column).fill(null));
          scorePlayerO = 0;
          scorePlayerX = 0;
          player1.textContent = scorePlayerO;
          player2.textContent = scorePlayerX;
          game.gameActive = true;
          document.querySelectorAll(".box").forEach((cell) => {
            cell.innerHTML = "";
            cell.classList.remove("playerOWin", "playerXWin");
          });
          const playerRandom = [game.playerO, game.playerX];
          currentPlayer =
            playerRandom[Math.floor(Math.random() * playerRandom.length)];
          updateStatus(`First player ${currentPlayer}`);
        }

        //function return msg
        function updateStatus(player) {
          return (message.innerHTML = player);
        }

        function messagePlayer(player) {
          const messageTitle = document.getElementById("messageTitle");
          const messageText = document.getElementById("messageText");
          messageTitle.textContent = "Congratulations!";
          messageText.innerHTML = `Player ${player} won the game!`;
          showMessage();
        }

        function messageDraw() {
          const messageTitle = document.getElementById("messageTitle");
          const messageText = document.getElementById("messageText");
          messageTitle.textContent = "It's a Draw!";
          messageText.innerHTML = `No player won this round.`;
          showMessage();
        }

        function messageClose() {
          document.querySelector(".messagePauseWin").classList.remove("show");
          document.querySelector(".overlay").classList.remove("show");
        }

        function showMessage() {
          document.querySelector(".messagePauseWin").classList.add("show");
          document.querySelector(".overlay").classList.add("show");
        }

        function breakGame() {
          const messageTitle = document.getElementById("messageTitle");
          const messageText = document.getElementById("messageText");
          messageTitle.textContent = "Break";
          messageText.innerHTML = `The game is paused. Click "Continue" to resume.<br>${game.playerO}:${scorePlayerO} - ${scorePlayerX}:${game.playerX}`;
          showMessage();
        }

        function BcgWinner() {
          for (let row = 0; row < game.line; row++) {
            for (let col = 0; col < game.column; col++) {
              //console.log("Add bcg winner");
              const cell = document.getElementById(`${row}-${col}`);
              if (game.gameBoard[row][col] === game.playerO) {
                cell.classList.add("playerOWin");
              } else if (game.gameBoard[row][col] === game.playerX) {
                cell.classList.add("playerXWin");
              }
            }
          }
        }

        //function click
        window.addEventListener("click", (e) => {
          e.stopPropagation();
          const clicked = e.target;

          if (clicked.classList.contains("btn_reset")) {
            resetGame();
          } else if (clicked.classList.contains("btn_break")) {
            breakGame();
          } else if (clicked.classList.contains("close")) {
            messageClose();
          }
        });
      }

      window.onload = function () {
        morpionGame();
      };