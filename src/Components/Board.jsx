import { useEffect, useState } from "react";
import Square from "./Square.jsx";
import "./Board.css";

function Board({
    squares,
    onSquareClick,
    onWinner
}) {
    return (
        <div className="game">
            <div className="board">
                {squares.map((value, index) => {
                    return <Square className={`${onWinner?.line?.includes(index) ? 'highlighted' : 'square'}`} value={value} key={index} onSquareClick={() => onSquareClick(index)} />
                })}
            </div>

        </div>
    )
}

export default Board;