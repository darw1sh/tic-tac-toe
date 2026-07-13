import Board from "./Components/Board"
import History from "./Components/History";
import { useEffect, useState } from "react";

function calculateWinner(squares) {

    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {

        const line = lines[i]
        const [a, b, c] = line

        if (squares[a] &&
            squares[a] === squares[b] &&
            squares[a] === squares[c]
        ) {
            return { winner: squares[a], line: [a, b, c] };
        }

    }

    return null

}

function Game() {
    // const [squares, setSquares] = useState(Array(9).fill(null))
    // const [isXNext, setIsXNext] = useState(true)
    const [xScore, setXScore] = useState(0)
    const [oScore, setOScore] = useState(0)
    const [history, setHistory] = useState([
        Array(9).fill(null)
    ]);
    const [currentMove, setCurrentMove] = useState(0);
    let isXNext = (currentMove % 2 === 0 ? true : false);
    const currentSquares = history[currentMove];
    const winnerObject = calculateWinner(currentSquares);
    const winner = winnerObject? winnerObject.winner : null;
    const currentSquaresHasNull = currentSquares.includes(null);


    function resetBoard() {
        setHistory([
            Array(9).fill(null)
        ]);
        setCurrentMove(0);
        // setIsXNext(true);
        isXNext = true;
    }

    useEffect(() => {
        console.log("Effect triggered. Current value of dependency:", winner);
        if (winner) increaseWinnerScore(winner)
    }, [winner])

    function handleClick(index) {

        if (currentSquares[index] || winner) {
            return
        }
        const newSquares = [...currentSquares]
        if (isXNext) {
            newSquares[index] = "X"
        } else {
            newSquares[index] = "O"

        }

        const newHistory = history.slice(0, currentMove + 1)
        setHistory([...newHistory, newSquares])

        setCurrentMove(prev => prev + 1)
        isXNext = !isXNext
    }

    function increaseWinnerScore(Winner) {
        if (Winner) {
            if (Winner === "X") setXScore(prev => prev + 1)
            else setOScore(prev => prev + 1)
        }
    }

    return (
        <>
            <h4>
                X Score is: {xScore}
                <br></br>
                O Score is: {oScore}
            </h4>
            {winner ?
                <div >
                    <button onClick={() => resetBoard()}>Reset Board</button>
                    <div className="status">
                        Winner is: {winner}
                    </div>
                </div> : (currentSquaresHasNull? <div className="status">
                    Next Player's turn is: {isXNext ? "X" : "O"}
                </div> : <div className="status">Game is a tie!</div>)
            }
            <br></br>
            <Board
                squares={currentSquares}
                onSquareClick={handleClick}
                onWinner={winnerObject}
            />
            <History
                history={history}
                currentMove={currentMove}
                setCurrentMove={setCurrentMove}
                isXNext={isXNext}
            />
        </>
    )
}

export default Game;