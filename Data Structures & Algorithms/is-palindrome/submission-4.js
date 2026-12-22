class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */



    isPalindrome(s) {
        if (typeof s !== "string" || s.length === 0) return false
        let left = 0;
        let right = s.length - 1;
        const isAlphNumeric = (ch) => /[a-z0-9]/i.test(ch);

        while (left < right) {
            while (left < right && !isAlphNumeric(s[left])) {
                left++
            }
            while (left < right && !isAlphNumeric(s[right])) {
                right--
            }
            if (s[left].toLowerCase() !== s[right].toLowerCase()) {
                return false
            }
            left++
            right--
        }
        return true
    }
}
