import fs from "node:fs";
import sql from "better-sqlite3";
import { cache } from "react";
import slugify from "slugify";
import xss from "xss";

const db = sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  //   throw new Error("Loading meals failed");
  return db.prepare("SELECT * FROM meals").all();

  // .get() - for single row
  // .run() - for writing data
  //. all() - for receiving multiple rows
}

export const getMeal = cache(async (slug) => {
  //   await new Promise((resolve) => setTimeout(resolve, 1500));
  // SQL Injection (Avoided)
  // Dynamic value used in statement
  return db.prepare("SELECT * FROM meals WHERE SLUG = ?").get(slug);
})

// Save meal data in database
// and image in public folder
export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const extension = meal.image.name.split(".").pop();
  const fileName = `${meal.slug}.${extension}`;

  //start: writing image to file
  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await meal.image.arrayBuffer(); // array buffer

  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error("Saving image failed!");
    }
  }); // array buffer to regular buffer
  //end

  meal.image = `/images/${fileName}`;

  db.prepare(`
      INSERT INTO meals 
        (title, summary, instructions, creator, creator_email, image, slug)
      VALUES(
        @title,
        @summary,
        @instructions,
        @creator,
        @creator_email,
        @image,
        @slug
      )
    `).run(meal);
}
