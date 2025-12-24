// models/Person.js
const mongoose = require('mongoose');

// Définition du schéma Person
const personSchema = new mongoose.Schema(
  {
    // name: string [required]
    name: {
      type: String,
      required: true,       // obligatoire
      trim: true,           // supprime les espaces en début/fin
      minlength: 2,         // validation simple
      maxlength: 100
    },
    // age: number
    age: {
      type: Number,
      min: 0,
      max: 120
    },
    // favoriteFoods: array of strings
    favoriteFoods: {
      type: [String],       // on précise le type des éléments (String)
      default: []           // par défaut, un tableau vide
    }
  },
  { timestamps: true }      // createdAt / updatedAt automatiques
);

// Export du modèle
module.exports = mongoose.model('Person', personSchema);
