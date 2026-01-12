// Load environment variables

require("dotenv").config();

// Import mongoose

const mongoose = require("mongoose");

// Async function to run all operations

async function main() {
  try {
    // Connect to MongoDB

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");

    // Clear collection for fresh start

    await mongoose.connection.db.dropCollection("people").catch(() => {});
    console.log("🗑️ Collection cleared (if existed)");

    // Create Schema

    const personSchema = new mongoose.Schema({
      name: { type: String, required: true },
      age: Number,
      favoriteFoods: [String],
    });

    // Create Model

    const Person = mongoose.model("Person", personSchema);

    // =========================
    // STEP 1: Create & Save ONE Person
    // =========================

    const singlePerson = new Person({
      name: "Abel",
      age: 25,
      favoriteFoods: ["biryani", "pizza"],
    });
    const savedPerson = await singlePerson.save();
    console.log("🟢 Step 1 — Saved one person:", savedPerson);

    // =========================
    // STEP 2: Create MANY People
    // =========================

    const arrayOfPeople = [
      { name: "John", age: 30, favoriteFoods: ["burger"] },
      { name: "Mary", age: 22, favoriteFoods: ["burrito"] },
      { name: "Peter", age: 40, favoriteFoods: ["burrito"] },
    ];
    const manyPeople = await Person.create(arrayOfPeople);
    console.log("🟢 Step 2 — Created many people:", manyPeople);

    // =========================
    // STEP 3: Find by Name
    // =========================

    const johns = await Person.find({ name: "John" });
    console.log("🟢 Step 3 — Found by name:", johns);

    // =========================
    // STEP 4: Find one by favorite food
    // =========================

    const burritoLover = await Person.findOne({ favoriteFoods: "burrito" });
    console.log("🟢 Step 4 — Found one by favorite food:", burritoLover);

    // =========================
    // STEP 5: Find by ID
    // =========================

    const personId = savedPerson._id; // use the ID of Abel
    const foundById = await Person.findById(personId);
    console.log("🟢 Step 5 — Found by ID:", foundById);

    // =========================
    // STEP 6: Classic Update (Find → Edit → Save)
    // =========================

    const personToUpdate = await Person.findById(personId);
    personToUpdate.favoriteFoods.push("hamburger");
    const updatedPerson = await personToUpdate.save();
    console.log("🟢 Step 6 — Updated person:", updatedPerson);

    // =========================
    // STEP 7: findOneAndUpdate
    // =========================

    const updatedAge = await Person.findOneAndUpdate(
      { name: "John" },
      { age: 20 },
      { new: true }
    );
    console.log("🟢 Step 7 — Updated age:", updatedAge);

    // =========================
    // STEP 8: Delete one by ID
    // =========================

    const deletedPerson = await Person.findByIdAndDelete(personId);
    console.log("🟢 Step 8 — Deleted person:", deletedPerson);

    // =========================
    // STEP 9: Delete many Mary
    // =========================

    const deleteResult = await Person.deleteMany({ name: "Mary" });
    console.log("🟢 Step 9 — Delete result:", deleteResult);

    // =========================
    // STEP 10: Chain query helpers
    // =========================

    const chainResult = await Person.find({ favoriteFoods: "burrito" })
      .sort("name")
      .limit(2)
      .select("-age");
    console.log("🟢 Step 10 — Chained query result:", chainResult);

    // Close connection

    await mongoose.connection.close();
    console.log("✅ MongoDB connection closed");

  } catch (error) {
    console.error("❌ Error:", error);
  }
}

// Run main

main();
