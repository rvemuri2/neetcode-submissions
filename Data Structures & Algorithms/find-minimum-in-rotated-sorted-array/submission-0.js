class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        //Step 1: we need a result variable to keep track of min
        //Step 2: We need to do Binary search since the run time needed is O(log n)
        //Step 3: Logic is we need to find the midpoint and see if it belongs to the left portion or right portion of array
        //Step 4: If the left pointer is less than the middle then we know that it belongs to the left portion and we need to search the right or vise-versa 
        //Step 5: If the middle is smaller than what's in the result then we replace. 
        //Step 6: EX: if we need to search for the right, we move the right pointer to middle + 1 and check the conditions again. 
        let result = nums[0];
        let left = 0;
        let right = nums.length - 1;
    

        while(left <= right){
            if(nums[left] <= nums[right]){
                result = Math.min(result, nums[left]);
                break;
            }
            const middle = Math.floor((left + right) / 2);
            result = Math.min(result, nums[middle]);
            if(nums[middle] >= nums[left]){
                left = middle + 1;
            } else {
                right = middle - 1;
            }
        }

        return result;
    }
}