export async function getStockfish(fen) {
    const response = await fetch(`https://stockfish.online/api/s/v2.php?fen=${fen}&depth=12`)

    const data = await response.json()

    console.log('Stockfish:', data)

    return data
}