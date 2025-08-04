import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar hasBorderBottom={false} />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
        <div className="container mx-auto px-8 pt-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Archura Studio
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-2xl mx-auto">
              Creative digital studio crafting innovative web experiences and modern design solutions
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
              <Link 
                href="/rooms/front" 
                className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
              >
                Explore Studio
              </Link>
              <Link 
                href="/portfolio" 
                className="px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors"
              >
                View Portfolio
              </Link>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="text-center p-6">
              <h3 className="text-2xl font-bold mb-4">Design</h3>
              <p className="text-gray-400">Modern, clean, and innovative visual experiences</p>
            </div>
            <div className="text-center p-6">
              <h3 className="text-2xl font-bold mb-4">Development</h3>
              <p className="text-gray-400">Cutting-edge web technologies and performance</p>
            </div>
            <div className="text-center p-6">
              <h3 className="text-2xl font-bold mb-4">Strategy</h3>
              <p className="text-gray-400">Data-driven solutions for digital success</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
