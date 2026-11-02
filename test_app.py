import pytest
from app import calculate

def test_add(): assert calculate(2, 3, "add") == 5
def test_sub(): assert calculate(5, 3, "sub") == 2
def test_mul(): assert calculate(4, 3, "mul") == 12
def test_div(): assert calculate(6, 3, "div") == 2

def test_div_zero():
    with pytest.raises(ValueError):
        calculate(1, 0, "div")
