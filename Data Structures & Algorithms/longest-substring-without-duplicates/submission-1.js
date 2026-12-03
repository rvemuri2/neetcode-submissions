class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        //We need to have 2 pointers 1 left and 1 that is consistently moving thru the array. 
        //we need a hashmap to keep track of unique values. 
        //We need to move the left to keep a "window" so we are only looking thru a certain window
        //We need a variable to keep track of the value of the maxSubstring. 

        let left = 0;
        let runner = 0;
        let uniqueChMap = new Map();
        let counter = 0;

        while(runner < s.length){
            if(uniqueChMap.has(s[runner]) && uniqueChMap.get(s[runner]) >= left){
                left = uniqueChMap.get(s[runner]) + 1;
            }
            uniqueChMap.set(s[runner],runner);
            counter = Math.max(counter, (runner - left) + 1);
            runner++;
        }

        return counter;

    }
}
