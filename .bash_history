cd ../Desktop/
cd ../Downloads/
ll
sudo dpkg -i code_1.85.1-1702462158_amd64.deb 
wget https://downloads.mongodb.com/compass/mongodb-compass_1.40.4_amd64.deb
sudo dpkg -i mongodb-compass_1.40.4_amd64.deb
mongodb-compass
ll
which mongodb-compass 
sudo cloud-init clean
python --version
sudo apt update -u
sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys B7B3B788A8D3785C
sudo apt update -y
sudo apt install software-properties-common -y
sudo add-apt-repository ppa:deadsnakes/ppa
sudo apt install python3.10
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.8 1
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.10 1
sudo update-alternatives --config python
python --version
pip install mlflow==2.9.2
pip list
sudo cloud-init clean
clear
python --version
sudo apt install python3-venv
sudo apt update -y
sudo apt install python3-venv
sudo apt install python3.10-venv
cd /opt/
mkdir flask_app && cd flask_app
sudo mkdir flask_app && cd flask_app
python3.10 -m venv venv
sudo python3.10 -m venv venv
source venv/bin/activate
pip install Flask
sudo pip install Flask
python -m flask --version
sudo python -m flask --version
sudo python3.10 -m flask --version
flask --version
sudo pip uninstall Flask
sudo pip3.10 install Flask
sudo pip3 install Flask
flask --version
pip --version
pip install flask
sudo pip install flask
flask --version
python --version
exit
python --version
flask --version
cd /opt/flask_app/
ls
source venv/bin/activate
exit
sudo curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl







"
sudo curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
kubectl version --client
sudo cloud-init clean
sudo systemctl status docker.service 
clear
kubectl version
sudo apt update 
sudo apt install kubeadm kubelet kubectl
curl -s https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key add -
sudo apt-add-repository 'deb http://apt.kubernetes.io/ kubernetes-xenial main'
sudo apt update 
sudo apt install kubeadm kubelet kubectl
sudo systemctl status kubelet.service 
sudo vim /etc/systemd/system/kubelet.service.d/10-kubeadm.conf
sudo systemctl daemon-reload
sudo systemctl restart kubelet.service 
sudo systemctl status kubelet.service 
swapoff -a
sudo systemctl status kubelet.service 
sudo systemctl restart kubelet.service 
sudo systemctl status kubelet.service 
sudo cat /var/lib/kubelet/config.yaml
sudo mkdir -p /var/lib/kubelet/
sudo vim /var/lib/kubelet/config.yaml
sudo systemctl restart kubelet.service 
sudo systemctl status kubelet.service 
cd /var/lib/
ll
cd kubelet/
ll
sudo su
sudo systemctl status docker.service 
sudo systemctl status kubelet.service 
kubelet 
ls -l /var/lib/kubelet/pki/kubelet.key
cd /var/lib/kubelet/pki/
ll
sudo kubelet 
kubectl cluster-info
systemctl list-unit-files 
systemctl list-unit-files | grep kube
kubectl version
docker ps | grep kube-apiserver
kubectl get nodes
echo 'export KUBECONFIG=/etc/kubernetes/admin.conf' >> $HOME/.bashrc
vim ~/.bashrc 
source ~/.bashrc 
kubectl get nodes
sudo kubectl get nodes
kubelet 
sudo kubelet 
docker ps
clear
cd
history 
mkdir -p ~/linux-lab/logs
cd
touch ~/linux-lab/notes.txt
touch ~/linux-lab/linuxNotes
cat > ~/linux-lab/app.log
cat >> ~/linux-lab/app.log
cat ~/linux-lab/app.log
git init
git status
mkdir elearning-portal
cd  elearning-portal
echo "Course Catalogue" > courses.txt
git add .
git commit -m "Initial project setup"
git config --global user.email "dhruthi.l@fractal.ai"
git config --global user.name "Dhruthi"
git commit -m "Initial project setup"
git branch
git switch -c feature/course-favorites
git branch
echo "Favorite feature added" > favorites.txt
git add favorites.txt
git commit -m "Favorites feature added"
git switch main
git switch master
git remote -v
git fetch origin
cd ..
git init --bare demo-remote.git
cd  elearning-portal
git remote add origin ../demo-remote.git
git remote -v
git push -u origin feature/course-favorites
ls ..
git remote -v
git branch
git switch -c feature/course-favorites
git switch feature
git switch feature/course-favorites
git branch
git push -u origin feature/course-favorites
ls ~/Desktop/team
ls ~/Desktop/Team
demo-remote.git  elearning-portal
ls ~/Desktop/Team/demo-remote.git
git remote -v
git log
git push -u origin feature/course-favorites
git remove remote origin
git remote remove origin
git remote add origin /home/labuser/Desktop/Team/demo-remote.git
git remote -v
git ls-remote origin
git push -u origin feature/course-favorites
git init
git config --global user.email "dhruthi.l@fractal.ai"
git config --global user.name "Dhruthi S L"
mkdir elearning-portal
cd elearning-portal
echo "course-catalogue" > courses.txt
git add .
git commit -m "initial project setup"
git branch
git switch -c feature/course-favorites
git branch
echo "favorite feature added" > favorites.txt
git commit -m "favorite feature added"
git add .
git commit -m "favorite feature added"
git switch master
git switch feature/course-favorites
cd ..
git init --bare demo-remote.git
cd elearning-portal
git remote add origin 
git remote add origin /home/labuser/demo-remote.git
git remote -v
git ls-remote origin
git push -u origin feature/course-favorites
git fetch origin
git pull --ff-only
allow pasting
Allow pasting
mkdir calculator-app && cd calculator-app
cd ..
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y git python3 python3-pip python3-venv curl wget ca-certificates gnupg
git --version
python3 --version
sudo ufw status
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo usermod -aG docker $USER
exit
allow pasting
sudo usermod -aG docker $USER
docker run hello-world
mkdir ~/calculator-app && cd ~/calculator-app
cat > app.py << 'EOF'
from flask import Flask, request, jsonify

