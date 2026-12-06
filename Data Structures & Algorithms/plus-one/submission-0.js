class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        let num = parseInt(digits.join(''));
        console.log(num);
        num += 1;
        
        return num.toString().split('')
    }
}
