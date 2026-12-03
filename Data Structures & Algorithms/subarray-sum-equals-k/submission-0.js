class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        //Step 1: I need to declare variables to keep track of amount of subarrays possible. 
        //Step 2: I need a variable for "sum" to keep track of the possible values inside my hashmaps that can add up to k 
        //Step 3: I need to have a hashmap where I can calculate the sum - k and see if we have that value in the hashmap
        //Step 4: I need a preset value in the map for when the sum - k is 0 so we can keep in play the first element in the array. 

        let subArrays = 0;
        let sum = 0;

        const arrayMap = new Map();

        arrayMap.set(0,1);
        let iterator = 0;
        while(iterator < nums.length){
            sum = sum + nums[iterator];
            if(arrayMap.has(sum - k)){
                subArrays = subArrays + arrayMap.get(sum - k);
            }
            arrayMap.set(sum, (arrayMap.get(sum) || 0) + 1);
            iterator++;
        }

        return subArrays;
    }
}
