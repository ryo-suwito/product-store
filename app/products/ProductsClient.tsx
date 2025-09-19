'use client'
import { useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import ProductFilters from '../components/ProductFilters'
import { Product, Category } from '../types/products'

interface ProductsClientProps {
  initialProducts: Product[]
  categories: Category[]
}

export default function ProductsClient({ initialProducts, categories }: ProductsClientProps){
    const [selectedCategory, setSelectedCategory] = useState('')
    const [sortOrder, setSortOrder] = useState('')

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = [...initialProducts]

        if (selectedCategory) {
        filtered = filtered.filter(
            p => p.category.toLowerCase() === selectedCategory.toLowerCase()
        )
        }

        if (sortOrder === 'asc') filtered.sort((a, b) => a.price - b.price)
        else if (sortOrder === 'desc') filtered.sort((a, b) => b.price - a.price)

        return filtered
    }, [initialProducts, selectedCategory, sortOrder])

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <h1 className="text-3xl font-bold text-gray-900">
                Product Store
                </h1>
                <p className="mt-1 text-gray-600">
                I sell some stuffs over here.
                </p>
            </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <ProductFilters
                    categories={categories}
                    selectedCategory={selectedCategory}
                    sortOrder={sortOrder}
                    onCategoryChange={setSelectedCategory}
                    onSortChange={setSortOrder}
                />
                {filteredAndSortedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredAndSortedProducts.map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    </div>
                ) : (
                    <p>No Products</p>
                )}
            </main>
        </div>
    )
}