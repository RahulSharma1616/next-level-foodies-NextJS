"use client";
import { useFormStatus } from "react-dom";

// dummy useFormStatus -> uses parent form to calculate pending state
export default function MealsFormSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Share Meal"}
    </button>
  );
}
