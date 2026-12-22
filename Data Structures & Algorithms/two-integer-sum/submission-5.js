class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        if (nums.length === 0) return [];

        let map = new Map();

        for (let i = 0; i < nums.length; i++) {
            const seen = target - nums[i];

            if (map.has(seen)) {
                return [map.get(seen), i]
            }

            map.set(nums[i], i)
        }
        return []

    }
}
