const Person = require('./models/Person');

async function createManyPeople(arrayOfPeople) {
  try {
    const people = await Person.create(arrayOfPeople);
    return people; // inserted documents array
  } catch (err) {
    throw err;
  }
}

module.exports = { createManyPeople };
