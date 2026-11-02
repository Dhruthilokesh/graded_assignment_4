# Duck typing 

class Human:
    def overthinker(self):
        print("overthinker!!")

class Alien:
    def fly(self):
        print("they can fly")

manav = Human()
jadu = Alien()

def examine(take_object):
    take_object.fly()
 #   take_object.overthinker()

# examine(manav)
examine(jadu)  
