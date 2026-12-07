class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        let rows = matrix.length;
        let cols = matrix[0].length;

        function set(i, j) {
            for (let x = 0; x < cols; x++) {
                if (matrix[i][x]) {
                    matrix[i][x] = "#";
                }
            }
            for (let x = 0; x < rows; x++) {
                if (matrix[x][j]) {
                    matrix[x][j] = "#";
                }
            }
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (!matrix[i][j]) set(i, j);
            }
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (matrix[i][j] === "#") matrix[i][j] = 0;
            }
        }
    }
}
