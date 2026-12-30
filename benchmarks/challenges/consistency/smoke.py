from service import update
cache = {}
assert update(cache,'x',1,'new')
assert cache['x'] == (1,'new')
