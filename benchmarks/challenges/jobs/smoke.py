from service import claim, finish
job = {}
assert claim(job,'worker',0)
assert finish(job,'worker',1)
