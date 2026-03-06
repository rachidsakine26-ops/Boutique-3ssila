"use client";
import Link from 'next/link';
import { useCart } from '../cart/CartContext';
import { ShoppingBag, Menu, Search } from 'lucide-react';

export default function Navbar() {
  const { cart } = useCart();
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile Menu */}
          <div className="flex items-center md:hidden">
            <button className="p-2"><Menu className="w-6 h-6" /></button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tighter uppercase">
              MENS<span className="text-gray-400">.</span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            {['New Arrivals', 'T-Shirts', 'Jackets', 'Shoes', 'Accessories'].map((item) => (
              <Link key={item} href="#" className="text-sm font-medium hover:text-gray-500 transition-colors">
                {item}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-600 hover:text-black"><Search className="w-5 h-5" /></button>
            <Link href="/cart" className="relative text-gray-600 hover:text-black">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}