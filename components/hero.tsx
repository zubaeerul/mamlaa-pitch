"use client"

import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
      <style jsx global>{`
        @keyframes breathe {
          0%,
          100% {
            transform: scale(1);
            filter: drop-shadow(0 10px 8px rgb(59 130 246 / 0.1));
          }
          50% {
            transform: scale(1.02);
            filter: drop-shadow(0 25px 25px rgb(59 130 246 / 0.3));
          }
        }
        .animate-breathe {
          animation: breathe 4s ease-in-out infinite;
        }
      `}</style>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-green-100/50 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6">
            Redefining <span className="text-blue-600">Legal Trust</span>.
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Finding a verified lawyer should be as simple as booking a ride. We are the direct line of trust for <span className="text-blue-600"><strong>170
            million Bangladeshis</strong></span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white gap-2 h-12 px-8"
            >
              <Link href="/financials">
                Investment Data <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-50 gap-2 h-12 px-8 bg-transparent"
            >
              <Link href="/product">
                Platform Demo <Play className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="relative w-full max-w-md mx-auto mt-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-4 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-600">Live in Bangladesh</span>
            </div>

            <div className="relative w-full aspect-[0.85] animate-breathe">
              <Image
                src="/images/bangladesh-map-network-blue.png"
                alt="Bangladesh Map Network"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
