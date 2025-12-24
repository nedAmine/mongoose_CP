const Person = require('./models/Person');

async function findEditThenSave(personId) {
  try {
    const person = await Person.findById({ _id: personId });
    if (!person) return null;

    // add "new_food"
    person.favoriteFoods.push('new_food');
    //save
    const editedPerson = await person.save();
    return editedPerson;
  } catch (err) {
    throw err;
  }
}

module.exports = { findEditThenSave };
