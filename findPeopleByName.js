const Person = require('./models/Person');

async function findPeopleByName(personName) {
  try {
    const people = await Person.find({ name: personName });
    return people;
  }
  catch (err) {
    throw err;
  }
}

module.exports = { findPeopleByName };
