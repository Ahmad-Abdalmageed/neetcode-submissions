class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        let rows = matrix.length;
        let cols = matrix[0].length;

        let jointCell = false;

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(matrix[r][c] == 0) {
                    if(r > 0) {
                        matrix[r][0] = 0
                    } else {
                        jointCell = true;
                    }
                    matrix[0][c] = 0
                }
            }
        }

        for(let r = 1; r < rows; r++) {
            for(let c = 1; c < cols; c++) {
                if(matrix[0][c] == 0 || matrix[r][0] == 0) matrix[r][c] = 0;
            }
        }

        if(matrix[0][0] == 0) {
            for(let r = 0; r < rows; r++) {
                matrix[r][0] = 0
            }
        }

        if(jointCell) {
            for(let c = 0; c < cols; c++) {
                matrix[0][c]= 0
            }
        }


    }
}
