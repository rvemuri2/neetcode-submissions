class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
         
        my_dict = set()

        for i in range(len(nums)):
            if nums[i] in my_dict:
                return True
            else:
                my_dict.add(nums[i])
        return False
        
