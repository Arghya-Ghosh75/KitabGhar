import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Share2, ChevronRight, Download, Shield, BookOpen } from "lucide-react";
import { BookCard } from "@/components/books/BookCard";
import { getBookById, books } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const book = getBookById(id || "");
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col">
        
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif font-semibold mb-4">Book Not Found</h1>
            <Link to="/books" className="text-primary hover:underline">
              Browse all books
            </Link>
          </div>
        </main>
        
      </div>
    );
  }

  const relatedBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/books" className="hover:text-primary">Shop</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{book.title}</span>
          </nav>

          {/* Product Section */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Image */}
            <div className="animate-fade-up">
              <div className="sticky top-24 bg-muted rounded-2xl p-8 flex items-center justify-center">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="max-w-full max-h-[500px] object-contain rounded-lg shadow-2xl"
                />
              </div>
            </div>

            {/* Details */}
            <div className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                {book.isBestSeller && (
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Best Seller
                  </span>
                )}
                {book.isNewArrival && (
                  <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    New Arrival
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
                {book.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">by {book.author}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(book.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{book.rating}</span>
                <span className="text-muted-foreground">({book.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-bold text-primary">${book.price.toFixed(2)}</span>
                {book.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ${book.originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-primary/10 text-primary text-sm font-semibold px-2 py-1 rounded">
                      Save {Math.round((1 - book.price / book.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                {book.description}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="flex-1 btn-primary text-lg"
                  onClick={() => addToCart(book)}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2"
                  onClick={() => toggleFavorite(book)}
                >
                  <Heart className={`h-5 w-5 mr-2 ${isFavorite(book.id) ? "fill-red-500 text-red-500" : ""}`} />
                  Wishlist
                </Button>
                <Button variant="outline" size="icon" className="border-2">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-xl">
                <div className="text-center">
                  <Download className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-sm font-medium">Instant Download</p>
                </div>
             



<a
  href={book.pdfUrl}
  target="_blank"
  rel="noopener noreferrer"
  onClick={(e) => e.stopPropagation()}
  className="text-center cursor-pointer relative z-50"
>
  <BookOpen className="h-6 w-6 mx-auto text-primary mb-2" />
  <p className="text-sm font-medium">READ</p>
</a>



                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="text-sm font-medium">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="description" className="mb-16">
            <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="details"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
              >
                Details
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
              >
                Reviews ({book.reviewCount})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="pt-6">
              <div className="prose max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This eBook is available for instant download after purchase. You'll receive the file in both PDF and EPUB formats, compatible with all major e-readers and devices. Start reading within seconds of completing your purchase.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="details" className="pt-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium">eBook (PDF, EPUB)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Author</span>
                  <span className="font-medium">{book.author}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium capitalize">{book.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Language</span>
                  <span className="font-medium">English</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Pages</span>
                  <span className="font-medium">324</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">File Size</span>
                  <span className="font-medium">2.4 MB</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="pt-6">
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  This book has {book.reviewCount} reviews with an average rating of {book.rating} stars.
                </p>
                <Button variant="outline">Write a Review</Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Related Books */}
          {relatedBooks.length > 0 && (
            <section>
              <h2 className="section-title mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedBooks.map((relatedBook) => (
                  <BookCard key={relatedBook.id} book={relatedBook} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      
    </div>
  );
};

export default BookDetail;
