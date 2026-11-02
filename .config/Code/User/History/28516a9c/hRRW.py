def show():
    print("Hello world")
show()

def add(num1, num2):
    print(num1 + num2)
add(10,20)

# * will pack into tuple that's why type will give type 
def emp_details(*details):
    print(type(details))
    print(details)

emp_details("Prerana", 101, 2000)
# **details will let it pack into dictionary
def std_details(**details):
    print(details)
std_details(name ="Nikitha",age =21, salary= 20000)


# decorators 

def greet():
    return "Hello!"

def make_uppercase(func):
    def wrapper():
        result = func()
        return result.upper()
    return wrapper
@make_uppercase
def greeting():
    return "Hi!"

print(greeting())
