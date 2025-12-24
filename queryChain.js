const Person = require('./models/Person');

async function queryChain(done) {
  const foodToSearch = 'pizza';
  try {
     const query = await Person.find({ favoriteFoods: foodToSearch })
      .sort('name')       // ascending sort by name
      .limit(3)           // maximum 3 documents
      .select('-age');     // exclding age field;
    return query;
  }catch (err) {
    throw err;
  }
}

module.exports = { queryChain };
