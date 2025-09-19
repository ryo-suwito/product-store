import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/products";

interface ProductCardProps {
    product: Product;
    priority?: boolean;
}

export default function ProductCard({product, priority = false}:ProductCardProps){
    return (
        <Link
            href={`/product/${product.id}`}
            className="group block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            prefetch={false}
        >
            <div className="relative aspect-square overflow-hidden rounded-t-lg">
                <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                priority={priority}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {product.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                    ${product.price}
                    </span>
                    {product.discountPercentage > 0 && (
                    <span className="text-sm text-gray-500 line-through">
                        ${Math.round(product.price / (1 - product.discountPercentage / 100))}
                    </span>
                    )}
                </div>
                </div>
            </div>
        </Link>
    )
}