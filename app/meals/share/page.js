"use client";
import { useActionState } from "react";

import ImagePicker from "@/components/meals/image-picker";
// import MealsFormSubmitButton from "@/components/meals/meals-form-submit-button";
import { shareMeal } from "@/lib/action";

import classes from "./page.module.css";

export default function ShareMealPage() {
  const [state, formAction, isPending] = useActionState(shareMeal, { message: null });

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={formAction}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Your name</label>
              <input autoComplete="name" type="text" id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input autoComplete="email" type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Title</label>
            <input autoComplete="off" type="text" id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Short Summary</label>
            <textarea
              rows={2}
              type="text"
              id="summary"
              name="summary"
              required
              autoComplete="off"
            />
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            <textarea
              id="instructions"
              name="instructions"
              rows="10"
              required
              autoComplete="off"
            ></textarea>
          </p>
          <ImagePicker label={"Your image"} name={"image"} resetTrigger={state.message} />
          {state.message && <p></p>}
          <p className={classes.actions}>
            <button type="submit" disabled={isPending}>
              {isPending ? "Submitting..." : "Share Meal"}
            </button>
          </p>
        </form>
      </main>
    </>
  );
}
