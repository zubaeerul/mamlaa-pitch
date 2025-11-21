"use client"

import { CheckCircle2 } from "lucide-react"

export function Timeline() {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <style jsx global>{`
        @keyframes drawLine {
          from { height: 0%; }
          to { height: 100%; }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-line {
          animation: drawLine 4s ease-out forwards;
        }
        .animate-slide-left {
          opacity: 0;
          animation: slideInLeft 0.8s ease-out forwards;
        }
        .animate-slide-right {
          opacity: 0;
          animation: slideInRight 0.8s ease-out forwards;
        }
      `}</style>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Execution Roadmap</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our strategic plan to scale from pilot to international expansion.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 transform md:-translate-x-1/2">
            <div className="w-full bg-blue-600 animate-line"></div>
          </div>

          {/* Phase 1 (Left) */}
          <div
            className="relative flex flex-col md:flex-row items-center mb-16 animate-slide-left"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0 pl-20 md:pl-0 w-full">
              <h3 className="text-2xl font-bold text-slate-900">Months 1-3: MVP & Validation</h3>
              <h4 className="text-lg font-semibold text-blue-600 mb-4">Dhaka & Chittagong Only</h4>
              <ul className="space-y-2 inline-block text-left">
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Launch MVP with Sanad Verification.</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Onboard 500 top lawyers from Bar Associations.</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Deploy 10 most widely used documents.</span>
                </li>
              </ul>
            </div>
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 border-4 border-white shadow-lg z-10">
              <span className="text-white font-bold text-lg">1</span>
            </div>
            <div className="flex-1 md:pl-12 hidden md:block"></div>
          </div>

          {/* Phase 2 (Right) */}
          <div
            className="relative flex flex-col md:flex-row items-center mb-16 animate-slide-right"
            style={{ animationDelay: "1.0s" }}
          >
            <div className="flex-1 md:pr-12 hidden md:block"></div>
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-blue-600 shadow-lg z-10">
              <span className="text-blue-600 font-bold text-lg">2</span>
            </div>
            <div className="flex-1 md:pl-12 pl-20 w-full">
              <h3 className="text-2xl font-bold text-slate-900">Months 4-12: Expansion & SaaS V1.0</h3>
              <h4 className="text-lg font-semibold text-blue-600 mb-4">Nationwide Reach</h4>
              <ul className="space-y-2">
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>All District, Supreme Court Divisions & Special Courts.</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>mamlaa</strong> SaaS V1.0 Deployment for Law Firms.
                  </span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Deploy 20 new document templates.</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Milestone: 10k Verified Docs, 500 Firms Onboarded.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Phase 3 (Left) */}
          <div
            className="relative flex flex-col md:flex-row items-center mb-16 animate-slide-left"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0 pl-20 md:pl-0 w-full">
              <h3 className="text-2xl font-bold text-slate-900">Year 2: Scale & SaaS V2.0</h3>
              <h4 className="text-lg font-semibold text-blue-600 mb-4">Deep Tech Integration</h4>
              <ul className="space-y-2 inline-block text-left">
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>
                    SaaS V2.0 with full-fledged task management, in-platform communication, secured cloud server &
                    Intelligent Editor for custom documents.
                  </span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>mamlaa</strong> SaaS iOS & Android app for on-the-go task management.
                  </span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Bangla AI-enabled Voice Search (NLP) for mass accessibility.</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Milestone: 2500 registered Law Firms, $0.6M ARR & Series A Funding.
                  </span>
                </li>
              </ul>
            </div>
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 border-4 border-white shadow-lg z-10">
              <span className="text-white font-bold text-lg">3</span>
            </div>
            <div className="flex-1 md:pl-12 hidden md:block"></div>
          </div>

          {/* Phase 4 (Right) */}
          <div
            className="relative flex flex-col md:flex-row items-center animate-slide-right"
            style={{ animationDelay: "2.0s" }}
          >
            <div className="flex-1 md:pr-12 hidden md:block"></div>
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-blue-600 shadow-lg z-10">
              <span className="text-blue-600 font-bold text-lg">4</span>
            </div>
            <div className="flex-1 md:pl-12 pl-20 w-full">
              <h3 className="text-2xl font-bold text-slate-900">Year 3: Cross-Border</h3>
              <h4 className="text-lg font-semibold text-blue-600 mb-4">International Expansion</h4>
              <ul className="space-y-2">
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Expansion to Potential Countries (Pakistan, Sri Lanka, Nepal, Nigeria, Kenya)</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Predictive Justice AI (Case Outcome Analysis).</span>
                </li>
                <li className="flex items-start text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Milestone: $2M ARR & Series B Funding.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
