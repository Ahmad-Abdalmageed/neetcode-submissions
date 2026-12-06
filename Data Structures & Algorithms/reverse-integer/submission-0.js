class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x) {
        let MAX = 2**31
        let MIN = -1 * MAX;
        let res = 0
        while(x) {
            let digit = x % 10;
            x = Math.trunc(x / 10);

            if(res > MAX / 10 || res === MAX / 10 && digit > MAX % 10) return 0
            if(res < MIN / 10 || res === MIN / 10 && digit < MAX % 10) return 0
            res = res * 10 + digit
        }
        return res;
    }
}
