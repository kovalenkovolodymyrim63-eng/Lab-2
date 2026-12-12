const phonebook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Lucius Verus', phone: '+380441112233' },
];

const findPhoneByName = (name) => {
  for (const user of phonebook) {
    if (user.name === name) return user.phone;
  }
};
