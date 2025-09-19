export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  availabilityStatus: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductPageProps {
  product: Product;
}

export interface Category {
    slug: string
}

export interface ProductsPageProps {
  initialProducts: Product[];
  categories: Category[];
}

export interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string;
  sortOrder: string;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
}