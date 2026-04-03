import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { Trash2, ArrowRight, ShoppingCart, HardDrive, User, Phone, X } from "lucide-react";
import { useState } from "react";
import { generatePDF, PDFConfig } from "@/lib/pdf-export";

interface CustomerInfo {
  name: string;
  phone: string;
}

export default function Cart() {
  const { state, removeItem, getTotalSize, getTotalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [customer, setCustomer] = useState<CustomerInfo>({ name: "", phone: "" });
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const validate = () => {
    const newErrors: Partial<CustomerInfo> = {};
    if (!customer.name.trim()) newErrors.name = "Name is required";
    if (!customer.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9+\-\s()]{7,20}$/.test(customer.phone.trim()))
      newErrors.phone = "Enter a valid phone number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckout = async () => {
    if (!validate()) return;
    setIsProcessing(true);
    try {
      const pdfConfig: PDFConfig = {
        companyName: "PIXEL PC",
        companyEmail: "pixelpc@gmail.com",
        companyPhone: "01559665337",
        customerName: customer.name,
        customerPhone: customer.phone,
        invoiceNumber: `ORD-${Date.now().toString().slice(-6)}`,
        taxRate: 0,
        currency: "$",
        footerText: "Thank you for your order! Contact us on WhatsApp for download details.",
      };
      await generatePDF(state.items, getTotalSize(), getTotalPrice(), pdfConfig);
      clearCart();
      setShowCheckoutModal(false);
      setCustomer({ name: "", phone: "" });
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen">
        <div className="h-16" />
        <div className="container mx-auto px-4 py-20">
          <div className="text-center space-y-6">
            <ShoppingCart className="w-16 h-16 mx-auto text-foreground/30" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Your Cart is Empty</h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Add some games to get started!</p>
            <Link
              to="/games"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              Browse Games
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="h-16" />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8 pb-20 lg:pb-8">
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div key={item.id} className="bg-card border border-border rounded-xl p-4 flex gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-border/50 flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground truncate">{item.title}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <HardDrive className="w-3 h-3 text-secondary" />
                    <span className="text-xs font-semibold text-secondary">{item.size}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 hover:bg-destructive/20 text-destructive rounded-lg transition-colors self-start"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24 space-y-4">
              <h2 className="text-xl font-bold text-foreground">Order Summary</h2>

              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between text-sm text-foreground/70">
                  <span>Games</span>
                  <span>{state.items.length}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-foreground">
                  <span className="flex items-center gap-1">
                    <HardDrive className="w-3.5 h-3.5 text-secondary" />
                    Total Size
                  </span>
                  <span className="text-secondary">{getTotalSize()}</span>
                </div>
              </div>

              <button
                onClick={() => setShowCheckoutModal(true)}
                disabled={isProcessing}
                className="w-full px-6 py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground font-bold rounded-lg transition-all hover:shadow-lg hover:shadow-primary/20 disabled:cursor-not-allowed"
              >
                Generate & Export PDF
              </button>

              <Link
                to="/games"
                className="block w-full px-6 py-3 bg-card border border-border hover:border-primary/50 text-foreground font-bold rounded-lg transition-all text-center"
              >
                Continue Shopping
              </Link>

              <div className="bg-muted/50 border border-border/50 rounded-lg p-4 space-y-2 text-xs text-foreground/60">
                <p className="font-medium">Your PDF will include:</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Your Name & Phone Number</li>
                  <li>Game ID, Name & Size</li>
                  <li>Total Storage Required</li>
                  <li>Contact Information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={() => !isProcessing && setShowCheckoutModal(false)}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <div
            className="relative z-10 w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Your Information</h2>
              <button
                onClick={() => !isProcessing && setShowCheckoutModal(false)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-foreground/60">
              Please enter your details before we generate your order PDF.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1.5 block">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={customer.name}
                    onChange={(e) => { setCustomer({ ...customer, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                    className={`w-full pl-10 pr-4 py-2.5 bg-muted border rounded-xl text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm ${errors.name ? "border-destructive" : "border-border"}`}
                  />
                </div>
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1.5 block">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                  <input
                    type="tel"
                    placeholder="e.g. 01012345678"
                    value={customer.phone}
                    onChange={(e) => { setCustomer({ ...customer, phone: e.target.value }); setErrors({ ...errors, phone: "" }); }}
                    onKeyDown={(e) => e.key === "Enter" && handleCheckout()}
                    className={`w-full pl-10 pr-4 py-2.5 bg-muted border rounded-xl text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm ${errors.phone ? "border-destructive" : "border-border"}`}
                  />
                </div>
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => !isProcessing && setShowCheckoutModal(false)}
                disabled={isProcessing}
                className="flex-1 py-2.5 bg-muted border border-border hover:border-foreground/30 text-foreground font-medium rounded-xl text-sm transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="flex-1 py-2.5 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground font-bold rounded-xl text-sm transition-all disabled:cursor-not-allowed"
              >
                {isProcessing ? "Processing..." : "Confirm & Export PDF"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
