import React, { useState } from 'react'
import { Shuffle, Undo2 } from 'lucide-react'

import { complete, opening, shuffle, solved, swap, neighbors } from '../puzzle.js'

export default function Puzzle() {
    const [history, setHistory] = useState([opening])
    const board = history[history.length - 1]
    const blank = board.indexOf(0)
    const won = solved(board)
    function move(i) {
        if (!won && neighbors(blank).includes(i)) setHistory([...history, swap(board, i, blank)])
    }
    function keyDown(event) {
        const offset = { ArrowUp: 4, ArrowDown: -4, ArrowRight: -1, ArrowLeft: 1 }[event.key]
        if (offset) {
            event.preventDefault()
            move(blank + offset)
        }
    }
    return (
        <div className="game">
            <div
                className="gameGrid"
                role="group"
                aria-label="Slide tiles with the arrow keys or select one next to the gap"
                onKeyDown={keyDown}
            >
                {complete.slice(0, 15).map((n) => {
                    const i = board.indexOf(n)
                    return (
                        <button
                            key={n}
                            aria-label={'Tile ' + n}
                            aria-disabled={won || !neighbors(blank).includes(i)}
                            style={{
                                transform:
                                    'translate(' + (i % 4) * 100 + '%, ' + Math.floor(i / 4) * 100 + '%)',
                            }}
                            onClick={() => move(i)}
                        >
                            <span>{n}</span>
                        </button>
                    )
                })}
            </div>
            <div className="gameTools">
                <span role="status">
                    {won ? 'Solved in ' : ''}
                    {history.length - 1} {history.length === 2 ? 'move' : 'moves'}
                </span>
                <button
                    aria-label="Undo last move"
                    title="Undo"
                    disabled={history.length === 1}
                    onClick={() => setHistory(history.slice(0, -1))}
                >
                    <Undo2 />
                </button>
                <button title="Shuffle" aria-label="Shuffle tiles" onClick={() => setHistory([shuffle()])}>
                    <Shuffle />
                </button>
            </div>
        </div>
    )
}
