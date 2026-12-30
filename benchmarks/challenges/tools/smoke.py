from service import tool
assert tool({('read','x')},'read','x',lambda action,key:key) == 'x'
