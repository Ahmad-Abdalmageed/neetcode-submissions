class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {

        function binaryExponentiation(x, n) {
            if(n == 0) return 1;
            if(x == 0) return 0;

            let number = binaryExponentiation(x * x, Math.floor(n / 2));
            return n % 2 === 0 ? number: x * number

        }

        let number = binaryExponentiation(x, Math.abs(n));
        return n >= 0? number: 1 /number ;
    }
}
