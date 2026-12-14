import {initialPosition, pieces_src} from "./constantas.js"
import {getPossibleMoves } from "./moves.js";
import {positionToFen, fenToPosition} from "./fen.js";
import {getStockfish} from "./stockfish.js"
import {getBestMove} from "./getBestMove.js";

const chessboard = document.querySelector('.chessboard');
const turnDOM = document.querySelector('.turn')
const position = [...initialPosition] 
const isStockFishSwitcher = document.querySelector('#isStockfish')

let isStockFish = false
let turn = 'W'
let activeSquare = null
let possibleMoves = []
let fullTurns = 1
let halfTurns = 0
let fen = positionToFen(position, halfTurns, fullTurns, turn)


// isStockFishSwitcher.addEventListener('change', event => {
//     console.log(event)
// })

function drawChessboard () {
    chessboard.innerHTML = ''
    turnDOM.innerHTML = `<img src="${turn === 'W' ? pieces_src.P : pieces_src.p}">`

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square')

            if((row + col) % 2 === 0) { 
                square.classList.add('white')
            } else {
                square.classList.add('black')
            }

            if (possibleMoves.filter(move => row === move.row && col === move.col).length) {
                square.classList.add('possible')
            }

            if (activeSquare && activeSquare.col === col && activeSquare.row === row) {
                square.classList.add('selected')
            }

            square.dataset.row = row;
            square.dataset.col = col;

            const piecesFromPosition = position[row][col]

            square.dataset.piece = piecesFromPosition;

            if (piecesFromPosition !== '.') {
                const piece = document.createElement('img');
                piece.classList.add('piece')
                piece.src = pieces_src[piecesFromPosition]
                square.append(piece)
            }

            square.onclick = () => {
                if (piecesFromPosition !== '.') {

                    const color = piecesFromPosition === piecesFromPosition.toUpperCase()
                     ? 'W' 
                     : 'b'

                    if (turn === color) {

                        square.classList.add('selected')
                        activeSquare = {
                            color: color,
                            squareElt: square,
                            piece: piecesFromPosition,
                            row: row,
                            col: col

                        }
                        possibleMoves = getPossibleMoves(activeSquare, position)
                        drawChessboard()
                    } 

                }

                if (activeSquare) {
                    // console.log(row, col)
                    if (possibleMoves.filter(move => row === move.row && col === move.col).length) {
                        
                        halfTurns++

                        if(activeSquare.piece.toLowerCase() === 'p' || position[row][col] !== '.') {
                            halfTurns = 0
                        }

                        position[row][col] = activeSquare.piece
                        position[activeSquare.row][activeSquare.col] = '.'
                        activeSquare = null

                        if(turn === 'W') {
                            turn = 'b'
                        } else {
                            turn = 'W'
                            fullTurns += 1
                        }
                        
                        possibleMoves.length = 0

                        fen = positionToFen(position, halfTurns, fullTurns, turn)                    
                        getStockfish(fen).then(data => {
                            const bestMove = getBestMove(data);
                                position[bestMove.to.row][bestMove.to.col] = position[bestMove.from.row][bestMove.from.col]
                                
                                position[bestMove.from.row][bestMove.from.col] = '.'
                            
                            if(turn === 'W') {
                                turn = 'b'
                            } else {
                                turn = 'W'
                                fullTurns += 1
                            }

                            drawChessboard()
                        })

                    }
                }

                drawChessboard()
            };

            chessboard.append(square)
        }    
    }
}

drawChessboard()

