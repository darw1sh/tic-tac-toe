import "./Board.css";

function Square({ value, onSquareClick, className}) {
    return (
        <button className={className} onClick={onSquareClick} disabled={value !== null}>
            {value}
        </button>
    )
}

export default Square;