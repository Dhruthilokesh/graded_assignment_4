# Shallow copy
import copy
list1 =[[1,2], [3,4]]
list2 =list1.copy()

list2[0][0] = 99
print(f"list1(original) {list1}")
print(f"list2 (shallow): {list2}")

# Deep copy
list3 =[[1,2] , [3,4]]
list4 = copy.deepcopy(list3)

list4[0][0] = 99
print(f"list3 {list3}")

print(f"Deep copy {list4}")

# concatenation of two lists

a = [ 1,2,3]
b = [4,5,6]
c = a + b
print(f"concatenated list {c}")

# method 2 of concatenation

a.extend(b)
print(f"using extend method {a}")

# adding of the list

add1 = [10,20,30,40,50]
add2 = [1,2,3,4,5]
result = []

for i in range(len(add1)):
    result.append(add1[i] + add2[i])
print("add1 list:", add1)
print("add2 list", add2)
print("result", result)


      

