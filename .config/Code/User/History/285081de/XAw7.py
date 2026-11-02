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
print(list3)
print(list4)

      

