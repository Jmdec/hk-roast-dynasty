import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-neutral-800 via-neutral-900 to-neutral-900">
      <div className="relative container mx-auto px-4 text-center">
        <div className="mb-4">
          <span className="text-white/70 text-sm tracking-[0.3em] uppercase font-semibold">
            Ready to Dine?
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg">
          Your Table Awaits
          <br />
          <span className="text-white">Authentic Japanese Cuisine</span>
        </h2>

        <p className="text-lg md:text-xl mb-10 text-white max-w-2xl mx-auto leading-relaxed">
          Reserve your seat today and savor the finest Japanese dishes, prepared
          fresh daily by our master chefs
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="text-base px-10 py-6 bg-neutral-700 hover:bg-neutral-700 text-white font-bold tracking-wider shadow-2xl hover:shadow-neutral-700/50 transition-all duration-300 hover:scale-105"
          >
            <Link href="/menu">Order Now</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-base px-10 py-6 border-2 border-neutral-700 text-white hover:bg-neutral-700 hover:border-neutral-700 bg-transparent font-bold tracking-wider transition-all duration-300 hover:scale-105"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>

        <div className="mt-12 text-white/60 text-sm tracking-wider">
          <span>一本槍 — HK Roast Dynasty</span>
        </div>
      </div>
    </section>
  );
}
