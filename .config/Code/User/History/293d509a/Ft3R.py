class processor:
    def __init__(self, procGen, ghz):
        self.procGen = procGen
        self.ghz = ghz
class camera:
    def __init__(self, sensorSize, megaPixel):
        self.sensorSize = sensorSize
        self.megaPixel = megaPixel
class RAM:
    def __init__(self, ramStorage,ramVersion ):
        self.ramStorage = ramStorage
        self.ramVersion = ramVersion

class Laptop:
    def __init__(self, RAM, camera, processor):
        self.RAM = RAM
        self.camera = camera
        self.processor = processor


    

        
        
        