def show():
    print("Hello world")
show()

def add(num1, num2):
    print(num1 + num2)
add(10,20)

def emp_details(*details):
    print(type(details))
    print(details)

emp_details()