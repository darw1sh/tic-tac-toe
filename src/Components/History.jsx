function History({ history, currentMove, setCurrentMove, isXNext }) {


    return (
        <ol start={0}>
            {history.map((squares, index) => {
                if (index === currentMove) {
                    return <li key={index}><button disabled>{index === 0 ? "Current Board (Game Start)" : `Current Board Move #${index}`}</button></li>
                }
                return <li key={index}><button onClick={() => {
                    setCurrentMove(index);
                    // setIsXNext(true);
                    isXNext = index % 2 === 0 ? true : false;
                }}>{index === 0 ? "Go to game start" : `Go to move #${index}`}</button></li>
            })}
        </ol>
    )
}

export default History;