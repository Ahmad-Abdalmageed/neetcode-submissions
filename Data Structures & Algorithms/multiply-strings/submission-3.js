class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1, num2) {
        if(num1 === '0' || num2 === '0')  {
            return '0';
        }

        let res = Array.from({length: num1.length + num2.length}).fill(0);
        num1 = num1.split('').reverse().join('')
        num2 = num2.split('').reverse().join('')

        for(let l1 = 0; l1 < num1.length; l1++) {
            for(let l2 = 0; l2 < num2.length; l2++) {
                let digit = parseInt(num1[l1]) * parseInt(num2[l2]);
                res[l1 + l2] += digit;
                res[l1+l2+1] += Math.floor(res[l1 + l2] / 10);
                res[l1 + l2] %= 10;
            }
        }

        let result = '';
        let i = res.length - 1;
        while(i >= 0 && res[i] === 0) i--;
        while(i >= 0) result += res[i--];

        return result
    }
}
