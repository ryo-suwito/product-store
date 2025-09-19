import ProductsClient from "./products/ProductsClient";
import { Product } from "@/app/types/products";
import { getAllProducts, getProductCategories } from "./lib/api";

export const metadata = {
    title: 'Product store',
    description: 'A fancy store selling product'
}

export default async function ProductsPage() {
    const data = await getAllProducts();
    const initialProducts: Product[] = data.products;
    const categories = await getProductCategories();
    return <ProductsClient initialProducts={initialProducts} categories={categories} />
}