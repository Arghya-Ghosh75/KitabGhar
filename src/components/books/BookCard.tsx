import { useFavorites } from "@/context/FavoritesContext";

import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Book } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";


interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();


  return (
    <div className="book-card group">
      <div className="relative overflow-hidden">
        <Link to={`/book/${book.id}`}>
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {book.isBestSeller && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded">
              Best Seller
            </span>
          )}
          {book.isNewArrival && (
            <span className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-1 rounded">
              New
            </span>
          )}
          {book.originalPrice && (
            <span className="bg-charcoal text-cream text-xs font-semibold px-2 py-1 rounded">
              -{Math.round((1 - book.price / book.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full bg-card/90 hover:bg-card shadow-md"
            onClick={() => toggleFavorite(book)}
          >
            <Heart className={`h-4 w-4 ${isFavorite(book.id) ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            onClick={() => addToCart(book)}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-muted-foreground text-sm mb-1">{book.author}</p>
        <Link to={`/book/${book.id}`}>
          <h3 className="font-serif font-semibold text-foreground hover:text-primary transition-colors line-clamp-2 mb-2">
            {book.title}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(book.rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({book.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-primary">${book.price.toFixed(2)}</span>
          {book.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${book.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
