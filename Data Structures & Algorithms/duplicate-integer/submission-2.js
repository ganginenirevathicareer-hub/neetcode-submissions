class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if (nums.length === 0) return false

        let unique = new Set();

        for (let i = 0; i < nums.length; i++) {
            if (unique.has(nums[i])) {
                return true
            } else {
                unique.add(nums[i])
            }
        }

        return false
    }
}
