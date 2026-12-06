class Solution {
    /**
     * @param {number} a
     * @param {number} b
     * @return {number}
     */
    getSum(a, b) {
        while(b) {
            let carry = (a & b) << 1; // find the position of carry, shift it by 1
            a ^= b;
            b = carry;
            console.log(a, b)
        }
        return a
    }
}
