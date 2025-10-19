import Link from "next/link";
import { Button } from "@/components/ui/button";
import HeroAnimation from "@/components/cynapse/hero-animation";
import CynapseHeader from "@/components/cynapse/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900">
      <CynapseHeader />
      
      <main className="flex min-h-screen flex-col items-center justify-center relative overflow-hidden">
        {/* Hero Section */}
        <div className="w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center justify-center relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white leading-tight">
              Advanced AI Platform for{" "}
              <span className="text-indigo-400">Next-Generation Applications</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
              Harness the power of cutting-edge AI technology. Build, deploy, and scale intelligent applications.
            </p>
          </div>

          <div className="relative w-full h-[500px] md:h-[600px] mb-12">
            <HeroAnimation />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-lg px-8 py-6 h-auto rounded-full shadow-lg shadow-indigo-900/30 transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/dashboard">Get Started</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 hover:text-white text-lg px-8 py-6 h-auto rounded-full transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>

        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent to-black opacity-70"></div>
      </main>
    </div>
  );
}
