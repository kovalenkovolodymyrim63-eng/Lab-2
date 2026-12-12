const fn = () => {
  const first = { name: 'Marcus' };
  let second = { name: 'Lucius' };
  first.name = 'Antoninus';
  second.name = 'Verus'; 
  second = { name: 'Other' };
};

const createUser = (name, city) => ({ name, city });
