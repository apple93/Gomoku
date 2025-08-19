const boardDiv = document.getElementById("board");
const statusDiv = document.getElementById("status");
const resetBtn = document.getElementById("reset");

const SIZE = 15;
let board = [];
let currentTurn = "black"; // 黑先

function initBoard() {
  board = Array(SIZE).fill(null).map(()=>Array(SIZE).fill(""));
  renderBoard();
  currentTurn = "black";
  statusDiv.textContent = "黑子先手";
}

function renderBoard() {
  boardDiv.innerHTML = "";
  for (let r=0; r<SIZE; r++) {
    for (let c=0; c<SIZE; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      if (board[r][c] !== "") {
        cell.classList.add(board[r][c]);
      }
      cell.addEventListener("click", ()=> handleClick(r,c));
      boardDiv.appendChild(cell);
    }
  }
}

function handleClick(r,c) {
  if (board[r][c] !== "") return;
  board[r][c] = currentTurn;
  renderBoard();

  if (checkWin(r,c,currentTurn)) {
    statusDiv.textContent = `${currentTurn} 方獲勝！`;
    boardDiv.querySelectorAll(".cell").forEach(cell => cell.style.pointerEvents = "none");
    return;
  }

  currentTurn = currentTurn==="black" ? "white" : "black";
  statusDiv.textContent = `輪到 ${currentTurn} 方`;
}

function checkWin(r,c,color) {
  const directions = [[1,0],[0,1],[1,1],[1,-1]];
  for (const [dr,dc] of directions) {
    let count = 1;
    for (let i=1;i<5;i++){
      let nr=r+dr*i, nc=c+dc*i;
      if(nr<0||nr>=SIZE||nc<0||nc>=SIZE) break;
      if(board[nr][nc]===color) count++;
      else break;
    }
    for (let i=1;i<5;i++){
      let nr=r-dr*i, nc=c-dc*i;
      if(nr<0||nr>=SIZE||nc<0||nc>=SIZE) break;
      if(board[nr][nc]===color) count++;
      else break;
    }
    if(count>=5) return true;
  }
  return false;
}

resetBtn.addEventListener("click", initBoard);

// 初始化
initBoard();
