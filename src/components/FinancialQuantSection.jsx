import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  BarChart3, 
  LineChart, 
  Download, 
  FileSpreadsheet, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  DollarSign, 
  Layers, 
  Target, 
  Activity,
  ArrowUpRight
} from 'lucide-react';

export default function FinancialQuantSection() {
  const [activeTab, setActiveTab] = useState('dcf');

  // Exact data from DCF_Model_Unlisted_Company.xlsx
  const dcfYears = [
    { year: 'FY25 (Y1)', darkStores: 280, dailyOrders: 1050, aov: 415, gmv: 1769.5, grossRev: 389.3, cogs: -292.0, ebitda: -45.0, capex: -42.0, ufcf: -72.5 },
    { year: 'FY26 (Y2)', darkStores: 420, dailyOrders: 1220, aov: 440, gmv: 3051.8, grossRev: 701.9, cogs: -512.4, ebitda: -8.0, capex: -48.0, ufcf: -42.1 },
    { year: 'FY27 (Y3)', darkStores: 580, dailyOrders: 1380, aov: 470, gmv: 4712.5, grossRev: 1131.0, cogs: -803.0, ebitda: 45.0, capex: -52.0, ufcf: 12.4 },
    { year: 'FY28 (Y4)', darkStores: 720, dailyOrders: 1510, aov: 495, gmv: 6504.9, grossRev: 1626.2, cogs: -1122.1, ebitda: 142.0, capex: -45.0, ufcf: 94.8 },
    { year: 'FY29 (Y5)', darkStores: 850, dailyOrders: 1600, aov: 520, gmv: 8073.8, grossRev: 2099.2, cogs: -1406.5, ebitda: 254.0, capex: -38.0, ufcf: 186.2 }
  ];

  // Exact 2D Sensitivity Matrix from DCF sheet
  const sensitivityMatrix = [
    { wacc: '11.5% (Low Cost)', g40: '$5.2B', g45: '$5.6B', g50: '$6.1B', g55: '$6.7B', g60: '$7.4B' },
    { wacc: '12.0% (Macro Fav)', g40: '$4.8B', g45: '$5.1B', g50: '$5.5B', g55: '$6.0B', g60: '$6.6B' },
    { wacc: '12.5% (Moderate)', g40: '$4.4B', g45: '$4.7B', g50: '$5.0B', g55: '$5.4B', g60: '$5.9B' },
    { wacc: '13.2% (Base Case)', g40: '$4.0B', g45: '$4.2B', g50: '$4.5B', g55: '$4.8B', g60: '$5.2B', isBase: true },
    { wacc: '14.0% (Conservative)', g40: '$3.6B', g45: '$3.8B', g50: '$4.0B', g55: '$4.3B', g60: '$4.6B' },
    { wacc: '14.5% (Stress Test)', g40: '$3.3B', g45: '$3.5B', g50: '$3.7B', g55: '$3.9B', g60: '$4.2B' }
  ];

  // Exact data from CCA SHEET (of cipla).xlsx
  const ccaCompanies = [
    { name: 'Cipla Limited (Target)', ticker: 'CIPLA', price: 1452.50, shares: 80.7, eqVal: 117172, netDebt: 8000, ev: 125172, revenue: 27548, ebitda: 8980, netInc: 5272, eps: 65.33, evRev: '4.54x', evEbitda: '13.94x', pe: '22.23x', isTarget: true },
    { name: 'Sun Pharmaceutical', ticker: 'SUNPHARMA', price: 1444.00, shares: 240.1, eqVal: 346704, netDebt: 29000, ev: 375704, revenue: 52578, ebitda: 15500, netInc: 10930, eps: 45.52, evRev: '7.15x', evEbitda: '24.24x', pe: '31.72x' },
    { name: 'Dr. Reddy\'s Laboratories', ticker: 'DRREDDY', price: 2383.20, shares: 83.3, eqVal: 198527, netDebt: 17000, ev: 215527, revenue: 32554, ebitda: 9230, netInc: 5654, eps: 67.88, evRev: '6.62x', evEbitda: '23.35x', pe: '35.11x' },
    { name: 'Mankind Pharma', ticker: 'MANKIND', price: 2453.40, shares: 41.2, eqVal: 101080, netDebt: 7500, ev: 108580, revenue: 14278, ebitda: 3629, netInc: 1938, eps: 47.04, evRev: '7.60x', evEbitda: '29.92x', pe: '52.16x' }
  ];

  const ccaBenchmarks = [
    { metric: 'EV / Revenue', high: '7.60x', p75: '7.26x', avg: '6.48x', median: '6.88x', p25: '6.10x', low: '4.54x' },
    { metric: 'EV / EBITDA', high: '29.92x', p75: '25.66x', avg: '22.86x', median: '23.79x', p25: '21.00x', low: '13.94x' },
    { metric: 'P / E Multiple', high: '52.16x', p75: '39.37x', avg: '35.31x', median: '33.42x', p25: '29.35x', low: '22.23x' }
  ];

  // Exact data from ADF -test.xlsx (ARIMA sheet)
  const arimaStats = {
    target: "CIPLA Historical Daily Equity Price",
    observations: 1235,
    multipleR: 0.997155,
    rSquare: 0.994318,
    adjRSquare: 0.994314,
    stdError: 18.3243,
    arCoeff: 0.997155,
    maCoeff: 0.026713,
    fStat: 3.27138,
    significanceF: "3.83E-02 (p < 0.05)"
  };

  return (
    <section id="quant-analysis" className="py-24 bg-white dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B]">
      {/* Subtle background ambient styling */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Section 5 // Core Quantitative Models</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-grotesk font-extrabold tracking-tight text-slate-900 dark:text-white">
            Financial & Quantitative Analysis
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Institutional-grade financial modeling, relative valuation benchmarking, and econometric time-series forecasting built on verified datasets.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          <button
            onClick={() => setActiveTab('dcf')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeTab === 'dcf'
                ? 'bg-[#1B263B] text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-slate-100 dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            <DollarSign className="w-4 h-4 text-gold" />
            <span>A. Zepto 5-Year DCF Valuation</span>
          </button>

          <button
            onClick={() => setActiveTab('cca')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeTab === 'cca'
                ? 'bg-[#1B263B] text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-slate-100 dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-gold" />
            <span>B. Cipla Comparable Company Analysis (CCA)</span>
          </button>

          <button
            onClick={() => setActiveTab('arima')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeTab === 'arima'
                ? 'bg-[#1B263B] text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-slate-100 dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            <LineChart className="w-4 h-4 text-gold" />
            <span>C. ARIMA Time-Series & ADF Stationarity</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          {/* TAB 1: ZEPTO DCF VALUATION */}
          {activeTab === 'dcf' && (
            <motion.div
              key="dcf"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Header Card */}
              <div className="bg-[#FAF8F5] dark:bg-[#0F1523] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#223049]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-burgundy/10 text-burgundy dark:bg-burgundy/30 dark:text-[#EFA4AD]">
                        Discounted Cash Flow Framework
                      </span>
                      <span className="text-xs text-slate-500 font-mono">Currency: INR Crores (₹ Cr)</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-bold mt-2 text-slate-900 dark:text-white">
                      Zepto 5-Year DCF Valuation & Unit Economics
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-3xl text-sm sm:text-base">
                      A rigorous 5-year financial model examining dark store throughput, delivery rider logistics, average order value expansion, and terminal multiple sensitivity across WACC and terminal growth rates.
                    </p>
                  </div>

                  <a
                    href="/downloads/DCF_Model_Unlisted_Company.xlsx"
                    download="DCF_Model_Unlisted_Company.xlsx"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-dark text-slate-950 font-bold text-sm shadow-md transition-all shrink-0 self-start lg:self-center"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download Model (.xlsx)</span>
                  </a>
                </div>

                {/* Key Financial Assumptions Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Terminal Growth (g)</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-gold-dark dark:text-gold mt-1">5.5%</div>
                    <div className="text-xs text-slate-500 mt-0.5">Quick-Commerce CAGR</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">WACC Benchmark</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-gold-dark dark:text-gold mt-1">13.2%</div>
                    <div className="text-xs text-slate-500 mt-0.5">Emerging market risk adj.</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Dark Store Count</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">280 → 850</div>
                    <div className="text-xs text-slate-500 mt-0.5">Network expansion (FY25-29)</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">EBITDA Breakeven</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">Year 3</div>
                    <div className="text-xs text-slate-500 mt-0.5">+₹45 Cr operating profit</div>
                  </div>
                </div>

                {/* 5-Year Projection Line Items Table */}
                <div className="mt-8 overflow-x-auto">
                  <div className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gold" />
                    <span>5-Year Operational & Cash Flow Forecast (INR Crores)</span>
                  </div>
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[650px]">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#243450] text-slate-500 dark:text-slate-400 font-mono text-xs">
                        <th className="py-2.5 px-3">Metric / Line Item</th>
                        {dcfYears.map(y => (
                          <th key={y.year} className="py-2.5 px-3 text-right">{y.year}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#1C283E]">
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">Active Dark Stores</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono">{y.darkStores}</td>)}
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">Daily Orders / Store</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono">{y.dailyOrders}</td>)}
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">Average Order Value (₹)</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono">₹{y.aov}</td>)}
                      </tr>
                      <tr className="bg-slate-50/70 dark:bg-[#121A2B]/60 font-semibold">
                        <td className="py-2.5 px-3 text-slate-900 dark:text-white">Gross Merchandise Value (GMV)</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono">₹{y.gmv.toFixed(1)}</td>)}
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">Gross Revenue (Net of Discounts)</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono text-gold-dark dark:text-gold font-semibold">₹{y.grossRev.toFixed(1)}</td>)}
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">COGS (Direct Product Cost)</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono text-slate-500">₹{y.cogs.toFixed(1)}</td>)}
                      </tr>
                      <tr className="bg-slate-50/70 dark:bg-[#121A2B]/60 font-semibold">
                        <td className="py-2.5 px-3 text-slate-900 dark:text-white">Operating EBITDA</td>
                        {dcfYears.map(y => (
                          <td key={y.year} className={`py-2.5 px-3 text-right font-mono ${y.ebitda >= 0 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'}`}>
                            {y.ebitda >= 0 ? `+₹${y.ebitda.toFixed(1)}` : `₹${y.ebitda.toFixed(1)}`}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">Capex (Hub Equipment & Tech)</td>
                        {dcfYears.map(y => <td key={y.year} className="py-2.5 px-3 text-right font-mono text-slate-500">₹{y.capex.toFixed(1)}</td>)}
                      </tr>
                      <tr className="bg-gold/10 font-bold border-t border-gold/30">
                        <td className="py-2.5 px-3 text-slate-950 dark:text-white font-mono">Unlevered Free Cash Flow (UFCF)</td>
                        {dcfYears.map(y => (
                          <td key={y.year} className={`py-2.5 px-3 text-right font-mono ${y.ufcf >= 0 ? 'text-emerald-700 dark:text-emerald-300 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
                            {y.ufcf >= 0 ? `+₹${y.ufcf.toFixed(1)}` : `₹${y.ufcf.toFixed(1)}`}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 2D SENSITIVITY MATRIX */}
                <div className="mt-10 pt-8 border-t border-slate-200 dark:border-[#223049]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h4 className="font-grotesk font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                        <Target className="w-4 h-4 text-gold" />
                        <span>2D Sensitivity Matrix: Enterprise Value ($B)</span>
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Stress-testing Enterprise Value across variations in WACC (11.5% – 14.5%) vs Terminal Growth Rate g (4.0% – 6.0%).
                      </p>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 bg-gold/10 text-gold-dark dark:text-gold rounded border border-gold/30 self-start sm:self-auto">
                      Base Case: WACC 13.2% / g 5.5% = $4.8B
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-center text-xs sm:text-sm border-collapse font-mono min-w-[600px]">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-[#161F33] text-slate-600 dark:text-slate-300">
                          <th className="py-2.5 px-3 text-left">WACC \ g</th>
                          <th className="py-2.5 px-3">4.0% (Bear)</th>
                          <th className="py-2.5 px-3">4.5% (Cons.)</th>
                          <th className="py-2.5 px-3">5.0% (Base)</th>
                          <th className="py-2.5 px-3 text-gold-dark dark:text-gold font-bold">5.5% (Target)</th>
                          <th className="py-2.5 px-3">6.0% (Bull)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#1C283E]">
                        {sensitivityMatrix.map((row, idx) => (
                          <tr key={idx} className={row.isBase ? 'bg-gold/15 dark:bg-gold/20 font-bold border-y-2 border-gold/40' : 'hover:bg-slate-50 dark:hover:bg-[#131B2D]'}>
                            <td className="py-2.5 px-3 text-left font-sans font-medium text-slate-800 dark:text-slate-200">
                              {row.wacc} {row.isBase && <span className="text-gold font-bold ml-1">★</span>}
                            </td>
                            <td className="py-2.5 px-3">{row.g40}</td>
                            <td className="py-2.5 px-3">{row.g45}</td>
                            <td className="py-2.5 px-3">{row.g50}</td>
                            <td className="py-2.5 px-3 text-gold-dark dark:text-gold font-bold">{row.g55}</td>
                            <td className="py-2.5 px-3">{row.g60}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Key Insights Bullet Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-[#223049]">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#131B2C] border border-slate-200 dark:border-[#1E2B42]">
                    <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Unit Economics Inflection</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      Hub breakeven occurs at ~1,150 daily orders with minimum ₹420 AOV. Rider utilization hits peak efficiency at 3.2 drop-offs/hour.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#131B2C] border border-slate-200 dark:border-[#1E2B42]">
                    <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-gold" />
                      <span>Advertising & Private Label</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      High-margin retail media networks (sponsored search) and private-label D2C lines account for 60% of EBITDA margin expansion by Year 4.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#131B2C] border border-slate-200 dark:border-[#1E2B42]">
                    <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-burgundy dark:text-[#EFA4AD]" />
                      <span>Capital Intensity Governance</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      Dark store expansion moderates from +160 hubs in FY27 to +130 in FY29, redirecting cash flows into supply chain automation.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: CIPLA COMPARABLE COMPANY ANALYSIS */}
          {activeTab === 'cca' && (
            <motion.div
              key="cca"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="bg-[#FAF8F5] dark:bg-[#0F1523] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#223049]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-navy/10 text-navy-800 dark:bg-navy-800 dark:text-white">
                        Relative Valuation & Peer Benchmarking
                      </span>
                      <span className="text-xs text-slate-500 font-mono">Indian Pharma Sector</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-bold mt-2 text-slate-900 dark:text-white">
                      Cipla Comparable Company Analysis (CCA)
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-3xl text-sm sm:text-base">
                      Comprehensive relative valuation analyzing EV/EBITDA, EV/Revenue, and P/E multiples across major Indian pharmaceutical peers. Identifies a +75.5% implied upside for Cipla Limited based on peer median multiples.
                    </p>
                  </div>

                  <a
                    href="/downloads/CCA_Valuation_Model_Cipla.xlsx"
                    download="CCA_Valuation_Model_Cipla.xlsx"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-dark text-slate-950 font-bold text-sm shadow-md transition-all shrink-0 self-start lg:self-center"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download CCA Sheet (.xlsx)</span>
                  </a>
                </div>

                {/* Target Valuation Summary Card */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">Current Share Price</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">₹1,452.50</div>
                    <div className="text-xs text-slate-500 mt-0.5">80.7 Cr shares outstanding</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">Cipla EV / EBITDA</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-slate-700 dark:text-slate-200 mt-1">13.94x</div>
                    <div className="text-xs text-slate-500 mt-0.5">vs Peer Median: 23.79x</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gold/10 border border-gold/30">
                    <div className="text-xs font-mono text-gold-dark dark:text-gold font-bold">Implied Value Per Share</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-gold-dark dark:text-gold mt-1">₹2,548.67</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">Via Peer Median EV/EBITDA</div>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                    <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300 font-bold">Implied Valuation Upside</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400 mt-1">+75.5%</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">Significant discount to peers</div>
                  </div>
                </div>

                {/* Peer Companies Benchmark Table */}
                <div className="mt-8 overflow-x-auto">
                  <div className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-gold" />
                    <span>Peer Group Financials & Trading Multiples (INR Crores)</span>
                  </div>
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#243450] text-slate-500 dark:text-slate-400 font-mono text-xs">
                        <th className="py-2.5 px-3">Company</th>
                        <th className="py-2.5 px-3 text-right">Share Price</th>
                        <th className="py-2.5 px-3 text-right">Enterprise Value</th>
                        <th className="py-2.5 px-3 text-right">Revenue</th>
                        <th className="py-2.5 px-3 text-right">EBITDA</th>
                        <th className="py-2.5 px-3 text-right">EV / Rev</th>
                        <th className="py-2.5 px-3 text-right">EV / EBITDA</th>
                        <th className="py-2.5 px-3 text-right">P / E</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#1C283E]">
                      {ccaCompanies.map(c => (
                        <tr 
                          key={c.name} 
                          className={c.isTarget ? 'bg-gold/15 dark:bg-gold/20 font-semibold border-y-2 border-gold/40' : 'hover:bg-slate-50 dark:hover:bg-[#131B2D]'}
                        >
                          <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-white flex items-center gap-1.5">
                            {c.isTarget && <span className="text-gold font-bold">★</span>}
                            <span>{c.name}</span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">₹{c.price.toFixed(2)}</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹{c.ev.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹{c.revenue.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-right font-mono">₹{c.ebitda.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{c.evRev}</td>
                          <td className={`py-2.5 px-3 text-right font-mono font-bold ${c.isTarget ? 'text-gold-dark dark:text-gold' : 'text-slate-800 dark:text-slate-200'}`}>
                            {c.evEbitda}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">{c.pe}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Multiple Summary Benchmarks (Quartiles) */}
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#223049]">
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                    Peer Benchmark Quartile Distribution
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-center text-xs sm:text-sm border-collapse font-mono min-w-[550px]">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-[#161F33] text-slate-600 dark:text-slate-300">
                          <th className="py-2 px-3 text-left">Multiple</th>
                          <th className="py-2 px-3">High</th>
                          <th className="py-2 px-3">75th %ile</th>
                          <th className="py-2 px-3">Average</th>
                          <th className="py-2 px-3 text-gold-dark dark:text-gold font-bold">Median</th>
                          <th className="py-2 px-3">25th %ile</th>
                          <th className="py-2 px-3">Low</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#1C283E]">
                        {ccaBenchmarks.map(b => (
                          <tr key={b.metric} className="hover:bg-slate-50 dark:hover:bg-[#131B2D]">
                            <td className="py-2.5 px-3 text-left font-sans font-medium text-slate-800 dark:text-slate-200">{b.metric}</td>
                            <td className="py-2.5 px-3">{b.high}</td>
                            <td className="py-2.5 px-3">{b.p75}</td>
                            <td className="py-2.5 px-3">{b.avg}</td>
                            <td className="py-2.5 px-3 text-gold-dark dark:text-gold font-bold">{b.median}</td>
                            <td className="py-2.5 px-3">{b.p25}</td>
                            <td className="py-2.5 px-3">{b.low}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Implied Share Price Derivation Box */}
                <div className="mt-8 p-5 rounded-xl bg-navy text-white border border-gold/40">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase font-mono tracking-wider text-gold">Derivation Formula</div>
                      <div className="font-mono text-sm sm:text-base mt-1 font-bold">
                        Implied Value / Share = [ (Target EBITDA × Peer Median Multiple) − Net Debt ] ÷ Shares Outstanding
                      </div>
                      <div className="text-xs text-slate-300 mt-1 font-mono">
                        = [ (₹8,980 Cr × 23.79x) − ₹8,000 Cr ] ÷ 80.7 Cr = ₹2,548.67 / Share
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs text-slate-300 uppercase font-mono">Current CMP vs Target</div>
                      <div className="text-2xl font-bold font-mono text-gold mt-0.5">₹1,452.50 → ₹2,548.67</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ARIMA TIME-SERIES & ADF STATIONARITY */}
          {activeTab === 'arima' && (
            <motion.div
              key="arima"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="bg-[#FAF8F5] dark:bg-[#0F1523] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#223049]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-burgundy/10 text-burgundy dark:bg-burgundy/30 dark:text-[#EFA4AD]">
                        Econometric Modeling & Unit-Root Testing
                      </span>
                      <span className="text-xs text-slate-500 font-mono">1,235 Daily Trading Days</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-bold mt-2 text-slate-900 dark:text-white">
                      ARIMA Time-Series Forecasting & Stationarity Analysis
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-3xl text-sm sm:text-base">
                      Econometric forecasting using Augmented Dickey-Fuller (ADF) regression testing to confirm unit-root elimination, followed by ARIMA(1,1,1) parameter estimation achieving an R² of 0.9943 on 1,235 daily observations.
                    </p>
                  </div>

                  <a
                    href="/downloads/ADF_Test_ARIMA_Forecasting.xlsx"
                    download="ADF_Test_ARIMA_Forecasting.xlsx"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-dark text-slate-950 font-bold text-sm shadow-md transition-all shrink-0 self-start lg:self-center"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download ADF & ARIMA Sheet (.xlsx)</span>
                  </a>
                </div>

                {/* Key Econometric Diagnostics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">Sample Size</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">1,235</div>
                    <div className="text-xs text-slate-500 mt-0.5">Daily price observations</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">Model Fit (R²)</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-gold-dark dark:text-gold mt-1">0.9943</div>
                    <div className="text-xs text-slate-500 mt-0.5">Multiple R: 0.9972</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">AR(1) Coefficient</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">0.9972</div>
                    <div className="text-xs text-slate-500 mt-0.5">Autoregressive lag weight</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#161F33] border border-slate-200 dark:border-[#2A3B59]">
                    <div className="text-xs font-mono text-slate-500">Residual Std Error</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">18.32</div>
                    <div className="text-xs text-slate-500 mt-0.5">Tracking error variance</div>
                  </div>
                </div>

                {/* ADF Stationarity Comparison Table */}
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#223049]">
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gold" />
                    <span>Augmented Dickey-Fuller (ADF) Hypothesis Test Results</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Level Test */}
                    <div className="p-5 rounded-xl bg-white dark:bg-[#131B2C] border border-slate-200 dark:border-[#1E2B42]">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#1E2B42]">
                        <span className="font-mono text-xs font-bold text-slate-500 uppercase">Step 01 // Level Series (Yt)</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          Non-Stationary (Unit Root Present)
                        </span>
                      </div>
                      <div className="mt-4 space-y-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                        <div className="flex justify-between"><span>Multiple R:</span> <span className="font-bold">0.0209</span></div>
                        <div className="flex justify-between"><span>R Square:</span> <span className="font-bold">0.00044</span></div>
                        <div className="flex justify-between"><span>Intercept t-Stat:</span> <span className="font-bold">-0.490</span></div>
                        <div className="flex justify-between"><span>P-Value:</span> <span className="font-bold">0.6239 (Insignificant)</span></div>
                      </div>
                      <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-[#0E1522] text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        <strong>Analytical Inference:</strong> High p-value (&gt; 0.05) fails to reject the null hypothesis of a unit root. Direct regression on price level would lead to spurious correlation.
                      </div>
                    </div>

                    {/* Differenced Test */}
                    <div className="p-5 rounded-xl bg-white dark:bg-[#131B2C] border border-slate-200 dark:border-[#1E2B42]">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#1E2B42]">
                        <span className="font-mono text-xs font-bold text-slate-500 uppercase">Step 02 // First Difference (ΔYt)</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          Stationary (Null Rejected)
                        </span>
                      </div>
                      <div className="mt-4 space-y-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                        <div className="flex justify-between"><span>Significance F:</span> <span className="font-bold text-emerald-600 dark:text-emerald-400">0.0383 (p &lt; 0.05)</span></div>
                        <div className="flex justify-between"><span>F-Statistic:</span> <span className="font-bold">3.271</span></div>
                        <div className="flex justify-between"><span>Standard Error:</span> <span className="font-bold">0.0145</span></div>
                        <div className="flex justify-between"><span>Observations:</span> <span className="font-bold">1,235</span></div>
                      </div>
                      <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-[#0E1522] text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        <strong>Analytical Inference:</strong> Statistical significance p &lt; 0.05 rejects the unit root hypothesis. The series is integrated of order 1 [I(1)], validating ARIMA parameter training.
                      </div>
                    </div>
                  </div>
                </div>

                {/* ARIMA Model Output Summary */}
                <div className="mt-8 p-5 rounded-xl bg-navy text-white border border-gold/40">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-xs uppercase font-mono tracking-wider text-gold">Model Specification</div>
                      <div className="font-mono text-lg font-bold mt-1">ARIMA(1, 1, 1)</div>
                      <div className="text-xs text-slate-300 mt-1">1st-order autoregressive + 1st-order difference + 1st-order moving average</div>
                    </div>

                    <div>
                      <div className="text-xs uppercase font-mono tracking-wider text-gold">Regression Equation</div>
                      <div className="font-mono text-sm mt-1">
                        Ŷt = 0.9972 · Yt-1 + 0.0267 · εt-1
                      </div>
                      <div className="text-xs text-slate-300 mt-1">AR coefficient = 0.9972 | MA residual dampener = 0.0267</div>
                    </div>

                    <div>
                      <div className="text-xs uppercase font-mono tracking-wider text-gold">Forecast Window</div>
                      <div className="font-mono text-lg font-bold mt-1 text-gold">₹1,433 – ₹1,502</div>
                      <div className="text-xs text-slate-300 mt-1">14-day projection range with 95% confidence bands</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

