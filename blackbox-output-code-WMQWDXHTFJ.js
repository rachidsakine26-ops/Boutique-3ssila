import Hero from '@/components/ui/Hero';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/lib/data';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      
      {/* Categories Strip */}
      <section className="py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['New Arrivals', 'Best Sellers', 'T-Shirts', 'Outerwear'].map((cat, i) => (
              <div key={i} className="bg-gray-50 p-8 text-center hover:bg-black hover:text-white transition-colors cursor-pointer">
                <h3 className="font-bold uppercase tracking-wider text-sm">{cat}</h3