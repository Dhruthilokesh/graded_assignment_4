# Shallow copy
import copy
list1 =[[1,2], [3,4]]
list2 =list1.copy()

list2[0][0] = 99
print(f"list1(original) {list1}")
print(f"list2 (shallow): {list2}")

      

