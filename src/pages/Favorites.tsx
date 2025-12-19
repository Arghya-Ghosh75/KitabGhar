import { Link } from "react-router-dom";
import { Heart, ShoppingCart, ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookCard } from "@/components/books/BookCard";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/FavoritesContext";

const Favorites = () => {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                <ArrowLeft className="h-4 w-4" />
                Back to Shopping
              </Link>
              <div className="h-6 w-px bg-border"></div>
              <div className="flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-500 fill-red-500" />
                <h1 className="text-3xl font-serif font-bold text-foreground">
                  My Favorites
                </h1>
              </div>
            </div>
            {favorites.length > 0 && (
              <Button
                variant="outline"
                onClick={clearFavorites}
                className="text-destructive hover:text-destructive"
              >
                Clear All
              </Button>
            )}
          </div>

          {/* Content */}
          {favorites.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-16 w-16 text-muted mx-auto mb-4" />
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-2">
                No favorites yet
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Start exploring our collection and add books to your favorites by clicking the heart icon.
              </p>
              <Link to="/books">
                <Button>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Browse Books
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <p className="text-muted-foreground mb-8">
                {favorites.length} {favorites.length === 1 ? 'book' : 'books'} in your favorites
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {favorites.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      
    </div>
  );
};

export default Favorites;
