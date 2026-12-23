function fn() {
  const objectByConst = { name: 'Marcus Aurelius' };
  let objectByLet = { name: 'Marcus Aurelius' };

  objectByConst.name = 'Seneca';
  objectByLet.name = 'Epictetus';

  objectByLet = objectByConst;

  return { objectByConst, objectByLet };
}

module.exports = { fn };
