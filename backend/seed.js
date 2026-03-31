import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Property from "./models/Property.js";

dotenv.config(); // load .env variables before anything else

// sample data — these become real documents in MongoDB
const properties = [
  {
    title: "Modern Apartment in Kathmandu",
    description: "A beautiful modern apartment in the heart of the city.",
    location: "Kathmandu, Nepal",
    price: 15000000,
    picture_link: "https://placehold.co/600x400?text=Apartment",
  },
  {
    title: "Cozy Villa in Pokhara",
    description: "A peaceful villa with stunning mountain views.",
    location: "Pokhara, Nepal",
    price: 25000000,
    picture_link: "https://placehold.co/600x400?text=Villa",
  },
  {
    title: "Commercial Space in Lalitpur",
    description: "Prime commercial space in a busy market area.",
    location: "Lalitpur, Nepal",
    price: 50000000,
    picture_link: "https://placehold.co/600x400?text=Commercial",
  },
  {
    title: "Modern Apartment in Bhaktapur",
    description: "A beautiful modern apartment in the heart of the city.",
    location: "Bhaktapur, Nepal",
    price: 15000000,
    picture_link: "https://placehold.co/600x400?text=Apartment",
  },
  {
    title: "Cozy Villa in Nepalgunj",
    description: "A peaceful villa with stunning mountain views.",
    location: "Nepalgunj, Nepal",
    price: 25000000,
    picture_link: "https://placehold.co/600x400?text=Villa",
  },
  {
    title: "Commercial Space in Birgunj",
    description: "Prime commercial space in a busy market area.",
    location: "Birgunj, Nepal",
    price: 50000000,
    picture_link: "https://placehold.co/600x400?text=Commercial",
  },
  {
    title: "Modern Apartment in Banepa",
    description: "A beautiful modern apartment in the heart of the city.",
    location: "Banepa, Nepal",
    price: 15000000,
    picture_link: "https://placehold.co/600x400?text=Apartment",
  },
  {
    title: "Cozy Villa in Dolakha",
    description: "A peaceful villa with stunning mountain views.",
    location: "Dolakha, Nepal",
    price: 25000000,
    picture_link: "https://placehold.co/600x400?text=Villa",
  },
  {
    title: "Commercial Space in Chitwan",
    description: "Prime commercial space in a busy market area.",
    location: "Chitwan, Nepal",
    price: 50000000,
    picture_link: "https://placehold.co/600x400?text=Commercial",
  },
];

const seedDB = async () => {
  await connectDB();
  await Property.deleteMany({}); // clear existing properties - clear all before inserting new (to prevent duplicates)
  await Property.insertMany(properties); // insert seed data - takes an array of objects
  console.log("Database seeded!");
  await mongoose.disconnect(); // disconnect cleanly when done
};

seedDB();
