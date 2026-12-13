class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        if(x === 0) return 0;
        if(n === 0) return 1;

        let power = Math.abs(n);
        let res = 1;

        while(power > 0) {
            if(power % 2 === 1) res *= x;
            x *= x;
            power  = Math.floor(power / 2);
        }

        return n >= 0 ? res: 1 / res
    }
}
