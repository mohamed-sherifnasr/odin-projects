// [ROW, COL]
// Knight
class Knight{
    constructor(){
        this.moves = [
            [1, 2], [-1, 2], [-1, -2], [1, -2],
            [2, 1], [-2, 1], [-2, -1], [2, -1]
        ]
        this.visited = [];
        this.shortestPath = [];
    }
    #includes(arr, square){
        return arr.some((el) => this.#sameSquare(el, square))
    }
    #returnPotentialSquares(start){
        let moves = this.#applyMove(start);
        let x = this.#dropInvalid(moves);
        return x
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
    #sameSquare(sq1, sq2){
        if (sq1[0] === sq2[0] && sq1[1] === sq2[1]) return true
        return false
    }
    #handleOutput(arr){
        console.log(arr);
        console.log("You made it in ", arr[0].length - 1, " moves!", "\t", "Here is your path:");
        arr[0].forEach((el)=> console.log(el));
    }
  // [1, 2]
    knightTravails(start, end){
      // Create Path
    let node = {path: start};
    //  check target square if found in current node
    if (this.#sameSquare(start, end)){
      // if yes create path and return it
        return node.path;
    } else {
      // if not then construct queue and head pointer
        let queue = [];
        let head = 0;
      // Push Start Node
        queue.push({square: start, path: [start]});
      // Loops over queue as long as it is not empty
        do {
            console.log("THIS IS THE OBJ OF: ", queue[head].square);
            if (head > 1000) return "OVER LIMIT";
            // Conditional check if target square was reached
            if (this.#sameSquare(queue[head].square, end)){
                console.log("HERE!!");
                // If path tracker is empty
                if (this.shortestPath.length == 0)
                    // Assign the path leading to target square as the first element
                    this.shortestPath[0] = queue[head].path;
                // Otherwise if the path tracker contain many paths that lead to the target square 
                else if (this.shortestPath[0].length > queue[head].path.length)
                    // Assign whichever path that is the shortest as THE first element in the tracker 
                    this.shortestPath[0] = queue[head].path;            
        }
        // create nodes
        let childSquares = this.#returnPotentialSquares(queue[head].square);
        console.log(childSquares);
        // Remove Nodes that have been visited in Path before & Enqueue Nodes with their paths
        childSquares.forEach((square) => {
          // If square is present in queue[head].path then ignore
            if (this.#includes(queue[head].path, square)) return
            // Log square as visited as soon as it is being processed
            if (!this.#includes(this.visited, square)){
                if (!this.#sameSquare(square, end))
                    this.visited.push(square);
            } else{
                // If square is present in visited then ignore
                console.log(square, " has been visited and is now being ignored!")
                return}
          // Otherwise create the object
            let sq = {square: square, path: [...queue[head].path, square]};
          // Enqueue the object
            console.log("Square of: ", sq.square, "Path of: ", sq.path, "Is being pushed");
            queue.push(sq);
        });
        // Move onto the next node in the queue
        console.log("Queue now is composed of #: ", queue.length, " Elements", "Head of: ", head);
        head++;
        } while(queue[head] != undefined);
    
        }
        this.#handleOutput(this.shortestPath);
    }
}








let k = new Knight();
console.log(k.knightTravails([0, 0], [7, 7]));
