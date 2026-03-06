import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative h-[80vh] w-full bg-gray-100 overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=2000" 
        alt="Hero Fashion" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-center text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">SUMMER COLLECTION</h1>
        <p className="text-xl md:text-2xl mb-8 font-light">Essential styles for the modern man.</p>
        <Link href="/product/1" className="bg-white text-black px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
          Shop Now
        </Link>
      </div>
    </div>
  );
}