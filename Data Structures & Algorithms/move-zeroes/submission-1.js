class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes(nums) {
        if (nums.length === 0) return []
        let slow = 0;

        for (let fast = 0; fast < nums.length; fast++) {
            if (nums[fast] !== 0) {
                if (slow !== fast) {
                    let temp = nums[slow]
                    nums[slow] = nums[fast]
                    nums[fast] = temp
                }
                slow++
            }
        }


    }
}
