import { Link } from "react-router-dom";
import { Percent, Truck, Shield, HeadphonesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const PromoSection = () => {
  return (
    <>
      {/* CTA Banner */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-6">
            Get 30% Off Your First Order
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Join our community of book lovers and enjoy exclusive discounts, early access to new releases, and personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-charcoal text-cream hover:bg-charcoal/90 text-lg px-8">
              <Link to="/register">
                Sign Up Now
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary text-lg px-8">
              <Link to="/books">
                Browse Books
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Best Prices</h3>
              <p className="text-sm text-muted-foreground">Up to 80% off on selected titles</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Instant Delivery</h3>
              <p className="text-sm text-muted-foreground">Download immediately after purchase</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Secure Payment</h3>
              <p className="text-sm text-muted-foreground">100% secure checkout process</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeadphonesIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Dedicated customer support team</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
