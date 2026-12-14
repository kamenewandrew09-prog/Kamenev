const letters = {
    a: 0,
    b: 1,
    c: 2,
    d: 3,
    e: 4,
    f: 5, 
    g: 6,
    h: 7
}

export function getBestMove(responseFromStockfish) {
    const bestMoveInLetters = responseFromStockfish.bestmove.split(' ')[1];
    const fromInLetters = bestMoveInLetters.slice(0, 2);
    const toInLetters = bestMoveInLetters.slice(2, 4);
    const bestMove = {
        from: {
            row: 8 - fromInLetters[1],
            col: +letters[fromInLetters[0]]
        },
        to: {
            row: 8 - toInLetters[1],
            col: +letters[toInLetters[0]]
        }
    }
    console.log(bestMove)
    return bestMove
}