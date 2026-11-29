// [ROW, COL]
// Knight
class Knight{
    constructor(){
    this.moves = [
        [1, 2], [-1, 2], [-1, -2], [1, -2],
        [2, 1], [-2, 1], [-2, -1], [2, -1]
    ]
    }
    #applyMove(start){
    // [1, 2]
    return this.moves.map((move)=> [start[0] + move[0], start[1] + move[1]]);
    }
    #dropInvalid(moves){
        return moves.filter((move)=> {
        return ((move[0] < 8 && move[0] >= 0) &&
        (move[1] < 8 && move[1] >= 0))
        })
    }
  // [1, 2]
    oneStep(start){
    // (1) Take in Origin
    // (2) Apply Movement
    // (3) Calculate Output
    // (4) Make sure it aligns with board constraints
    // (5) return output
    }
}


let k = new Knight();


let x = k.dropInvalid([[1, 2], [8, 8], [81, 19], [-5, 0], [7, 7]]);
console.log(x);
