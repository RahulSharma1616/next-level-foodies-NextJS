import sql from "better-sqlite3";

const db = sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  //   throw new Error("Loading meals failed");
  return db.prepare("SELECT * FROM meals").all();

  // .get() - for single row
  // .run() - for writing data
  //. all() - for receiving multiple rows
}

export async function getMeal(slug) {
  //   await new Promise((resolve) => setTimeout(resolve, 1500));
  // SQL Injection (Avoided)
  // Dynamic value used in statement
  return db.prepare("SELECT * FROM meals WHERE SLUG = ?").get(slug);
}
