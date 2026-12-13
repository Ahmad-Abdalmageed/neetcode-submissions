class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        let history = new Set();

        function sumSquaresDigits(number) {
            let sum = 0;
            let digits = Math.abs(Math.log(Math.abs(number))) + 1

            while(digits > 0) {
                sum += Math.pow(number % 10, 2);
                number = Math.floor(number / 10);
                
                digits--;
            }

            return sum;
        }

        while(true) {
            n = sumSquaresDigits(n);
            if(history.has(n)) break;
            if(n == 1) return true;
            history.add(n);
        }
        return false
    }
}
