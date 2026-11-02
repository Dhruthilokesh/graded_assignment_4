empty_dic = {}
print(empty_dic)

emp_info = {101: "dhruthi" , 102: "Priya"}
print(emp_info)

emp_details ={101: ["dhruthi", 45000, "bangalore"]}
print(emp_details)

trainer_info = {("Manav", 1000) : "Python"}
print(trainer_info)


# tuple
empty_tuple = ()
print(empty_tuple)

tuple_single = (100)
print(tuple_single)

colors = ("red", "green", "blue","red")
print(colors.count("red"))

empty_set = {}
print(type(empty_set))

team_mem ={"lakshmi", "ria","raisa"}
print(team_mem)

team_mem.remove("raisa")
print(team_mem)

team_mem.pop()
print(team_mem)

set1 = {1,2,3,4,5}
set2 = {4,5,6,7,8}
set3 = {1,4,9,10,11}
print(set1.union(set2))
print(set1.intersection(set2))
print(set1.difference(set2))


# math operators
print(set1 | set2)
print(set2 & set2)
print(set1 - set2)
print(set1 ^ set2)

