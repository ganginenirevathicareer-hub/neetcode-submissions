class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    firstUniqChar(s) {
        if(!s) return -1;

        let unique = new Map();

        for(let ch of s){
          unique.set(ch, (unique.get(ch) || 0) + 1);
        }

        for(let i=0;i<s.length;i++){
            if(unique.get(s[i]) === 1){
                return i
            }
        }

        return -1
        
    }
}
