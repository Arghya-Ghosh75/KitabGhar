import { Link } from "react-router-dom";
import { CheckCircle, Download, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const OrderSuccess = () => {
  const orderNumber = `BK${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="container mx-auto px-4 max-w-2xl text-center animate-fade-up">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Your order has been successfully placed.
          </p>
          <p className="text-muted-foreground mb-8">
            Order Number: <span className="font-semibold text-foreground">{orderNumber}</span>
          </p>

          <div className="bg-card rounded-xl p-6 mb-8">
            <h2 className="font-serif text-xl font-semibold mb-4">What's Next?</h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">1</span>
                </div>
                <div>
                  <p className="font-medium">Check Your Email</p>
                  <p className="text-sm text-muted-foreground">
                    We've sent a confirmation email with your receipt and download links.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">2</span>
                </div>
                <div>
                  <p className="font-medium">Download Your eBooks</p>
                  <p className="text-sm text-muted-foreground">
                    Click the download button below or use the links in your email.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">3</span>
                </div>
                <div>
                  <p className="font-medium">Start Reading!</p>
                  <p className="text-sm text-muted-foreground">
                    Open your eBooks on any device and enjoy your new reads.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-primary">
              <Download className="h-5 w-5 mr-2" />
              Download eBooks
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/books">
                Continue Shopping
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            Need help? <Link to="/contact" className="text-primary hover:underline">Contact our support team</Link>
          </p>
        </div>
      </main>
      
    </div>
  );
};

export default OrderSuccess;
