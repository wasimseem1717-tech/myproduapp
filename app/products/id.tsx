import Link from "next/link";
import Image from "next/image";



async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products",{
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}
export default async function ProductsPage() {
  const products = await getProducts();
  return (
    
    <div style={{background:"white" ,padding: "20px" }}>
      <h1>Products</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.map((product: any) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "19px",
              color:"black",
              borderRadius: "8px",
              textAlign: "center",
            }}>
                
            <Link href={`/products/${product.id}`}>
              <Image src={product.image} alt={product.title} width={150} height={150} />
              <h3 className="text-bold, color-black">{product.title}</h3>
            </Link>
            <p>₹{product.price}</p>
    
          </div>
        ))}
      </div>
    </div>
  );
}

