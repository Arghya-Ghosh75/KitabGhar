import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BookCard } from "@/components/books/BookCard";
import { getFeaturedBooks } from "@/lib/data";

export const FeaturedBooks = () => {
  const featuredBooks = getFeaturedBooks();

  return (
    <section className="py-16 md:py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="section-title mb-4">Featured Books</h2>
            <p className="text-muted-foreground max-w-2xl">
              Hand-picked selections from our editors that you simply can't miss.
            </p>
          </div>
          <Link
            to="/books?filter=featured"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline mt-4 md:mt-0"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredBooks.map((book, index) => (
            <div
              key={book.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
