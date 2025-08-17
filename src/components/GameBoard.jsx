const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

export default function GameBoard({ onSelectSquare, board, endGame }) {
    return <ol id="game-board">
        {board.map((row, rowIndex) => <li key={rowIndex}>
            <ol>
                {
                    row.map(
                        (playerSymbol, colIndex) => <li key={colIndex}>
                            <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={endGame || (playerSymbol != null)}>{playerSymbol}</button>
                        </li>
                    )
                }
            </ol>
        </li>
        )}
    </ol>
}