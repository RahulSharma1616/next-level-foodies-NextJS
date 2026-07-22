const sql = require("better-sqlite3");
const db = sql("meals.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS meals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL, 
        image TEXT NOT NULL, 
        summary TEXT NOT NULL,
        instructions TEXT NOT NULL,
        creator TEXT NOT NULL,
        creator_email TEXT NOT NULL
    )`).run();

async function initData() {
  const stmt = db.prepare(`
                INSERT INTO meals  VALUES (
                    null, 
                    @slug, 
                    @title, 
                    @image, 
                    @summary, 
                    @instructions,
                    @creator,
                    @creator_email
                )
            `);

  for (const meal of dummyMeals) {
    stmt.run(meal);
  }
}

initData();

const dummyMeals = [
  {
    title: "Juicy Cheese Burger",
    slug: "juicy-cheese-burger",
    image: "/images/burger.jpg",
    summary:
      "A mouth-watering burger with a juicy patty and melted cheese, served in a soft bun.",
    instructions: `
      1. Prepare the patty:
         Mix mashed beans, breadcrumbs, salt, and pepper. Form into a patty.
<br><br>
      2. Cook the patty:
         Heat a pan with a bit of oil. Cook the patty for 2-3 minutes each side, until browned.
<br><br>
      3. Assemble the burger:
         Toast the burger bun halves. Place lettuce and tomato on the bottom half. Add the cooked patty and top with a slice of cheese.
<br><br>
      4. Serve:
         Complete the assembly with the top bun and serve hot.
    `,
    creator: "John Doe",
    creator_email: "johndoe@example.com",
  },
  {
    title: "Spicy Curry",
    slug: "spicy-curry",
    image: "/images/curry.jpg",
    summary:
      "A rich and spicy curry, infused with exotic spices, fresh vegetables, and creamy coconut milk.",
    instructions: `
      1. Chop vegetables:
         Cut carrots, potatoes, bell peppers, and beans into bite-sized pieces.
<br><br>
      2. Sauté vegetables:
         In a pan with oil, sauté the vegetables until they start to soften.
<br><br>
      3. Add curry paste:
         Stir in 2 tablespoons of curry paste and cook for another minute.
<br><br>
      4. Simmer with coconut milk:
         Pour in 500ml of coconut milk and bring to a simmer. Let it cook for about 15 minutes.
<br><br>
      5. Serve:
         Enjoy this creamy curry with rice or bread.
    `,
    creator: "Max Schwarz",
    creator_email: "max@example.com",
  },
  {
    title: "Homemade Dumplings",
    slug: "homemade-dumplings",
    image: "/images/dumplings.jpg",
    summary:
      "Tender dumplings filled with savory vegetables, steamed to perfection.",
    instructions: `
      1. Prepare the filling:
         Mix shredded cabbage, carrots, mushrooms, spring onions, and spices.
<br><br>
      2. Fill the dumplings:
         Place a spoonful of filling in the center of each dumpling wrapper. Wet the edges and fold to seal.
<br><br>
      3. Steam the dumplings:
         Arrange dumplings in a steamer. Steam for about 10 minutes.
<br><br>
      4. Serve:
         Enjoy these dumplings hot, with a dipping sauce of your choice.
    `,
    creator: "Emily Chen",
    creator_email: "emilychen@example.com",
  },
  {
    title: "Classic Mac n Cheese",
    slug: "classic-mac-n-cheese",
    image: "/images/macncheese.jpg",
    summary:
      "Creamy and cheesy macaroni, a comforting classic that's always a crowd-pleaser.",
    instructions: `
      1. Cook the macaroni:
         Boil macaroni according to package instructions until al dente.
<br><br>
      2. Prepare cheese sauce:
         In a saucepan, melt butter, add flour, and gradually whisk in milk until thickened. Stir in grated cheese until melted.
<br><br>
      3. Combine:
         Mix the cheese sauce with the drained macaroni.
<br><br>
      4. Bake:
         Transfer to a baking dish, top with breadcrumbs, and bake until golden.
<br><br>
      5. Serve:
         Serve hot, garnished with parsley if desired.
    `,
    creator: "Laura Smith",
    creator_email: "laurasmith@example.com",
  },
  {
    title: "Authentic Pizza",
    slug: "authentic-pizza",
    image: "/images/pizza.jpg",
    summary:
      "Hand-tossed pizza with a tangy tomato sauce, fresh toppings, and melted cheese.",
    instructions: `
      1. Prepare the dough:
         Knead pizza dough and let it rise until doubled in size.
<br><br>
      2. Shape and add toppings:
         Roll out the dough, spread tomato sauce, and add mushrooms, bell peppers, onions, olives, and cheese.
<br><br>
      3. Bake the pizza:
         Bake in a preheated oven at 220°C for about 15-20 minutes.
<br><br>
      4. Serve:
         Slice hot and enjoy with a sprinkle of basil leaves.
    `,
    creator: "Mario Rossi",
    creator_email: "mariorossi@example.com",
  },
  {
    title: "Wiener Schnitzel",
    slug: "wiener-schnitzel",
    image: "/images/schnitzel.jpg",
    summary:
      "Crispy, golden-brown breaded cutlet, served with a slice of lemon and a fresh side.",
    instructions: `
      1. Prepare the cutlet:
         Slice firm paneer into even pieces.
<br><br>
      2. Bread the cutlet:
         Coat each piece in flour, dip in beaten eggs, and then in breadcrumbs.
<br><br>
      3. Fry the cutlet:
         Heat oil in a pan and fry each cutlet until golden brown on both sides.
<br><br>
      4. Serve:
         Serve hot with a slice of lemon and a side of potato salad or greens.
 `,
    creator: "Franz Huber",
    creator_email: "franzhuber@example.com",
  },
  {
    title: "Fresh Tomato Salad",
    slug: "fresh-tomato-salad",
    image: "/images/tomato-salad.jpg",
    summary:
      "A light and refreshing salad with ripe tomatoes, fresh basil, and a tangy vinaigrette.",
    instructions: `
      1. Prepare the tomatoes:
         Slice fresh tomatoes and arrange them on a plate.
<br><br>
      2. Add herbs and seasoning:
         Sprinkle chopped basil, salt, and pepper over the tomatoes.
<br><br>
      3. Dress the salad:
         Drizzle with olive oil and balsamic vinegar.
<br><br>
      4. Serve:
         Enjoy this simple, flavorful salad as a side dish or light meal.
    `,
    creator: "Sophia Green",
    creator_email: "sophiagreen@example.com",
  },
];
