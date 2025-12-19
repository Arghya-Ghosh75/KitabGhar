import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BookCard } from "@/components/books/BookCard";
import { getBestSellers } from "@/lib/data";

export const BestSellers = () => {
  const bestSellers = getBestSellers();

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
              🔥 Trending Now
            </span>
            <h2 className="section-title mb-4">Best Sellers</h2>
            <p className="text-muted-foreground max-w-2xl">
              The most popular books that readers can't stop talking about.
            </p>
          </div>
          <Link
            to="/books?filter=bestseller"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline mt-4 md:mt-0"
          >
            View All Best Sellers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map((book, index) => (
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
