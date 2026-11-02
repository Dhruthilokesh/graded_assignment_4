class Employee:
    def __init__(self, name, salary, cname, eid):
        self._name = name
        self._salary = salary
        self._cname = cname
        self._eid = eid

@property
def name(self):
    return self._name

@name.setter
def name(self, value):
    self._name = value

@property
def salary(self):
    return self._salary

@salary.setter
def salary(self, value):
    if value < 0:
        raise ValueError("salary cannot be negative")
    self._salary = value
 
@property
def cname(self):
    return self._cname

@cname.setter
def cname(self,value):
    self._cname = value

@property
def eid(self):
    return self._eid

@eid.setter
def eid(self, value):
    if value <= 0:
        raise ValueError("Employee ID must be positive!")
    self._eid = value
    
emp = Employee("Dhruthi", 50000, "Google", 101)
print(emp._name)
print(emp._salary)
print(emp._cname)
print(emp._eid)

emp._name = "amit"
emp._salary = 60000
print(emp._name)
print(emp._salary)