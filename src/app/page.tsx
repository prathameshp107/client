import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Features />

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:24px_24px] opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to accelerate your research?</h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Join 10,000+ scientists using PrismLab to visualize their data.
          </p>
          <button className="px-8 py-4 bg-background text-primary font-bold rounded-lg hover:bg-background/90 transition-all shadow-xl transform hover:-translate-y-1">
            Start Your Free Trial
          </button>
          <p className="mt-4 text-sm text-primary-foreground/60">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
