"use client";

export const metadata = {
  title: "Products | Products App",
  description: "Browse all products fetched from the FakeStore API",
};

export default function Error({ error }: { error: Error }) {
  return (
    <div style={{ padding: "18px", color: "red" }}>
    <h2>Oops! Something went wrong</h2>
      <p>{error.message}</p>
</div>
);
}