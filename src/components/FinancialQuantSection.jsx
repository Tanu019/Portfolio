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
    <section id="financial-models" className="py-20 sm:py-24 bg-white dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Flagship Financial Modeling</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-grotesk font-extrabold tracking-tight text-slate-900 dark:text-white">
            Institutional Financial Models
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Three comprehensive corporate valuation models built from verified transactional and market datasets. Download the real Excel workbooks below.
          </p>
        </div>

        {/* 3 Executive Metric Callouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#101726] border border-slate-200/90 dark:border-[#202E46] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Model 01 // Unlisted Tech</span>
              <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white mt-1">Zepto 5-Year DCF Model</h4>
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t border-slate-200/60 dark:border-slate-800 pt-2.5">
              <span className="font-mono font-extrabold text-2xl text-gold-dark dark:text-gold">$4.8B EV</span>
              <span className="text-xs font-mono text-slate-500">WACC 13.2% | g 5.5%</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#101726] border border-slate-200/90 dark:border-[#202E46] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Model 02 // Pharma Peers</span>
              <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white mt-1">Cipla Relative CCA Benchmarking</h4>
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t border-slate-200/60 dark:border-slate-800 pt-2.5">
              <span className="font-mono font-extrabold text-2xl text-emerald-600 dark:text-emerald-400">₹2,548.67</span>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">+75.5% Upside</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#101726] border border-slate-200/90 dark:border-[#202E46] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Model 03 // Econometric Forecasting</span>
              <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white mt-1">ARIMA(1,1,1) & ADF Stationarity</h4>
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t border-slate-200/60 dark:border-slate-800 pt-2.5">
              <span className="font-mono font-extrabold text-2xl text-navy dark:text-blue-400">R² = 0.994</span>
              <span className="text-xs font-mono text-slate-500">1,235 Daily Obs | p &lt; 0.05</span>
            </div>
          </div>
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
            <span className="font-grotesk font-bold">01 // Zepto DCF Valuation</span>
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
            <span className="font-grotesk font-bold">02 // Cipla Relative Comps (CCA)</span>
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
            <span className="font-grotesk font-bold">03 // ARIMA Econometric Model</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="bg-slate-50 dark:bg-[#101726] border border-slate-200/90 dark:border-[#202E46] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: ZEPTO DCF VALUATION */}
            {activeTab === 'dcf' && (
              <motion.div
                key="dcf"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#202E46]">
                  <div>
                    <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold uppercase tracking-wider">
                      Quick-Commerce Unit Economics & DCF Model
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-extrabold text-slate-900 dark:text-white mt-1">
                      Zepto 5-Year Unlevered Cash Flow & Valuation
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
                      Modeled dark store density expansion from 280 to 850 hubs, driving contribution margin profitability from -₹72.5 Cr to +₹186.2 Cr UFCF.
                    </p>
                  </div>

                  <a
                    href="/downloads/DCF_Model_Unlisted_Company.xlsx"
                    download
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gold hover:bg-gold-dark text-slate-950 font-sans font-bold text-sm rounded-xl shadow-md transition-all shrink-0 hover:scale-105"
                  >
                    <Download className="w-4 h-4 text-slate-950" />
                    <span>Download DCF Model (.xlsx)</span>
                  </a>
                </div>

                {/* 5-Year Forecast Exhibit */}
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-gold" />
                    <span>5-Year Operating Model & UFCF Forecast (₹ in Crores)</span>
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1E293B]">
                    <table className="w-full text-left text-xs sm:text-sm font-mono">
                      <thead className="bg-slate-100 dark:bg-[#161F33] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-[#1E293B]">
                        <tr>
                          <th className="py-3 px-4">Financial Metric</th>
                          {dcfYears.map(y => (
                            <th key={y.year} className="py-3 px-4 text-right">{y.year}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">Active Dark Stores</td>
                          {dcfYears.map(y => <td key={y.year} className="py-2.5 px-4 text-right">{y.darkStores}</td>)}
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">Daily Orders / Store</td>
                          {dcfYears.map(y => <td key={y.year} className="py-2.5 px-4 text-right">{y.dailyOrders}</td>)}
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">Gross Revenue (₹ Cr)</td>
                          {dcfYears.map(y => <td key={y.year} className="py-2.5 px-4 text-right font-medium text-slate-800 dark:text-slate-200">₹{y.grossRev.toFixed(1)}</td>)}
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">EBITDA (₹ Cr)</td>
                          {dcfYears.map(y => (
                            <td key={y.year} className={`py-2.5 px-4 text-right font-medium ${y.ebitda >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                              ₹{y.ebitda.toFixed(1)}
                            </td>
                          ))}
                        </tr>
                        <tr className="bg-gold/5 dark:bg-gold/5 font-bold">
                          <td className="py-3 px-4 text-gold-dark dark:text-gold">Unlevered Free Cash Flow (UFCF)</td>
                          {dcfYears.map(y => (
                            <td key={y.year} className={`py-3 px-4 text-right ${y.ufcf >= 0 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-rose-500'}`}>
                              ₹{y.ufcf.toFixed(1)}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2D Sensitivity Matrix */}
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-gold" />
                      <span>2D Valuation Sensitivity Matrix: WACC vs. Terminal Growth Rate (g)</span>
                    </h4>
                    <span className="text-xs font-mono text-gold-dark dark:text-gold font-bold">Base Case: WACC 13.2%, g 5.5% ➔ $4.8B EV</span>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1E293B]">
                    <table className="w-full text-center text-xs sm:text-sm font-mono">
                      <thead className="bg-slate-100 dark:bg-[#161F33] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-[#1E293B]">
                        <tr>
                          <th className="py-3 px-4 text-left">WACC \ Terminal Growth (g)</th>
                          <th className="py-3 px-4">4.0%</th>
                          <th className="py-3 px-4">4.5%</th>
                          <th className="py-3 px-4">5.0%</th>
                          <th className="py-3 px-4 bg-gold/10 text-gold-dark dark:text-gold font-bold">5.5% (Base)</th>
                          <th className="py-3 px-4">6.0%</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                        {sensitivityMatrix.map((row, idx) => (
                          <tr key={idx} className={row.isBase ? 'bg-gold/10 font-bold' : ''}>
                            <td className="py-2.5 px-4 text-left font-medium text-slate-900 dark:text-white">{row.wacc}</td>
                            <td className="py-2.5 px-4">{row.g40}</td>
                            <td className="py-2.5 px-4">{row.g45}</td>
                            <td className="py-2.5 px-4">{row.g50}</td>
                            <td className={`py-2.5 px-4 ${row.isBase ? 'text-gold-dark dark:text-gold font-extrabold text-base' : 'font-semibold'}`}>{row.g55}</td>
                            <td className="py-2.5 px-4">{row.g60}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Analytical Takeaway */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white font-grotesk font-bold">Commercial Takeaway: </strong>
                  The sensitivity analysis demonstrates that valuation is resilient above $4.0B across realistic macro shocks. Achieving unit economics inflection (₹18 contribution margin) by FY27 provides substantial margin of safety before international expansion.
                </div>
              </motion.div>
            )}

            {/* TAB 2: CIPLA CCA PEER COMPS */}
            {activeTab === 'cca' && (
              <motion.div
                key="cca"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#202E46]">
                  <div>
                    <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold uppercase tracking-wider">
                      Relative Comps & Multiple Benchmarking
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-extrabold text-slate-900 dark:text-white mt-1">
                      Cipla Limited vs. Tier-1 Pharmaceutical Peers
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
                      Benchmarked against Sun Pharma, Dr. Reddy's, and Mankind Pharma. Peer median EV/EBITDA of 23.79x indicates significant relative undervaluation (+75.5% upside).
                    </p>
                  </div>

                  <a
                    href="/downloads/CCA_Valuation_Model_Cipla.xlsx"
                    download
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gold hover:bg-gold-dark text-slate-950 font-sans font-bold text-sm rounded-xl shadow-md transition-all shrink-0 hover:scale-105"
                  >
                    <Download className="w-4 h-4 text-slate-950" />
                    <span>Download CCA Sheet (.xlsx)</span>
                  </a>
                </div>

                {/* Peer Benchmarking Table */}
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-gold" />
                    <span>Comparable Trading Multiples (₹ in Crores)</span>
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1E293B]">
                    <table className="w-full text-left text-xs sm:text-sm font-mono">
                      <thead className="bg-slate-100 dark:bg-[#161F33] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-[#1E293B]">
                        <tr>
                          <th className="py-3 px-4">Company</th>
                          <th className="py-3 px-4">CMP (₹)</th>
                          <th className="py-3 px-4">Market Cap</th>
                          <th className="py-3 px-4">Enterprise Value</th>
                          <th className="py-3 px-4">EV / Revenue</th>
                          <th className="py-3 px-4">EV / EBITDA</th>
                          <th className="py-3 px-4">P / E Ratio</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                        {ccaCompanies.map(c => (
                          <tr key={c.ticker} className={c.isTarget ? 'bg-gold/10 font-bold' : ''}>
                            <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                              {c.isTarget && <span className="w-2 h-2 rounded-full bg-gold" />}
                              <span>{c.name}</span>
                            </td>
                            <td className="py-3 px-4">₹{c.price.toFixed(2)}</td>
                            <td className="py-3 px-4">₹{c.eqVal.toLocaleString()} Cr</td>
                            <td className="py-3 px-4">₹{c.ev.toLocaleString()} Cr</td>
                            <td className="py-3 px-4">{c.evRev}</td>
                            <td className={`py-3 px-4 font-bold ${c.isTarget ? 'text-gold-dark dark:text-gold' : ''}`}>{c.evEbitda}</td>
                            <td className="py-3 px-4">{c.pe}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Multiple Summary Statistics */}
                <div className="pt-2">
                  <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-gold" />
                    <span>Peer Group Summary Statistics</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-center">
                      <span className="text-xs font-mono text-slate-500">Peer Median EV/EBITDA</span>
                      <div className="font-mono font-bold text-2xl text-gold-dark dark:text-gold mt-1">23.79x</div>
                      <span className="text-[11px] font-mono text-slate-400 mt-1">Target currently 13.94x</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-center">
                      <span className="text-xs font-mono text-slate-500">Implied Target Value</span>
                      <div className="font-mono font-bold text-2xl text-emerald-600 dark:text-emerald-400 mt-1">₹2,548.67</div>
                      <span className="text-[11px] font-mono text-slate-400 mt-1">vs. CMP ₹1,452.50</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-center">
                      <span className="text-xs font-mono text-slate-500">Implied Equity Value</span>
                      <div className="font-mono font-bold text-2xl text-slate-900 dark:text-white mt-1">₹205,678 Cr</div>
                      <span className="text-[11px] font-mono text-slate-400 mt-1">Base EV ₹213,678 Cr</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-center">
                      <span className="text-xs font-mono text-slate-500">Re-Rating Upside</span>
                      <div className="font-mono font-bold text-2xl text-emerald-600 dark:text-emerald-400 mt-1">+75.5%</div>
                      <span className="text-[11px] font-mono text-slate-400 mt-1">Multiple expansion potential</span>
                    </div>
                  </div>
                </div>

                {/* Analytical Takeaway */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white font-grotesk font-bold">Valuation Conclusion: </strong>
                  Cipla trades at an unjustified 41% discount to Sun Pharma and Dr. Reddy's despite superior domestic formulation margins. Re-rating to peer median multiples yields an implied target of ₹2,548.67 per share.
                </div>
              </motion.div>
            )}

            {/* TAB 3: ARIMA ECONOMETRIC FORECASTING */}
            {activeTab === 'arima' && (
              <motion.div
                key="arima"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#202E46]">
                  <div>
                    <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold uppercase tracking-wider">
                      Time-Series Econometrics & Unit-Root Testing
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-grotesk font-extrabold text-slate-900 dark:text-white mt-1">
                      Cipla Historical Equity Series (1,235 Daily Observations)
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
                      Augmented Dickey-Fuller (ADF) testing confirmed non-stationarity at level and strict stationarity on first difference (ΔYt, p = 0.0383 &lt; 0.05). ARIMA(1,1,1) specification achieved R² = 0.9943.
                    </p>
                  </div>

                  <a
                    href="/downloads/ADF_Test_ARIMA_Forecasting.xlsx"
                    download
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gold hover:bg-gold-dark text-slate-950 font-sans font-bold text-sm rounded-xl shadow-md transition-all shrink-0 hover:scale-105"
                  >
                    <Download className="w-4 h-4 text-slate-950" />
                    <span>Download ADF & ARIMA Model (.xlsx)</span>
                  </a>
                </div>

                {/* Statistical Parameters Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-mono text-slate-500">Sample Size</span>
                    <div className="font-mono font-bold text-2xl text-slate-900 dark:text-white mt-1">{arimaStats.observations}</div>
                    <span className="text-[11px] font-mono text-slate-400 mt-1">Daily equity closes</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-mono text-slate-500">Regression R²</span>
                    <div className="font-mono font-bold text-2xl text-emerald-600 dark:text-emerald-400 mt-1">{arimaStats.rSquare.toFixed(4)}</div>
                    <span className="text-[11px] font-mono text-slate-400 mt-1">Adjusted R²: {arimaStats.adjRSquare.toFixed(4)}</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-mono text-slate-500">ADF p-Value (ΔYt)</span>
                    <div className="font-mono font-bold text-2xl text-gold-dark dark:text-gold mt-1">0.0383</div>
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold mt-1">p &lt; 0.05 (Stationary)</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-mono text-slate-500">Standard Error</span>
                    <div className="font-mono font-bold text-2xl text-slate-900 dark:text-white mt-1">₹{arimaStats.stdError.toFixed(2)}</div>
                    <span className="text-[11px] font-mono text-slate-400 mt-1">AR(1) = {arimaStats.arCoeff.toFixed(4)}</span>
                  </div>
                </div>

                {/* Econometric Diagnostic Exhibit */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800">
                  <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gold" />
                    <span>Hypothesis Testing & Unit Root Diagnostics</span>
                  </h4>
                  <div className="space-y-3 font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0E1524] border border-slate-200/60 dark:border-slate-800 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <div>
                        <strong className="text-slate-900 dark:text-white">Level Series Test: </strong>
                        Null hypothesis (unit root exists) could not be rejected on raw closing prices (R² = 0.0004), proving financial series are non-stationary in levels.
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0E1524] border border-slate-200/60 dark:border-slate-800 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <div>
                        <strong className="text-slate-900 dark:text-white">First Difference Test: </strong>
                        Null hypothesis successfully rejected at the 5% significance level (p = 0.0383 &lt; 0.05), satisfying the mathematical precondition for ARIMA estimation.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Analytical Takeaway */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#141C2E] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white font-grotesk font-bold">Methodological Takeaway: </strong>
                  Eliminated spurious regression bias through rigorous unit-root differencing, enabling robust short-horizon price forecasting with a minimal standard error of ₹18.32.
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
