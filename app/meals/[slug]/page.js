export default async function MealsDeatailsPage({ params }) {
  return <h1>{(await params).slug}</h1>;
}
