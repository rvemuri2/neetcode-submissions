class Solution:
    def isValid(self, s: str) -> bool:

        arr = []
        map1 = {")": "(", "}":"{", "]":"["}

        for i in s:

            if i in map1:
                if arr and arr[-1] == map1[i]:
                    arr.pop()
                else:
                    return False
            else:
                arr.append(i)
        if len(arr) == 0:
            return True
        else:
            return False
        
        