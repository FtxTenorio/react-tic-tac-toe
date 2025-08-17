import { useState } from "react"

export default function Player({ initialName, symbol, isActive, onNameChange }) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName)

    const handleEditClick = () => {
        setIsEditing((editing) => !editing)

        if(isEditing) {
            onNameChange(symbol, playerName);
        }
    }

    const handlePlayerName = (event) => {
        setPlayerName(event.target.value)
    }

    let editablePlayerName = <span className="player-name">{playerName}</span>;
    let btnCaption = 'Edit';

    if (isEditing) {
        editablePlayerName = <input type="text" required value={playerName} onChange={handlePlayerName}></input>;
        btnCaption = 'Save';
    }

    return <li className={isActive ? 'active' : undefined}>
        <span className="player">
            {
                editablePlayerName
            }
            <span className="player-symbol">{symbol}</span>
            <button onClick={handleEditClick}>{btnCaption}</button>
        </span>
    </li>
}