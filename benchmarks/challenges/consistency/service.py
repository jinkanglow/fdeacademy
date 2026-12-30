def update(cache, key, version, value):
    cache[key] = (version, value)
    return True

def fill(cache, key, version, value):
    cache[key] = (version, value)
    return True

