const Person = require('./models/Person');

async function findAndUpdate(personName) {
  const update = { age: 20 };
  const options = { new: true }; // return updated document
  try {
    const person = await Person.findOneAndUpdate({ name: personName }, update, options);
    return person;
  } catch (err) {
    throw err;
  }
}

module.exports = { findAndUpdate };
