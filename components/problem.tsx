import { FileText, Scale, Users, XCircle, Clock, ShieldAlert } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Problem() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Legal 'Maze' of Bangladesh</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            The current legal system is fragmented, manual, and inaccessible for the average citizen.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4 text-red-600">
                <Users className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">The 'Dalal' Crisis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Citizens rely on unverified middlemen (Dalals) who charge exorbitant fees and provide no accountability,
                often leading to fraud.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                <FileText className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">Manual Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Simple deeds and agreements take days to process due to reliance on manual typists and physical
                paperwork.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mb-4 text-slate-600">
                <Scale className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">Analog Law Firms</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Lawyers operate without digital tools, relying on physical diaries for case dates, leading to missed
                deadlines and inefficiency.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Market Reality</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">4.2M+</div>
              <div className="text-sm font-medium text-slate-600 flex items-center justify-center gap-2">
                <Clock className="h-4 w-4" /> Pending Cases
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">80k+</div>
              <div className="text-sm font-medium text-slate-600 flex items-center justify-center gap-2">
                <Users className="h-4 w-4" /> Lawyers
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">0%</div>
              <div className="text-sm font-medium text-slate-600 flex items-center justify-center gap-2">
                <ShieldAlert className="h-4 w-4" /> Digital Verification
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">100%</div>
              <div className="text-sm font-medium text-slate-600 flex items-center justify-center gap-2">
                <XCircle className="h-4 w-4" /> Manual Process
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
