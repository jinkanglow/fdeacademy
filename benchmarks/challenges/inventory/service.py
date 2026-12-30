def reserve(stock, barrier):
    available = stock[0]
    barrier.wait()
    if available:
        stock[0] = available - 1
        return True
    return False

