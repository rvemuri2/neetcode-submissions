class Solution:
    def isValid(self, s: str) -> bool:

        arr = []
        map1 = {")": "(", "}":"{", "]":"["}

        for i in s:
            if i in map1:
                if len(arr) == 0 or arr[-1] != map1[i]:
                    return False
                else:
                    arr.pop()
            else:
                arr.append(i)
        if len(arr) == 0:
            return True
        else:
            return False
        
        