app = Flask(__name__)

def calculate(a, b, op):
    if op == "add": return a + b
    if op == "sub": return a - b
    if op == "mul": return a * b
    if op == "div":
        if b == 0:
            raise ValueError("Cannot divide by zero")
        return a / b
    raise ValueError("Unknown operation")

@app.route("/")
def home():
    return "Calculator is running. Try /calc?a=6&b=3&op=add"

@app.route("/calc")
def calc():
    try:
        a = float(request.args["a"])
        b = float(request.args["b"])
        result = calculate(a, b, request.args["op"])
        return jsonify(result=result)
    except (KeyError, ValueError) as e:
        return jsonify(error=str(e)), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
EOF

cat > test_app.py << 'EOF'
import pytest
from app import calculate

def test_add(): assert calculate(2, 3, "add") == 5
def test_sub(): assert calculate(5, 3, "sub") == 2
def test_mul(): assert calculate(4, 3, "mul") == 12
def test_div(): assert calculate(6, 3, "div") == 2

def test_div_zero():
    with pytest.raises(ValueError):
        calculate(1, 0, "div")
EOF

cat > test_app.py << 'EOF'
import pytest
from app import calculate

def test_add(): assert calculate(2, 3, "add") == 5
def test_sub(): assert calculate(5, 3, "sub") == 2
def test_mul(): assert calculate(4, 3, "mul") == 12
def test_div(): assert calculate(6, 3, "div") == 2

def test_div_zero():
    with pytest.raises(ValueError):
        calculate(1, 0, "div")
EOF

ls
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python --version
nano program7.py
allow pasting
clear
python --versipn
python --version
nano python1.py
/bin/python3.10
list3 = copy.deepcopy(list1)
/bin/python3.10 /home/labuser/Documents/day1.py
exit()
/bin/python3.10 /home/labuser/Documents/day1.py
nano program1.py
python3 program1.py
nano program2.py
python3 program2.py
nano program3.py
python3 program3.py
nano program4.py
python3 program4.py
nano program5.py
python3 program5.py
nano program6.py
python3 program6.py
nano program7.py
python3 program7.py
nano program7.py
python3 program7.py
nano program7.py
python3 program7.py
nano program7.py
python3 program7.py
nano program2.py
/bin/python3.10 /home/labuser/Documents/day2.py
/bin/python3.10
/bin/python3.10 /home/labuser/Documents/day2.py
/bin/python3.10 /home/labuser/Documents/function_eg.py
/bin/python3.10 Untitled-1
/bin/python3.10 /home/labuser/Documents/day3.py
/bin/python3.10 /home/labuser/Documents/day4_employee_getter_setter.py
/bin/python3.10 /home/labuser/Documents/operator_overloading_example.py
/bin/python3.10 /home/labuser/Documents/duck_typing_example.py
/bin/python3.10 /home/labuser/Documents/method_overiding_example.py
/bin/python3.10 /home/labuser/Documents/method_overloading_example.py
git init
git branch new_branch
git branch feature login
git branch feature-login
git branch
git branch -r
git branch -a
git branch -v
git switch master
git switch -c new_branch
git branch -m new_branch new__branch_new
git branch -d new__branch_new
git branch -D new__branch_new
git branch -r
git fetch --prune
/bin/python3.10 /home/labuser/Documents/multiple_inheritance_example.py
/bin/python3.10 /home/labuser/Documents/abstraction_example.py
git init
git branch
git switch -c feature/login
git switch -c feature/payment
git status
git add .
cd ..
git status
git init
cd ..
git init
