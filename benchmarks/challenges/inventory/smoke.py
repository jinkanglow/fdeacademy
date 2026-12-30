from threading import Barrier
from service import reserve
stock = [1]
assert reserve(stock, Barrier(1))
assert stock == [0]
