const Person = require('./models/Person');

async function findOneByFood(food) {
  try {
    const person = await Person.findOne({ favoriteFoods: food });
    return person;
  }
  catch (err) {
    throw err;
  }
}

module.exports = { findOneByFood };
