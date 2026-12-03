class MinStack:

    def __init__(self):
        self.arr1 = []
        self.minStack = []
        

    def push(self, val: int) -> None:
        self.arr1.append(val)
        if(len(self.minStack) == 0):
            self.minStack.append(val)
        else:
            val = min(val, self.minStack[-1])
            self.minStack.append(val)

    def pop(self) -> None:
        self.arr1.pop()
        self.minStack.pop()

    def top(self) -> int:
        return self.arr1[-1]

    def getMin(self) -> int:
        return self.minStack[-1]
