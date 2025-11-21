"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { year: "2020", cases: 3.8 },
  { year: "2021", cases: 4.0 },
  { year: "2022", cases: 4.2 },
  { year: "2023", cases: 4.5 },
]

export function Market() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Market Opportunity</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A rapidly growing market with significant unmet demand.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Rising Backlog:</h3>Pending Cases (in Million)
            <div className="h-[300px] w-full bg-slate-50 rounded-xl p-4 border border-slate-100">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b" }}
                    label={{ value: "Millions", angle: -90, position: "insideLeft", fill: "#64748b" }}
                  />
                  <Tooltip
                    cursor={{ fill: "#f1f5f9" }}
                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                  />
                  <Bar dataKey="cases" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
      
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-slate-50 border-none">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-slate-900 mb-1">80,000+</div>
                <div className="text-sm text-slate-600">Registered Lawyers</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 border-none">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-slate-900 mb-1">64</div>
                <div className="text-sm text-slate-600">District Courts + Supreme Court Division</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 border-none">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-slate-900 mb-1">170M</div>
                <div className="text-sm text-slate-600">Population</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 border-none">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-slate-900 mb-1">$250M</div>
                <div className="text-sm text-slate-600">Legal Spend SAM</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-blue-50 border-blue-100">
            <CardHeader>
              <CardTitle className="text-blue-900">TAM</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-600 mb-2">$1.2 Billion</div>
              <p className="text-blue-800 text-sm">Total Addressable Market</p>
            </CardContent>
          </Card>
          <Card className="bg-blue-50 border-blue-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs px-2 py-1 rounded-bl-lg">Target</div>
            <CardHeader>
              <CardTitle className="text-blue-900">SAM</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-600 mb-2">$250 Million</div>
              <p className="text-blue-800 text-sm">Serviceable Available Market</p>
            </CardContent>
          </Card>
          <Card className="bg-blue-50 border-blue-100">
            <CardHeader>
              <CardTitle className="text-blue-900">SOM</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-600 mb-2">$15 Million</div>
              <p className="text-blue-800 text-sm">Serviceable Obtainable Market</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 bg-slate-50 rounded-xl p-8 border border-slate-100">
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 text-center">
            Data Sources & Assumptions
          </h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-600 text-left max-w-4xl mx-auto">
            <div className="flex gap-3">
              <span className="font-bold text-blue-600">1.</span>
              <p>
                <span className="font-semibold text-slate-900">Case Backlog Data:</span> Supreme Court of Bangladesh
                Annual Reports (2023) & World Bank Justice Project Estimates.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-blue-600">2.</span>
              <p>
                <span className="font-semibold text-slate-900">Lawyer Enrolment:</span> Bangladesh Bar Council
                membership data & local bar association records.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-blue-600">3.</span>
              <p>
                <span className="font-semibold text-slate-900">Market Size (TAM/SAM):</span> Derived from average legal
                fees per case (BDT 20k-50k) multiplied by annual case filings.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-blue-600">4.</span>
              <p>
                <span className="font-semibold text-slate-900">Population Metrics:</span> Bangladesh Bureau of
                Statistics (BBS) Census 2022.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
