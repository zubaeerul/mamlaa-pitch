import { CheckCircle2, Search, FileCheck, LayoutDashboard, Users2, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function Solution() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-4 px-4 py-1 text-sm">The Solution</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">A Dual-Sided Platform</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Connecting citizens with verified legal professionals through technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* For Mass People */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:border-blue-200 transition-colors">
            <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-xl mb-6">
              <Users2 className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">For Mass People</h3>
            <p className="text-slate-600 mb-8">
              Democratizing access to legal services for every citizen in Bangladesh.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900">Sanad Verification</h4>
                  <p className="text-sm text-slate-600">
                    Instantly verify lawyer credentials against Bar Council data.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Search className="h-6 w-6 text-blue-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900">Smart Lawyer Search</h4>
                  <p className="text-sm text-slate-600">Find lawyers by specialization, location, and rating.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FileCheck className="h-6 w-6 text-blue-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900">Auto-Docs Generator</h4>
                  <p className="text-sm text-slate-600">Create standard legal documents in minutes, not days.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* For Law Firms */}
          <div className="bg-slate-900 rounded-2xl p-8 shadow-lg text-white">
            <div className="inline-flex items-center justify-center p-3 bg-slate-800 rounded-xl mb-6">
              <LayoutDashboard className="h-8 w-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">For Law Firms (SaaS)</h3>
            <p className="text-slate-400 mb-8">Digital transformation tools to modernize legal practice management.</p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Client & Case Management</h4>
                  <p className="text-sm text-slate-400">
                    Track case dates, client details, and documents in one place.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Users2 className="h-6 w-6 text-blue-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Associate Delegation</h4>
                  <p className="text-sm text-slate-400">Assign tasks and monitor progress of junior associates.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="h-6 w-6 text-blue-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Financial Tracking</h4>
                  <p className="text-sm text-slate-400">Manage billing, expenses, and revenue reporting.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
