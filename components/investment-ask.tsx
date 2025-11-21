"use client"

import { PieChart, Pie } from "recharts"
import { Award, Check, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { SafeSimulator } from "@/components/safe-simulator"

const chartConfig = {
  product: {
    label: "Product Development",
    color: "#3b82f6",
  },
  gtm: {
    label: "Go-To-Market",
    color: "#10b981",
  },
  ops: {
    label: "Ops & Legal",
    color: "#64748b",
  },
} satisfies ChartConfig

const data = [
  { name: "product", value: 40, fill: "var(--color-product)" },
  { name: "gtm", value: 40, fill: "var(--color-gtm)" },
  { name: "ops", value: 20, fill: "var(--color-ops)" },
]

export function InvestmentAsk() {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 pt-10">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Pre-Seed Round Open
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Investment Opportunity</h1>
          <p className="text-xl text-slate-600">
            Join us in digitizing the legal infrastructure for 170 million citizens.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Card 1: The Ask */}
            <div className="bg-white rounded-2xl shadow-sm p-8 relative overflow-hidden border border-slate-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16" />

              <h3 className="text-lg font-semibold text-slate-500 mb-2">The Ask</h3>
              <div className="text-5xl font-bold text-slate-900 mb-8">$50,000 USD</div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Instrument</div>
                  <div className="text-lg font-semibold text-slate-900">SAFE</div>
                  <div className="text-xs text-slate-400">Simple Agreement for Future Equity</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Runway</div>
                  <div className="text-lg font-semibold text-slate-900">12 Months</div>
                  <div className="text-xs text-slate-400">To achieve Seed milestones</div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium">
                <Award className="h-4 w-4" />
                Early Bird Terms Available
              </div>
            </div>

            {/* Card 2: Fund Utilization */}
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Use of Funds</h3>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-48 h-48 flex-shrink-0">
                  <ChartContainer config={chartConfig} className="w-full h-full">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        nameKey="name"
                        strokeWidth={0}
                      />
                      <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    </PieChart>
                  </ChartContainer>
                </div>
                <div className="flex-1 space-y-4">
                  {Object.entries(chartConfig).map(([key, config]) => {
                    const item = data.find((d) => d.name === key)
                    return (
                      <div key={key} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.color }} />
                          <span className="text-slate-600 font-medium">{config.label}</span>
                        </div>
                        <span className="font-bold text-slate-900">{item?.value}%</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Card 3: Deal Terms */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-6">Deal Terms</h3>
              <div className="flex justify-between items-center mb-8 pb-8 border-b border-slate-800">
                <div>
                  <div className="text-slate-400 text-sm mb-1">Valuation Cap</div>
                  <div className="text-3xl font-bold">$2.5M</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-sm mb-1">Discount</div>
                  <div className="text-3xl font-bold text-emerald-400">20%</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Key Investor Rights</div>
                <ul className="space-y-3">
                  {["Pro-rata rights", "Quarterly reporting", "Information rights"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="bg-emerald-500/20 p-1 rounded-full">
                        <Check className="h-3 w-3 text-emerald-400" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 4: Projected Metrics */}
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Projected Metrics</h3>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-sm text-slate-500 mb-1">CAC</div>
                  <div className="text-2xl font-bold text-slate-900">$40</div>
                  <div className="text-xs text-slate-400">Cost Per Lawyer Acquisition</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">LTV</div>
                  <div className="text-2xl font-bold text-slate-900">$540</div>
                  <div className="text-xs text-slate-400">3 Year Lifetime Value</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Burn Rate</div>
                  <div className="text-2xl font-bold text-slate-900">
                    $4.1k<span className="text-sm font-normal text-slate-500">/mo</span>
                  </div>
                  <div className="text-xs text-slate-400">Net Monthly Burn</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">LTV:CAC</div>
                  <div className="text-2xl font-bold text-emerald-600">13.5x</div>
                  <div className="text-xs text-slate-400">High Efficiency</div>
                </div>
              </div>
            </div>

            {/* Card 5: CTA */}
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100 text-center">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Discuss?</h3>
              <p className="text-slate-600 mb-6">Schedule a deep-dive call with our founders.</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg gap-2">
                <Mail className="h-5 w-5" />
                Investment Ask
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <SafeSimulator />
        </div>
      </div>
    </section>
  )
}
