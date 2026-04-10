import { auth } from "@/auth";
import ProductCardComponent from "@/components/ProductComponent";
import { getAllProductService } from "@/service/product.service";

export default async function page() {

  const session = await auth();
  const products = await getAllProductService();
  console.log("this is products", session);
  return (
    <div>
      {products.map((product) => (
        <ProductCardComponent key={product.id} product={product} />
      ))}
    </div>
  );
}
