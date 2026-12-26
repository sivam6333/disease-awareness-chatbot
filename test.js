const assert=require('node:assert/strict'),search=require('./search');
for(const [q,n] of [['TB','Tuberculosis'],['high blood pressure','Hypertension'],['मधुमेह','Diabetes'],['dengue','Dengue'],['malaria','Malaria'],['diabete','Diabetes']]){
  assert.equal(search(q)[0].name,n);
}
assert.equal(search('dengue and malaria').length,2);
assert.deepEqual(search('<script>unknown</script>'),[]);
assert.deepEqual(search(''),[]);
console.log('Nine search checks passed');

for (const name of ["hypotension","low blood pressure","निम्न रक्तचाप","fever"]) assert.deepEqual(search(name),[]);
assert.equal(search("उच्च रक्तचाप")[0].name,"Hypertension");
console.log("Ambiguity checks passed");
