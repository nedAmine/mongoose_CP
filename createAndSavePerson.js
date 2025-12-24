// createAndSavePerson.js
//const Person = require('./models/Person');

// create and save person using async/await
async function createAndSavePerson(person) {
  try {
    const data = await person.save(); // save return promise
    return data; // inserted document
  } catch (err) {
    throw err;
  }
}

module.exports = { createAndSavePerson };

