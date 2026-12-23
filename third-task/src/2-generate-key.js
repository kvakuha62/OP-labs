function generateKey(length, characters) {
  let key = '';

  for (let index = 0; index < length; index += 1) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    key += characters[randomIndex];
  }

  return key;
}

module.exports = { generateKey };
