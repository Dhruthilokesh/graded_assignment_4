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
