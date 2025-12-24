const Person = require('./models/Person');

async function findPersonById(personId) {
  try {
    const person = await Person.findById({ _id: personId });
    return person;
  }
  catch (err) {
    throw err;
  }
}

module.exports = { findPersonById };
