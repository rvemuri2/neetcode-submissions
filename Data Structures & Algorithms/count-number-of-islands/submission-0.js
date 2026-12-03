class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        //Step 1: If empty grid return []
        //Step 2: Implement dfs because we need to consider everything connected as an island. 
        //Step 3: The goal is to make all the connected "1" a 0 so if we find a new "1" we can declare its a new island and increase the counter. 

        if(!grid){
            return [];
        }

        let rows = grid.length;
        let columns = grid[0].length;

        function dfs(r, c){
            
            if(r >= rows || r < 0 || c >= columns || c < 0){
                return;
            }
            if(grid[r][c] == "0"){
                return;
            }
            if(grid[r][c] == "1"){
                grid[r][c] = "0";
            }
            dfs(r+1,c);
            dfs(r-1,c);
            dfs(r, c+1);
            dfs(r,c-1);

        }

        let counter = 0;

        for(let r = 0; r < rows; r++){
            for(let c = 0; c < columns; c++){
                if(grid[r][c] == 1){
                    counter++;
                    dfs(r,c);
                }
            }
        }

        return counter;

    }
}
