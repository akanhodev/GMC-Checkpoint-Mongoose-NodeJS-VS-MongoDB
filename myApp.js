/* ==========================================================
   Mongoose Checkpoint - myApp.js
   ==========================================================
   This file walks through the full set of guided Mongoose
   exercises: connecting to MongoDB, defining a schema/model,
   creating documents (single + bulk), querying, updating,
   and deleting documents, plus chaining query helpers.
   ========================================================== */

require('dotenv').config();
const mongoose = require('mongoose');

/* ----------------------------------------------------------
   1. Connect to the database
   ----------------------------------------------------------
   The URI is stored in the .env file as MONGO_URI so it is
   never hard-coded / committed to source control.
   ---------------------------------------------------------- */
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

/* ----------------------------------------------------------
   2. Create a Person Schema / Model
   ----------------------------------------------------------
   - name: required string
   - age: number
   - favoriteFoods: array of strings
   ---------------------------------------------------------- */
const { Schema, model } = mongoose;

const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

const Person = model('Person', personSchema);

/* ----------------------------------------------------------
   3. Create and Save a single Record
   ----------------------------------------------------------
   Build a Person instance from the constructor, then call
   .save() with a Node-style (err, data) callback.
   ---------------------------------------------------------- */
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['pizza', 'sushi'],
  });

  person.save(function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

/* ----------------------------------------------------------
   4. Create Many Records with Model.create()
   ----------------------------------------------------------
   Useful for seeding the DB with several documents at once.
   arrayOfPeople is an array of plain objects matching the
   Person schema shape.
   ---------------------------------------------------------- */
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, function (err, people) {
    if (err) return done(err);
    done(null, people);
  });
};

/* ----------------------------------------------------------
   5. Use Model.find() to search the database
   ----------------------------------------------------------
   Find every person that matches the given name.
   ---------------------------------------------------------- */
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, function (err, personFound) {
    if (err) return done(err);
    done(null, personFound);
  });
};

/* ----------------------------------------------------------
   6. Use Model.findOne() to return a single document
   ----------------------------------------------------------
   Find the first person whose favoriteFoods array contains
   the given food.
   ---------------------------------------------------------- */
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, function (err, personFound) {
    if (err) return done(err);
    done(null, personFound);
  });
};

/* ----------------------------------------------------------
   7. Use Model.findById() to search by _id
   ---------------------------------------------------------- */
const findPersonById = (personId, done) => {
  Person.findById(personId, function (err, personFound) {
    if (err) return done(err);
    done(null, personFound);
  });
};

/* ----------------------------------------------------------
   8. Classic Update: Find, Edit, then Save
   ----------------------------------------------------------
   Find a person by _id, push "hamburger" onto their
   favoriteFoods array, then save the updated document.

   Note: since favoriteFoods is typed as [String] (not a
   generic Array/Mixed type), Mongoose tracks the mutation
   automatically, so markModified() is not required here.
   It would be needed if the field had been declared as a
   plain Array without a type.
   ---------------------------------------------------------- */
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push(foodToAdd);

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

/* ----------------------------------------------------------
   9. New Update: Model.findOneAndUpdate()
   ----------------------------------------------------------
   Find a person by name and set their age to 20.
   { new: true } makes the method return the *updated*
   document instead of the original.
   ---------------------------------------------------------- */
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    (err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    }
  );
};

/* ----------------------------------------------------------
   10. Delete One Document: Model.findByIdAndRemove()
   ---------------------------------------------------------- */
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return done(err);
    done(null, removedPerson);
  });
};

/* ----------------------------------------------------------
   11. Delete Many Documents: Model.remove()
   ----------------------------------------------------------
   Remove every person whose name is "Mary". remove() returns
   an object describing the outcome (not the deleted docs).
   ---------------------------------------------------------- */
const removeManyPeople = (done) => {
  const nameToRemove = 'Mary';

  Person.remove({ name: nameToRemove }, (err, response) => {
    if (err) return done(err);
    done(null, response);
  });
};

/* ----------------------------------------------------------
   12. Chain Search Query Helpers
   ----------------------------------------------------------
   Find everyone who likes burritos, sort by name, limit to
   two results, and hide their age field. Chain .find(),
   .sort(), .limit(), .select(), then .exec() with the
   final callback.
   ---------------------------------------------------------- */
const queryChain = (done) => {
  const foodToSearch = 'burrito';

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

/* ----------------------------------------------------------
   Exports
   ---------------------------------------------------------- */
module.exports = {
  PersonModel: Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
