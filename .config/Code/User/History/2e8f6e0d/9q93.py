class Parent1:
    def __init__(self):
        print("this is parent1")

    def name_1(self):
        print("this is the name of the parent 1")
    
    def contact(self):
        print("this is the contact of parent 1")
    
    def blood(self):
        print("this is the blood group of parent 1")
    
    def occupation(self):
        print("this is the occupation of parent1")


class Parent2:
    def __init__(self):
        print("this is parent2")

    def name_1(self):
        print("this is the name of the parent 2")
    
    def contact(self):
        print("this is the contact of parent 2")
    
    def blood(self):
        print("this is the blood group of parent 2")
    
    def occupation(self):
        print("this is the occupation of parent2")

class Child(Parent1,Parent2):
    def __init__(self):
        Parent1.__init__(self)
        Parent2.__init__(self)
        print("this is child")
    def school(self):
        print("this is the child's school")
    def age(self):
        print("this is the age of the child")
    def aim(self):
        print("the aim is to be a good human being")

    def name_1(self):
        return super().name_1()
    def occupation(self):
        return super().occupation()
    def blood(self):
        return super().blood()
    def contact(self):
        return super().contact()
    
        

    
