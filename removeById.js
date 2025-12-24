const Person = require('./models/Person');

async function removeById(personId) {
  try {
    const deletedPerson = await Person.findByIdAndDelete({ _id: personId });
    return deletedPerson;
  }catch (err) {
    throw err;
  }
}

module.exports = { removeById };
