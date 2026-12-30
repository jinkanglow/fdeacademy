import tempfile
from service import pay

with tempfile.TemporaryDirectory(dir='.') as folder:
    assert pay(folder+'/db','a',10,lambda key,amount:'ok') == 'ok'

