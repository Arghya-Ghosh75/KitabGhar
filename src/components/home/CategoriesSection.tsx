import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";

export const CategoriesSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Browse by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our wide range of categories and find the perfect book for every mood and interest.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/books?category=${category.id}`}
              className="group bg-card rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-primary/20 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="text-4xl mb-4 block">{category.icon}</span>
              <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">{category.bookCount} Books</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/books"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
