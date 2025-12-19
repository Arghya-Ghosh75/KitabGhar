import { BookOpen, Users, Award, Globe } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-coral-light via-background to-secondary py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              About FolioVerse
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're passionate about bringing the joy of reading to everyone, everywhere. 
              Our mission is to make quality eBooks accessible and affordable.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2025, FolioVerse started with a simple idea: everyone deserves access to great books. 
                  What began as a small collection of public domain classics has grown into a comprehensive 
                  digital library with over 10,000 titles.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we serve readers in over 50 countries, partnering with publishers and independent 
                  authors to bring you the best in fiction, non-fiction, and everything in between. 
                  Our commitment to quality, affordability, and customer satisfaction remains at the 
                  heart of everything we do.
                </p>
              </div>
              <div className="bg-muted rounded-2xl p-8">
                <img
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop"
                  alt="Library"
                  className="w-full rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center animate-fade-up">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground mb-1">10,000+</p>
                <p className="text-muted-foreground">eBooks Available</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground mb-1">50,000+</p>
                <p className="text-muted-foreground">Happy Readers</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground mb-1">4.9</p>
                <p className="text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground mb-1">50+</p>
                <p className="text-muted-foreground">Countries Served</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Quality Content</h3>
                <p className="text-muted-foreground">
                  Every book in our collection is carefully curated to ensure the highest quality reading experience.
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Fair Pricing</h3>
                <p className="text-muted-foreground">
                  We believe great books should be affordable. Our pricing ensures value without compromise.
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Customer First</h3>
                <p className="text-muted-foreground">
                  Your satisfaction is our priority. We're here to help you find your next favorite read.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
    </div>
  );
};

export default About;
