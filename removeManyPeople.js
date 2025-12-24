const Person = require('./models/Person');

async function removeManyPeople() {
  try {
    await Person.deleteMany({ age: 27 });
    return 'all with age = 27 are deleted !';
  }catch (err) {
    throw err;
  }
}

module.exports = { removeManyPeople };
