class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        let history = new Set();

        function sumSquaresDigits(number) {
            let sum = 0;

            while(number > 0) {
                sum += Math.pow(number % 10, 2);
                number = Math.floor(number / 10);
            }

            return sum;
        }

        while(!history.has(n)) {
            history.add(n);
            n = sumSquaresDigits(n);
            if(n == 1) return true;
        }
        return false
    }
}
