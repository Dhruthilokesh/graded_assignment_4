class Calc:
    def add(self, num1, num2):
        return num1 + num2
    def add(self, num1, num2, num3):
        return num1 + num2 - num3
    
c1 = Calc()
print(c1.add(10,20,30,40))
