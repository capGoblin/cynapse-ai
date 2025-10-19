import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Brain, Zap, Shield, Target } from "lucide-react";
import CynapseHeader from "@/components/cynapse/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900 text-white">
      <CynapseHeader />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <Button variant="outline" size="sm" asChild className="mr-4 border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 hover:text-white">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-3xl font-bold text-white">About Cynapse AI</h1>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Revolutionizing AI Development</h2>
            <p className="text-lg text-zinc-300 mb-6">
              Cynapse AI is a cutting-edge platform designed to accelerate AI development and deployment. 
              We provide the tools, infrastructure, and expertise needed to build next-generation intelligent applications.
            </p>
            <p className="text-zinc-400 mb-8">
              Our platform combines advanced machine learning capabilities with enterprise-grade security 
              and scalability, enabling developers and organizations to harness the full potential of AI technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader className="text-center">
                <Brain className="h-8 w-8 text-indigo-400 mx-auto mb-2" />
                <CardTitle className="text-white text-lg">Advanced AI</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-zinc-400 text-center">
                  State-of-the-art machine learning models and algorithms
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader className="text-center">
                <Zap className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <CardTitle className="text-white text-lg">High Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-zinc-400 text-center">
                  Optimized for speed and efficiency in production environments
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader className="text-center">
                <Shield className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <CardTitle className="text-white text-lg">Secure</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-zinc-400 text-center">
                  Enterprise-grade security and privacy protection
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader className="text-center">
                <Target className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <CardTitle className="text-white text-lg">Precise</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-zinc-400 text-center">
                  Accurate predictions and reliable results
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8">
            <h3 className="text-xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-zinc-300 mb-4">
              To democratize AI technology and make it accessible to developers and organizations of all sizes. 
              We believe that artificial intelligence should be a tool that empowers human creativity and innovation.
            </p>
            <p className="text-zinc-400">
              By providing intuitive tools, comprehensive documentation, and robust infrastructure, 
              we're building the foundation for the next generation of intelligent applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}