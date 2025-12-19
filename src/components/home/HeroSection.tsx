import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Download, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  const headingWords = ["Discover", "Your", "Next", "Favorite", "Read"];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-coral-light via-background to-secondary py-16 md:py-24">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center md:text-left animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 fill-primary" />
              Over 10,000+ eBooks Available
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              {headingWords.map((word, index) => (
                <span
                  key={word}
                  className={index === 3 ? "text-primary block" : ""}
                >
                  {word}{" "}
                </span>
              ))}
            </h1>
            
            <p
              className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto md:mx-0"
            >
              Explore our vast collection of eBooks across all genres. From bestsellers to hidden gems, find your perfect book and start reading instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="btn-primary text-lg px-8">
                <Link to="/books">
                  Explore Books
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 border-2">
                <Link to="/books?filter=new">
                  New Arrivals
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div
              className="flex items-center justify-center md:justify-start gap-8 mt-12 pt-8 border-t border-border"
            >
              <div className="text-center">
                <p
                  className="text-3xl font-serif font-bold text-foreground"
                >
                  10K+
                </p>
                <p className="text-sm text-muted-foreground">eBooks</p>
              </div>
              <div className="text-center">
                <p
                  className="text-3xl font-serif font-bold text-foreground"
                >
                  50K+
                </p>
                <p className="text-sm text-muted-foreground">Happy Readers</p>
              </div>
              <div className="text-center">
                <p
                  className="text-3xl font-serif font-bold text-foreground"
                >
                  4.9
                </p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative pb-8 pl-8">
              {/* Main Book Stack */}
              <div className="relative z-10 flex items-end gap-4">
                <div className="w-32 md:w-40 transform -rotate-6 hover:rotate-0 transition-transform duration-500 shadow-2xl rounded-lg overflow-hidden animate-float">
                  <img
                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=450&fit=crop"
                    alt="Featured Book 1"
                    className="w-full aspect-[2/3] object-cover"
                  />
                </div>
                <div className="w-36 md:w-48 transform hover:scale-105 transition-transform duration-500 shadow-2xl rounded-lg overflow-hidden" style={{ animationDelay: "0.5s" }}>
                  <img
                    src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=350&h=525&fit=crop"
                    alt="Featured Book 2"
                    className="w-full aspect-[2/3] object-cover"
                  />
                </div>
                <div className="w-32 md:w-40 transform rotate-6 hover:rotate-0 transition-transform duration-500 shadow-2xl rounded-lg overflow-hidden animate-float" style={{ animationDelay: "1s" }}>
                  <img
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop"
                    alt="Featured Book 3"
                    className="w-full aspect-[2/3] object-cover"
                  />
                </div>
              </div>

              {/* Floating Elements */}
              <div
                className="absolute -top-4 -right-4 bg-card p-3 rounded-xl shadow-lg z-20 cursor-pointer hover:scale-105 transition-transform"
              >
                <Link to="/books" className="flex items-center gap-2 hover:bg-card/80 transition-colors rounded-lg p-1">
                  <Download className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Instant Download</span>
                </Link>
              </div>

              <div
                className="absolute -bottom-4 -left-4 bg-card p-3 rounded-xl shadow-lg z-20 cursor-pointer hover:scale-105 transition-transform"
              >
                <Link to="/books" className="flex items-center gap-2 hover:bg-card/80 transition-colors rounded-lg p-1">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Read Anywhere</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-background/90 via-secondary/80 to-background/90 backdrop-blur-md rounded-xl p-4 shadow-lg border border-border/50 marquee-container">
  <div className="marquee-track">

    {/* TEXT COPY 1 */}
    <span className="text-foreground font-bold text-lg md:text-xl lg:text-2xl px-20">
      🌟 Welcome to FolioVerse • Discover Your Next Favorite Book • Read Anywhere, Anytime • Instant Downloads • Best Prices Guaranteed • Join 50K+ Happy Readers 🌟
    </span>

    {/* TEXT COPY 2 (exact duplicate) */}
    <span className="text-foreground font-bold text-lg md:text-xl lg:text-2xl px-20">
      🌟 Welcome to FolioVerse • Discover Your Next Favorite Book • Read Anywhere, Anytime • Instant Downloads • Best Prices Guaranteed • Join 50K+ Happy Readers 🌟
    </span>

  </div>
</div>

      </div>
    </section>
  );
};
