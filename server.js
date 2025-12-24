require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/Person');
//const { createAndSavePerson } = require('./createAndSavePerson'); 
const { createManyPeople } = require('./createManyPeople'); 
const { findPeopleByName } = require('./findPeopleByName'); 
const { findOneByFood } = require('./findOneByFood'); 
const { findPersonById } = require('./findPersonById'); 
const { findEditThenSave } = require('./findEditThenSave'); 
const { findAndUpdate } = require('./findAndUpdate'); 
const { removeById } = require('./removeById'); 
const { removeManyPeople } = require('./removeManyPeople'); 
const { queryChain } = require('./queryChain');

async function createPerson() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas');

    const person = new Person({
      name: 'John Doe22',
      age: 27,
      favoriteFoods: ['pizza', 'pasta2']
    });

    const savedPerson = await person.save(); // insertion
    console.log('Inserted Document: ', savedPerson);

    await mongoose.connection.close();
  } catch (err) {
    console.error('Error:', err);
  }
}

async function createMany() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  const personList = [
    { name: 'person1', age: 27, favoriteFoods: ['burritos', 'hamburger'] },
    { name: 'person2', age: 51, favoriteFoods: ['pasta'] },
    { name: 'Nilson', age: 15, favoriteFoods: ['pizza', 'hot dog'] }
  ];

  try {
    const inserted = await createManyPeople(personList);
    console.log('many person inserted:', inserted);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function findByName() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await findPeopleByName('Mary');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function findById() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await findPersonById('694bc912029730d2a600503e');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function findByFood() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await findOneByFood('burritos');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function findThenSave() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await findEditThenSave('694c3ce0278f6cdd2e5fa9db');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function findOneThenUpdate() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await findAndUpdate('John Doe');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function deleteById() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const toFind = await removeById('694c3ce0278f6cdd2e5fa9da');
    console.log('found:', toFind);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function deleteMany() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const result = await removeManyPeople();
    console.log(result);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

async function getQuery() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  try {
    const personList = await queryChain();
    console.log(personList);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

getQuery();
//deleteMany();
//deleteById();
//findOneThenUpdate();
//findThenSave();
//findByFood();
//findById();
//findByName();
//createMany();
//createPerson();
