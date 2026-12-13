class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        function sumSquaresDigits(number) {
            let sum = 0;

            while(number > 0) {
                sum += Math.pow(number % 10, 2);
                number = Math.floor(number / 10);
            }

            return sum;
        }

        let slow = n;
        let fast = sumSquaresDigits(n);

        while(slow !== fast) {
            fast = sumSquaresDigits(fast);
            fast = sumSquaresDigits(fast);
            slow = sumSquaresDigits(slow);
        
        }
        return fast === 1
    }
}
