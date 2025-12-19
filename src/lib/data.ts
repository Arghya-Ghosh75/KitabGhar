export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  description: string;
  coverImage: string;
  pdfUrl: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  bookCount: number;
}

export const categories: Category[] = [
  { id: "fiction", name: "Fiction", icon: "📚", bookCount: 245 },
  { id: "non-fiction", name: "Non-Fiction", icon: "📖", bookCount: 189 },
  { id: "mystery", name: "Mystery & Thriller", icon: "🔍", bookCount: 156 },
  { id: "romance", name: "Romance", icon: "💕", bookCount: 203 },
  { id: "sci-fi", name: "Sci-Fi & Fantasy", icon: "🚀", bookCount: 178 },
  { id: "biography", name: "Biography", icon: "👤", bookCount: 92 },
  { id: "self-help", name: "Self-Help", icon: "✨", bookCount: 134 },
  { id: "business", name: "Business", icon: "💼", bookCount: 87 },
];

export const books: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 12.99,
    originalPrice: 18.99,
    rating: 4.8,
    reviewCount: 2847,
    category: "fiction",
    description:
      "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    coverImage:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    price: 14.99,
    originalPrice: 21.99,
    rating: 4.9,
    reviewCount: 5621,
    category: "self-help",
    description:
      "An easy & proven way to build good habits & break bad ones. Tiny changes, remarkable results.",
    coverImage:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: "3",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 11.99,
    rating: 4.7,
    reviewCount: 3102,
    category: "mystery",
    description:
      "A shocking psychological thriller of a woman's act of violence against her husband—and of the therapist obsessed with uncovering her motive.",
    coverImage:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isBestSeller: true,
  },
  {
    id: "4",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    price: 13.99,
    originalPrice: 19.99,
    rating: 4.8,
    reviewCount: 4521,
    category: "fiction",
    description:
      "A painfully beautiful first novel that is at once a murder mystery, a coming-of-age narrative, and a celebration of nature.",
    coverImage:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isFeatured: true,
  },
  {
    id: "5",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 9.99,
    rating: 4.6,
    reviewCount: 8923,
    category: "business",
    description:
      "The landmark bestseller that has helped millions worldwide achieve success through its 13 principles of achievement.",
    coverImage:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isNewArrival: true,
  },
  {
    id: "6",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 15.99,
    originalPrice: 22.99,
    rating: 4.9,
    reviewCount: 2156,
    category: "sci-fi",
    description:
      "A lone astronaut must save the earth from disaster in this propulsive, cinematic thriller.",
    coverImage:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isNewArrival: true,
    isFeatured: true,
  },
  {
    id: "7",
    title: "Becoming",
    author: "Michelle Obama",
    price: 16.99,
    rating: 4.8,
    reviewCount: 6234,
    category: "biography",
    description:
      "An intimate, powerful, and inspiring memoir by the former First Lady of the United States.",
    coverImage:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isBestSeller: true,
  },
  {
    id: "8",
    title: "The Love Hypothesis",
    author: "Ali Hazelwood",
    price: 10.99,
    originalPrice: 15.99,
    rating: 4.5,
    reviewCount: 1876,
    category: "romance",
    description:
      "A contemporary romance novel with a fake-dating scenario set in the world of academia.",
    coverImage:
      "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    pdfUrl: "/pdfs/milk-and-honey.pdf",
    isNewArrival: true,
  },
];

export const getBooksByCategory = (categoryId: string) =>
  books.filter((book) => book.category === categoryId);

export const getFeaturedBooks = () =>
  books.filter((book) => book.isFeatured);

export const getBestSellers = () =>
  books.filter((book) => book.isBestSeller);

export const getNewArrivals = () =>
  books.filter((book) => book.isNewArrival);

export const getBookById = (id: string) =>
  books.find((book) => book.id === id);
