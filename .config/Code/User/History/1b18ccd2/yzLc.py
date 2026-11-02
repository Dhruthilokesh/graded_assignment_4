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
    self._name = name

@property
def salary(self):
    return self._salary

@salary.setter
def salary(self, value):
    if value < 0:
        raise ValueError("salary cannot be negative")
    self._salary = salary
 
@property
def cname(self):
    return self._cname

@cname.setter
def cname(self,value):
    self._cname = cname

@property
def eid(self):
    return self._eid

@eid.setter
def eid(self, value):
    if value <0:
        raise ValueError("Employee ID must be positive!")
    self._eid = eid
    
emp = Employee("Dhruthi", 50000, "Google", 101)
print(emp.name)
print(emp.salary)
print(emp.cname)
print(emp.eid)

emp.name = "amit"
emp.salary = -100
print(emp.name)
print(emp.salary)