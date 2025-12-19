import { Link } from "react-router-dom";
import { BookOpen, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream-dark">
      {/* Newsletter Section */}
      <div className="bg-primary py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-serif text-2xl md:text-3xl text-primary-foreground mb-2">
            Subscribe to Our Newsletter
          </h3>
          <p className="text-primary-foreground/80 mb-6">
            Get the latest book recommendations and exclusive deals straight to your inbox!
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground text-foreground border-0"
            />
            <Button variant="secondary" className="bg-charcoal text-cream hover:bg-charcoal/90">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-semibold text-cream">
                Kitab<span className="text-primary">Ghar</span>
              </span>
            </Link>
            <p className="text-cream-dark/70 mb-4">
              Your premier destination for digital books. Discover, read, and grow with our curated collection of eBooks.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-cream-dark/70 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream-dark/70 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream-dark/70 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream-dark/70 hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/books" className="text-cream-dark/70 hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link to="/books?filter=bestseller" className="text-cream-dark/70 hover:text-primary transition-colors">Best Sellers</Link></li>
              <li><Link to="/books?filter=new" className="text-cream-dark/70 hover:text-primary transition-colors">New Arrivals</Link></li>
              <li><Link to="/about" className="text-cream-dark/70 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-cream-dark/70 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/books?category=fiction" className="text-cream-dark/70 hover:text-primary transition-colors">Fiction</Link></li>
              <li><Link to="/books?category=non-fiction" className="text-cream-dark/70 hover:text-primary transition-colors">Non-Fiction</Link></li>
              <li><Link to="/books?category=mystery" className="text-cream-dark/70 hover:text-primary transition-colors">Mystery & Thriller</Link></li>
              <li><Link to="/books?category=romance" className="text-cream-dark/70 hover:text-primary transition-colors">Romance</Link></li>
              <li><Link to="/books?category=sci-fi" className="text-cream-dark/70 hover:text-primary transition-colors">Sci-Fi & Fantasy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-cream-dark/70">49/2,Jessore Road, Fortune Township, A309</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-cream-dark/70">+91 7584084350</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-cream-dark/70">ghosharghya210@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream-dark/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-dark/50 text-sm">
              © 2025 ArghyaGhosh. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="text-cream-dark/50 hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-cream-dark/50 hover:text-primary transition-colors">Terms of Service</Link>
              <Link to="/faq" className="text-cream-dark/50 hover:text-primary transition-colors">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

