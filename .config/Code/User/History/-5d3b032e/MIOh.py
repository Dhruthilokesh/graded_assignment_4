def summation(a,b):
    result = a+b
    def square():
      return result**2
    return square
final_answer = summation(2,3)
print(final_answer())


  

