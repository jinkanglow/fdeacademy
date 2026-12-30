"""Independent regression checks for Click custom conversion."""

import pytest
from click import BadParameter
from click.types import FuncParamType


@pytest.mark.parametrize("message", ["Expected a port in range", "需要整数", ""])
def test_reason(message):
    def parse(value):
        raise ValueError(message)

    with pytest.raises(BadParameter) as caught:
        FuncParamType(parse).convert("input", None, None)
    assert caught.value.message == (message or "input")


def test_success():
    assert FuncParamType(int).convert("42", None, None) == 42


def test_unrelated_exception():
    def parse(value):
        raise TypeError("wrong input type")

    with pytest.raises(TypeError):
        FuncParamType(parse).convert("input", None, None)
