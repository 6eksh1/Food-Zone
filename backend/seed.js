// seed.js
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import MenuItem from "./models/MenuItem.js";

const items = [
  { name: "Margherita Pizza", price: "₹299", image: "https://th.bing.com/th/id/OIP.xdqvtVeNlMQc-Tr89xebGwHaJQ?w=130&h=108", description: "Classic cheese & tomato" },
  { name: "Cheese Burger", price: "₹249", image: "https://th.bing.com/th/id/OIP.XRcAD8siNhJVBezvlIsTYwHaE7?w=140&h=108", description: "Juicy beef & cheese" },
  { name: "Chicken Biryani", price: "₹349", image: "https://th.bing.com/th/id/OIP.43iJhOw9YpqZSrnkQhu58AHaLH?w=76&h=108", description: "Fragrant biryani" },
  { name: "Pasta Alfredo", price: "₹199", image: "https://th.bing.com/th/id/OIP.tklF2lYQeho_OoGgCETjCwAAAA?w=138&h=108", description: "Creamy pasta" },
  { name: "Veg Sandwich", price: "₹149", image: "https://th.bing.com/th/id/OIP._lP_byUf2ye5q9t0bN7TbQAAAA?w=139&h=108", description: "Fresh veggies" },
  { name: "Cold Coffee", price: "₹99", image: "https://th.bing.com/th/id/OIP.8w-OKHpJZ5Rl-6dAVDQicwHaLH?w=120&h=108", description: "Iced coffee" },
];

async function seed() {
  await connectDB(process.env.MONGO_URI);
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(items);
  console.log("Seeded menu items");
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
