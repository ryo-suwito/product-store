import { Product } from '@/app/types/products';
import Link from 'next/link';
import ImageCarousel from '@/app/components/ImageCarousel';
import ProductCard from '@/app/components/ProductCard';
import { getProductById, getProductsByCategory } from '@/app/lib/api';

interface ProductPageProps {
  params: {
    id: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);
  const data = await getProductsByCategory(product.category);
  const suggestedProducts = data.products;

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const originalPrice = product.discountPercentage > 0 
  ? Math.round(product.price / (1 - product.discountPercentage / 100))
  : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              Products
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600 capitalize">{product.category.replace('-', ' ')}</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium truncate">{product.title}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Product Images */}
            <div className="space-y-4">
              <ImageCarousel images={product.images} title={product.title} />
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
                  {product.brand}
                </span>
              </div>

              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.title}
                </h1>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                  {originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ${originalPrice}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">Category:</span>
                  <Link
                    href={`/?category=${encodeURIComponent(product.category)}`}
                    className="text-sm text-blue-600 hover:text-blue-800 capitalize"
                  >
                    {product.category.replace('-', ' ')}
                  </Link>
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors ${product.availabilityStatus.toLowerCase() === 'in stock'
                      ? 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200'
                      : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  disabled={product.availabilityStatus.toLowerCase() !== 'in stock'}
                >
                  {product.availabilityStatus.toLowerCase() === 'in stock'
                    ? 'Add to Cart'
                    : 'Out of Stock'
                  }
                </button>
              </div>
            </div>
          </div>
        </div>

        {suggestedProducts.length > 0 && (
          <div className="m-4">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Suggested Products
            </h2>
            <p className="text-gray-500 text-sm">
              You might also like these products based on your interests.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {suggestedProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  )
}