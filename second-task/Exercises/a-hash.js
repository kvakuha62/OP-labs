const hash = {
  'Marcus Aurelius': '+380445554433',
  Seneca: '+380501112233',
  Epictetus: '+380671234567'
};

function findPhoneByName(name) {
  return hash[name] ?? '';
}

module.exports = { hash, findPhoneByName };
