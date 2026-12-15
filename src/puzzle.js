export const complete = Array.from({ length: 16 }, (_, i) => (i + 1) % 16)
export const opening = [1, 2, 3, 4, 5, 6, 7, 8, 9, 14, 10, 12, 13, 0, 11, 15]
export function neighbors(i) {
    return [i - 4, i + 4, i % 4 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1].filter((x) => x >= 0 && x < 16)
}
export function swap(board, i, j) {
    const next = [...board]
    ;[next[i], next[j]] = [next[j], next[i]]
    return next
}
export const solved = (board) => board.every((n, i) => n === complete[i])

// A walk from the solved board keeps the permutation reachable.
export function shuffle() {
    let board = complete,
        prev = -1
    for (let i = 0; i < 65; i++) {
        const blank = board.indexOf(0)
        const available = neighbors(blank).filter((x) => x !== prev)
        board = swap(board, blank, available[Math.floor(Math.random() * available.length)])
        prev = blank
    }
    return board
}
