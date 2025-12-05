import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/components/cart-context"
import { FloatingCart } from "@/components/floating-cart"

export default function Home() {
  return (
    <CartProvider>
      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <Products />
        <Footer />
        <FloatingCart />
      </main>
    </CartProvider>
  )
}
