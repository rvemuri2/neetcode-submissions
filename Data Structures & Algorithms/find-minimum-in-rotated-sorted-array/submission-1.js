class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        //Step 1: Since this is a problem that is asking to solve in log n time which means we should do Binary Search
        //Steps 2: We need variables for middle, left and right pointers and a minNumber to return the minimum number.
        //Step 3: We know that if the middle > left to search the right side so left becomes middle + 1 and vise versa


        let left = 0;
        let right = nums.length - 1;
        let minNumber = nums[0];

        while(left <= right){
            if(nums[left] <= nums[right]){
                minNumber = Math.min(minNumber, nums[left]);
                break;
            }
            const middle = Math.floor((left + right) / 2);
            minNumber = Math.min(minNumber, nums[middle]);
            if(nums[middle] >= nums[left]){
                left = middle + 1;
            }
            else{
                right = middle - 1;
            }
            
        }
        return minNumber;
    }
        
}