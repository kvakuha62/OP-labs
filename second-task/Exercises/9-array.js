const contacts = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Seneca', phone: '+380501112233' },
  { name: 'Epictetus', phone: '+380671234567' }
];

function findPhoneByName(name) {
  for (const contact of contacts) {
    if (contact.name === name) {
      return contact.phone;
    }
  }

  return '';
}

module.exports = { contacts, findPhoneByName };
