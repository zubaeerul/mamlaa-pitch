import { ExternalLink, Smartphone, Laptop, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Product() {
  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Platform Ecosystem</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Seamlessly integrated experiences for both citizens and legal professionals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Citizen App Visual */}
          <div className="relative mx-auto">
            <div className="absolute -inset-4 bg-blue-500/20 blur-xl rounded-full"></div>
            <div className="relative bg-slate-800 border border-slate-700 rounded-[2.5rem] p-4 w-[300px] h-[600px] shadow-2xl mx-auto">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-7 bg-slate-900 rounded-b-xl z-10"></div>
              <div className="bg-slate-900 h-full w-full rounded-[2rem] overflow-hidden flex flex-col">
                {/* Mock UI Header */}
                <div className="bg-blue-600 p-6 pt-12">
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                  </div>
                  <div className="h-8 w-3/4 bg-white/20 rounded mb-2"></div>
                  <div className="h-4 w-1/2 bg-white/20 rounded"></div>
                </div>
                {/* Mock UI Body */}
                <div className="p-4 flex-1 bg-slate-50">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="h-24 bg-white rounded-xl shadow-sm p-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full mb-2"></div>
                      <div className="h-3 w-3/4 bg-slate-200 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-xl shadow-sm p-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full mb-2"></div>
                      <div className="h-3 w-3/4 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                  <div className="h-32 bg-white rounded-xl shadow-sm mb-4 p-4">
                    <div className="h-4 w-1/2 bg-slate-200 rounded mb-3"></div>
                    <div className="space-y-2">
                      <div className="h-10 bg-slate-100 rounded-lg"></div>
                      <div className="h-10 bg-slate-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-6">
              <h3 className="text-xl font-bold flex items-center justify-center gap-2 mb-4">
                <Smartphone className="h-5 w-5 text-blue-400" /> For Customers
              </h3>
              {/* Added detailed feature list for Citizens */}
              <ul className="text-left space-y-3 max-w-xs mx-auto">
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>No-Login Lawyer Sanad Verification</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>Online & Offline Lawyer Consultation Booking</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>Auto-Generated Legal Documents</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Law Firm SaaS Visual */}
          <div className="relative">
            <div className="absolute -inset-4 bg-green-500/20 blur-xl rounded-3xl"></div>
            <div className="relative bg-slate-800 border border-slate-700 rounded-xl p-2 shadow-2xl">
              <div className="bg-slate-900 rounded-lg overflow-hidden aspect-video flex flex-col">
                {/* Mock Dashboard Header */}
                <div className="bg-slate-800 p-3 border-b border-slate-700 flex items-center gap-4">
                  <div className="w-32 h-6 bg-slate-700 rounded"></div>
                  <div className="flex-1"></div>
                  <div className="w-8 h-8 bg-slate-700 rounded-full"></div>
                </div>
                {/* Mock Dashboard Body */}
                <div className="flex-1 flex">
                  <div className="w-48 bg-slate-800/50 border-r border-slate-700 p-4 space-y-3">
                    <div className="h-4 w-3/4 bg-slate-700 rounded"></div>
                    <div className="h-4 w-full bg-slate-700 rounded"></div>
                    <div className="h-4 w-5/6 bg-slate-700 rounded"></div>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="h-24 bg-slate-800 rounded-lg border border-slate-700"></div>
                      <div className="h-24 bg-slate-800 rounded-lg border border-slate-700"></div>
                      <div className="h-24 bg-slate-800 rounded-lg border border-slate-700"></div>
                    </div>
                    <div className="h-48 bg-slate-800 rounded-lg border border-slate-700"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-6">
              <h3 className="text-xl font-bold flex items-center justify-center gap-2 mb-4">
                <Laptop className="h-5 w-5 text-green-400" /> For Law Firms
              </h3>
              {/* Added detailed feature list for Law Firms */}
              <ul className="text-left space-y-3 max-w-xs mx-auto">
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                  <span>Case Tracking</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                  <span>Task Assignment & Management</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                  <span>Client CRM</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                  <span>Financial Monitoring</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-12 px-8 text-lg">
            <Link href="https://mamlaa.vercel.app/" target="_blank">
              Launch Live Demo <ExternalLink className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
