import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { BookCard } from "@/components/books/BookCard";
import { getNewArrivals } from "@/lib/data";

export const NewArrivals = () => {
  const newArrivals = getNewArrivals();

  return (
    <section className="py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Just Arrived
            </span>
            <h2 className="section-title mb-4">New Arrivals</h2>
            <p className="text-muted-foreground max-w-2xl">
              Fresh releases hot off the press. Be the first to read these new titles.
            </p>
          </div>
          <Link
            to="/books?filter=new"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline mt-4 md:mt-0"
          >
            See All New Arrivals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {newArrivals.map((book, index) => (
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
