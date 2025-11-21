"use client"

import { useState } from "react"
import { Calculator, Zap, TrendingUp, RefreshCcw } from "lucide-react"

export function SafeSimulator() {
  // State variables
  const [investment, setInvestment] = useState(50000)
  const [futureVal, setFutureVal] = useState(10000000)

  // Fixed Constants
  const cap = 2500000
  const discount = 20
  const buybackMultiple = 2.5

  // Calculations
  const discountedVal = futureVal * (1 - discount / 100)
  const effectiveVal = Math.min(cap, discountedVal)
  const ownershipStake = investment / effectiveVal
  const valueOfStake = ownershipStake * futureVal
  const conversionRoi = valueOfStake / investment

  const buybackAmount = investment * buybackMultiple
  const buybackProfit = buybackAmount - investment

  // Formatting helper
  const formatCurrency = (val: number) => {
    return val.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    })
  }

  const formatPercent = (val: number) => {
    return val.toLocaleString("en-US", {
      style: "percent",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const formatMultiplier = (val: number) => {
    return (
      val.toLocaleString("en-US", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }) + "x"
    )
  }

  return (
    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 mt-12">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
          <Calculator className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Return on Investment Simulator</h2>
        <p className="text-slate-600">See how your investment grows with <strong>mamlaa</strong>.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Inputs & Terms (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Adjust Variables */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-8">
            {/* Investment Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-medium text-slate-700">Your Investment</label>
                <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                  {formatCurrency(investment)}
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="100000"
                step="5000"
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>$5k</span>
                <span>$100k</span>
              </div>
            </div>

            {/* Future Val Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-medium text-slate-700">Future Series A Valuation</label>
                <span className="font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-lg">
                  {formatCurrency(futureVal)}
                </span>
              </div>
              <input
                type="range"
                min="3000000"
                max="30000000"
                step="500000"
                value={futureVal}
                onChange={(e) => setFutureVal(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>$3M</span>
                <span>$30M</span>
              </div>
            </div>
          </div>

          {/* Card 2: Fixed Deal Parameters */}
          <div className="bg-slate-100 p-6 rounded-2xl space-y-4">
            <h4 className="font-semibold text-slate-900 mb-2">Fixed Deal Parameters</h4>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Valuation Cap</span>
              <span className="font-mono font-medium text-slate-900">$2,500,000</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Discount Rate</span>
              <span className="font-mono font-medium text-slate-900">20%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Buyback Multiple</span>
              <span className="font-mono font-medium text-slate-900">2.5x</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Outcomes (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card A: Scenario A: Equity Conversion */}
          <div className="bg-white rounded-2xl shadow-lg border border-purple-100 relative overflow-hidden">
            {/* Decorative Circle */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -mr-12 -mt-12 opacity-60" />

            <div className="p-8 pb-0 relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-purple-100 rounded-xl">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Scenario A: Equity Conversion (Series A)</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {/* Col 1: Effective Val */}
                <div>
                  <div className="text-sm font-medium text-slate-500 mb-2">Effective Valuation</div>
                  <div className="text-2xl font-bold text-slate-900">{formatCurrency(effectiveVal)}</div>
                  <div className="inline-block mt-2 px-2 py-0.5 text-xs font-semibold text-purple-700 bg-purple-100 rounded">
                    {effectiveVal === cap ? "Capped" : "Discounted"}
                  </div>
                </div>

                {/* Col 2: Your Stake */}
                <div>
                  <div className="text-sm font-medium text-slate-500 mb-2">Your Stake</div>
                  <div className="text-2xl font-bold text-slate-900">{formatPercent(ownershipStake)}</div>
                </div>

                {/* Col 3: ROI Multiplier */}
                <div className="flex flex-col justify-center">
                  <div className="text-sm font-medium text-slate-500 mb-2">ROI Multiplier</div>
                  <div className="inline-block border-2 border-purple-200 rounded-lg px-4 py-2 text-center">
                    <span className="text-2xl font-bold text-purple-700">{formatMultiplier(conversionRoi)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-purple-600 p-5 mx-8 mb-8 rounded-xl text-white flex justify-between items-center shadow-md relative z-10">
              <div>
                <div className="text-purple-200 text-sm font-medium mb-1">Value of Investment</div>
                <div className="text-3xl font-bold">{formatCurrency(valueOfStake)}</div>
              </div>
              <TrendingUp className="h-12 w-12 text-white opacity-50" />
            </div>
          </div>

          {/* Card B: Scenario B: Cash Buyback */}
          <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 opacity-90 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-emerald-100 rounded-xl shrink-0">
                <RefreshCcw className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Scenario B: Cash Buyback</h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              <div>
                <div className="text-sm font-medium text-slate-500 mb-1">Guaranteed Cash Payout</div>
                <div className="text-xl font-bold text-slate-900">{formatCurrency(buybackAmount)}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-slate-500 mb-1">Net Profit</div>
                <div className="text-xl font-bold text-emerald-600">+{formatCurrency(buybackProfit)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
