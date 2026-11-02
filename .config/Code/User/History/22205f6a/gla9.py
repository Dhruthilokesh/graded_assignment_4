from abc import ABC, abstractmethod
class Car(ABC):
    @abstractmethod
    def __init__(self):
        print("this is init")
       
    def engine(self):
        pass

class Dhruthi(Car):
        def engine(self):
            print("engine included")
        
        def tyre(self):
            print("tyre included")

dhruthi = Dhruthi()
dhruthi.engine()
dhruthi.tyre()