"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, DollarSign, TrendingUp, Users } from "lucide-react"
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const chartData = [
  {
    year: "Year 1 (Pilot)",
    revenue: 110000,
    netIncome: -40000,
  },
  {
    year: "Year 2 (Growth)",
    revenue: 600000,
    netIncome: 200000,
  },
  {
    year: "Year 3 (Scale)",
    revenue: 2040000,
    netIncome: 840000,
  },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function Financials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Financials & Business Model</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Sustainable revenue streams with high growth potential.
          </p>
        </div>

        {/* Revenue Model */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Updated card styling to use blue shades and appropriate text colors */}
          <Card className="border-blue-200 shadow-md bg-blue-50 hover:border-blue-400 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4 text-white shadow-sm">
                <Users className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-blue-900">Lawyer SaaS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700 mb-2">
                $15<span className="text-sm font-normal text-blue-600">/month</span>
              </div>
              <p className="text-blue-800/80">Subscription fee for law firms to use the management dashboard.</p>
            </CardContent>
          </Card>

          {/* Updated card styling to use a darker blue shade for visual hierarchy */}
          <Card className="border-blue-600 shadow-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4 text-white backdrop-blur-sm">
                <DollarSign className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Marketplace</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white mb-2">5-10%</div>
              <p className="text-blue-100">Commission on legal services booked through the platform.</p>
            </CardContent>
          </Card>

          {/* Updated card styling to use a medium blue shade */}
          <Card className="border-blue-200 shadow-md bg-blue-100 hover:border-blue-400 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4 text-white shadow-sm">
                <TrendingUp className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl font-bold text-blue-900">Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700 mb-2">$2 - $5</div>
              <p className="text-blue-800/80">Transaction fee per auto-generated legal document.</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-16 p-6">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-900">Revenue vs. Net Income Growth</h3>
            <p className="text-slate-600">Projected path to profitability over 3 years.</p>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} dy={10} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b" }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Bar dataKey="revenue" name="Total Gross Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={60} />
                <Line
                  type="monotone"
                  dataKey="netIncome"
                  name="Net Income (EBITDA)"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 6, fill: "#10b981", strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 8 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Projections Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-16">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">3-Year Projections</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-semibold text-slate-600">Metric</th>
                  <th className="p-4 font-semibold text-slate-900">Year 1 (Pilot)</th>
                  <th className="p-4 font-semibold text-slate-900">Year 2 (Growth)</th>
                  <th className="p-4 font-semibold text-slate-900">Year 3 (Scale)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 text-slate-600 font-medium">Active Lawyers (SaaS)</td>
                  <td className="p-4 text-slate-900">500</td>
                  <td className="p-4 text-slate-900">2,500</td>
                  <td className="p-4 text-slate-900">8,000</td>
                </tr>
                <tr>
                  <td className="p-4 text-slate-600 font-medium">Subscription Revenue</td>
                  <td className="p-4 text-slate-900">$90,000</td>
                  <td className="p-4 text-slate-900">$450,000</td>
                  <td className="p-4 text-slate-900">$1.44M</td>
                </tr>
                <tr>
                  <td className="p-4 text-slate-600 font-medium">Doc/Consult Transactions</td>
                  <td className="p-4 text-slate-900">10,000</td>
                  <td className="p-4 text-slate-900">75,000</td>
                  <td className="p-4 text-slate-900">300,000</td>
                </tr>
                <tr>
                  <td className="p-4 text-slate-600 font-medium">Transactional Revenue</td>
                  <td className="p-4 text-slate-900">$20,000</td>
                  <td className="p-4 text-slate-900">$150,000</td>
                  <td className="p-4 text-slate-900">$600,000</td>
                </tr>
                <tr className="bg-slate-50/50 font-semibold">
                  <td className="p-4 text-slate-900">Total Gross Revenue</td>
                  <td className="p-4 text-slate-900">$110,000</td>
                  <td className="p-4 text-slate-900">$600,000</td>
                  <td className="p-4 text-slate-900">$2.04M</td>
                </tr>
                <tr>
                  <td className="p-4 text-slate-600 font-medium">OpEx (Tech + Sales)</td>
                  <td className="p-4 text-slate-900">($150,000)</td>
                  <td className="p-4 text-slate-900">($400,000)</td>
                  <td className="p-4 text-slate-900">($1.2M)</td>
                </tr>
                <tr className="bg-blue-50/50">
                  <td className="p-4 text-blue-700 font-bold">Net Income (EBITDA)</td>
                  <td className="p-4 text-red-500">($40,000)</td>
                  <td className="p-4 text-green-600">$200,000</td>
                  <td className="p-4 text-green-600">$840,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Assumptions */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" /> Cost Structure
            </h4>
            <p className="text-sm text-slate-600">Lean team structure focused on product and sales.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" /> Breakeven
            </h4>
            <p className="text-sm text-slate-600">Projected to reach breakeven by Month 18.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" /> Pricing
            </h4>
            <p className="text-sm text-slate-600">Competitive pricing based on local market research.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
