import React, { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { 
  Sliders, 
  TrendingUp, 
  BarChart2, 
  Activity, 
  Sparkles, 
  Info, 
  Layers, 
  RefreshCw,
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export default function AnalyticsLab() {
  const [activeLabTool, setActiveLabTool] = useState('dcf-sim');
  const waccInputId = useId();
  const growthInputId = useId();

  // DCF Interactive Simulator State
  const [wacc, setWacc] = useState(13.2); // Base case
  const [growth, setGrowth] = useState(5.5); // Base case

  // Exact 2D matrix lookups from DCF_Model_Unlisted_Company.xlsx
  // WACC keys: 11.5, 12.0, 12.5, 13.2, 14.0, 14.5
  // g keys: 4.0, 4.5, 5.0, 5.5, 6.0
  const matrixLookup = {
    11.5: { 4.0: 5.2, 4.5: 5.6, 5.0: 6.1, 5.5: 6.7, 6.0: 7.4 },
    12.0: { 4.0: 4.8, 4.5: 5.1, 5.0: 5.5, 5.5: 6.0, 6.0: 6.6 },
    12.5: { 4.0: 4.4, 4.5: 4.7, 5.0: 5.0, 5.5: 5.4, 6.0: 5.9 },
    13.2: { 4.0: 4.0, 4.5: 4.2, 5.0: 4.5, 5.5: 4.8, 6.0: 5.2 },
    14.0: { 4.0: 3.6, 4.5: 3.8, 5.0: 4.0, 5.5: 4.3, 6.0: 4.6 },
    14.5: { 4.0: 3.3, 4.5: 3.5, 5.0: 3.7, 5.5: 3.9, 6.0: 4.2 }
  };

  // Interpolate enterprise value based on matrix
  const getInterpolatedEV = (w, g) => {
    // Snap to closest matrix point for authentic fidelity
    const waccPoints = [11.5, 12.0, 12.5, 13.2, 14.0, 14.5];
    const gPoints = [4.0, 4.5, 5.0, 5.5, 6.0];

    const closestW = waccPoints.reduce((prev, curr) => Math.abs(curr - w) < Math.abs(prev - w) ? curr : prev);
    const closestG = gPoints.reduce((prev, curr) => Math.abs(curr - g) < Math.abs(prev - g) ? curr : prev);

    return matrixLookup[closestW][closestG];
  };

  const calculatedEV = getInterpolatedEV(wacc, growth);
  const impliedINR = (calculatedEV * 84 * 1000).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  // CCA Explorer State
  const [selectedMultiple, setSelectedMultiple] = useState('evEbitda');
  const [selectedPercentile, setSelectedPercentile] = useState('median');

  const multipleOptions = {
    evEbitda: {
      label: 'EV / EBITDA',
      targetVal: 13.94,
      targetValText: '13.94x',
      values: [
        { name: 'Cipla (Target)', val: 13.94, height: 46, isTarget: true },
        { name: 'Dr. Reddy\'s', val: 23.35, height: 78, isTarget: false },
        { name: 'Peer Median', val: 23.79, height: 80, isTarget: false },
        { name: 'Sun Pharma', val: 24.24, height: 81, isTarget: false },
        { name: 'Mankind Pharma', val: 29.92, height: 100, isTarget: false }
      ],
      percentiles: {
        p25: { multiple: 21.00, impliedPrice: 2261.42 },
        median: { multiple: 23.79, impliedPrice: 2548.67 },
        p75: { multiple: 25.66, impliedPrice: 2741.56 }
      }
    },
    evRev: {
      label: 'EV / Revenue',
      targetVal: 4.54,
      targetValText: '4.54x',
      values: [
        { name: 'Cipla (Target)', val: 4.54, height: 60, isTarget: true },
        { name: 'Dr. Reddy\'s', val: 6.62, height: 87, isTarget: false },
        { name: 'Peer Median', val: 6.88, height: 90, isTarget: false },
        { name: 'Sun Pharma', val: 7.15, height: 94, isTarget: false },
        { name: 'Mankind Pharma', val: 7.60, height: 100, isTarget: false }
      ],
      percentiles: {
        p25: { multiple: 6.10, impliedPrice: 2231.02 },
        median: { multiple: 6.88, impliedPrice: 2349.66 },
        p75: { multiple: 7.26, impliedPrice: 2404.11 }
      }
    },
    pe: {
      label: 'P / E Multiple',
      targetVal: 22.23,
      targetValText: '22.23x',
      values: [
        { name: 'Cipla (Target)', val: 22.23, height: 43, isTarget: true },
        { name: 'Sun Pharma', val: 31.72, height: 61, isTarget: false },
        { name: 'Peer Median', val: 33.42, height: 64, isTarget: false },
        { name: 'Dr. Reddy\'s', val: 35.11, height: 67, isTarget: false },
        { name: 'Mankind Pharma', val: 52.16, height: 100, isTarget: false }
      ],
      percentiles: {
        p25: { multiple: 29.35, impliedPrice: 1917.40 },
        median: { multiple: 33.42, impliedPrice: 2183.33 },
        p75: { multiple: 39.37, impliedPrice: 2572.04 }
      }
    }
  };

  const currentCCA = multipleOptions[selectedMultiple];
  const activePercentileData = currentCCA.percentiles[selectedPercentile];

  // ARIMA Visualizer State
  const [arimaView, setArimaView] = useState('forecast'); // 'raw', 'differenced', 'forecast'

  return (
    <section id="analytics-lab" className="py-24 bg-slate-50 dark:bg-[#0B101B] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Section 6 // Interactive Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-grotesk font-extrabold tracking-tight text-slate-900 dark:text-white">
            Interactive Analytics Lab
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Manipulate core financial drivers, benchmark peer valuation multiples, and explore time-series econometric models in real time.
          </p>
        </div>

        {/* Tool Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveLabTool('dcf-sim')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeLabTool === 'dcf-sim'
                ? 'bg-navy text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
            }`}
          >
            <Sliders className="w-4 h-4 text-gold" />
            <span>01. DCF Valuation Simulator</span>
          </button>

          <button
            onClick={() => setActiveLabTool('cca-sim')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeLabTool === 'cca-sim'
                ? 'bg-navy text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
            }`}
          >
            <BarChart2 className="w-4 h-4 text-gold" />
            <span>02. CCA Multiples Benchmark</span>
          </button>

          <button
            onClick={() => setActiveLabTool('arima-sim')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeLabTool === 'arima-sim'
                ? 'bg-navy text-white shadow-lg border border-gold/40 ring-1 ring-gold/30'
                : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
            }`}
          >
            <Activity className="w-4 h-4 text-gold" />
            <span>03. ARIMA Forecast & Stationarity</span>
          </button>
        </div>

        {/* TOOL 1: DCF SIMULATOR */}
        {activeLabTool === 'dcf-sim' && (
          <div className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Sliders & Controls */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-burgundy dark:text-[#EFA4AD] bg-burgundy/10 px-2 py-0.5 rounded">
                    Unlisted Quick-Commerce Model
                  </span>
                  <h3 className="text-2xl font-grotesk font-bold text-slate-900 dark:text-white mt-2">
                    Dynamic WACC & Terminal Growth Stress-Tester
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Adjust the cost of capital and perpetual growth rate sliders to observe their direct impact on Enterprise Value.
                  </p>
                </div>

                {/* WACC Slider */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label htmlFor={waccInputId} className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 cursor-pointer">
                      <span>WACC (Cost of Capital)</span>
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                    </label>
                    <span className="font-mono font-bold text-base text-gold-dark dark:text-gold">{wacc.toFixed(1)}%</span>
                  </div>
                  <input
                    id={waccInputId}
                    type="range"
                    min="11.5"
                    max="14.5"
                    step="0.5"
                    value={wacc}
                    onChange={(e) => setWacc(parseFloat(e.target.value))}
                    className="w-full h-2 rounded-lg cursor-pointer accent-gold"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-500">
                    <span>11.5% (Low Cost)</span>
                    <span className="text-gold-dark dark:text-gold font-semibold">13.2% (Base Case)</span>
                    <span>14.5% (Stress Test)</span>
                  </div>
                </div>

                {/* Growth Slider */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label htmlFor={growthInputId} className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 cursor-pointer">
                      <span>Terminal Growth Rate (g)</span>
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                    </label>
                    <span className="font-mono font-bold text-base text-gold-dark dark:text-gold">{growth.toFixed(1)}%</span>
                  </div>
                  <input
                    id={growthInputId}
                    type="range"
                    min="4.0"
                    max="6.0"
                    step="0.5"
                    value={growth}
                    onChange={(e) => setGrowth(parseFloat(e.target.value))}
                    className="w-full h-2 rounded-lg cursor-pointer accent-gold"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-500">
                    <span>4.0% (Bear)</span>
                    <span className="text-gold-dark dark:text-gold font-semibold">5.5% (Target)</span>
                    <span>6.0% (Bull)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setWacc(13.2); setGrowth(5.5); }}
                    className="text-xs font-mono font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset to Base Case (13.2% / 5.5%)</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Valuation Output Cockpit */}
              <div className="lg:col-span-5 bg-navy text-white rounded-2xl p-6 sm:p-8 border border-gold/40 shadow-xl space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-gold">Valuation Output</div>
                  <div className="text-4xl sm:text-5xl font-grotesk font-extrabold text-white mt-1">
                    ${calculatedEV.toFixed(1)}B
                  </div>
                  <div className="text-xs text-slate-300 mt-1 font-mono">
                    Enterprise Value (EV) @ {wacc.toFixed(1)}% WACC & {growth.toFixed(1)}% g
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-700 font-mono text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Equivalent INR Value:</span>
                    <span className="font-bold text-gold">₹{impliedINR} Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">(+) Cash & Liquid Assets:</span>
                    <span className="text-slate-200">+₹450 Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">(-) Outstanding Debt:</span>
                    <span className="text-slate-200">-₹120 Cr</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-700/80 font-bold text-emerald-400">
                    <span>Implied Equity Value:</span>
                    <span>₹{((calculatedEV * 84 * 1000) + 330).toLocaleString('en-IN', { maximumFractionDigits: 0 })} Cr</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed font-sans">
                  <strong>Model Sensitivity Takeaway:</strong> A 50 bps reduction in WACC (13.2% → 12.5%) expands enterprise value by <strong>+$600M (+12.5%)</strong>, illustrating the high leverage to capital cost in fast-scaling logistics.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 2: CCA BENCHMARK EXPLORER */}
        {activeLabTool === 'cca-sim' && (
          <div className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#223049]">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-navy dark:text-gold bg-gold/10 px-2 py-0.5 rounded">
                  Pharmaceutical Sector Benchmarking
                </span>
                <h3 className="text-2xl font-grotesk font-bold text-slate-900 dark:text-white mt-1">
                  Peer Multiples Explorer & Implied Re-Rating
                </h3>
              </div>

              {/* Multiple Selector Pills */}
              <div className="flex items-center gap-2">
                {Object.keys(multipleOptions).map(key => (
                  <button
                    key={key}
                    onClick={() => setSelectedMultiple(key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                      selectedMultiple === key
                        ? 'bg-gold text-slate-950 shadow-sm'
                        : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {multipleOptions[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Bar Comparison */}
            <div className="mt-8 space-y-4">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                Relative Multiple Spectrum ({currentCCA.label})
              </div>
              {currentCCA.values.map(item => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className={`font-semibold ${item.isTarget ? 'text-gold-dark dark:text-gold flex items-center gap-1' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.isTarget && <span className="text-gold">★</span>}
                      {item.name}
                    </span>
                    <span className="font-bold">{item.val.toFixed(2)}x</span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 dark:bg-[#172237] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.isTarget ? 'bg-gold' : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                      style={{ width: `${item.height}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Implied Share Price by Percentile */}
            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-[#223049]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                  Select Peer Percentile to Re-Rate Cipla:
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedPercentile('p25')}
                    className={`px-3 py-1 text-xs rounded font-mono ${selectedPercentile === 'p25' ? 'bg-navy text-white' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'}`}
                  >
                    25th Percentile ({currentCCA.percentiles.p25.multiple}x)
                  </button>
                  <button
                    onClick={() => setSelectedPercentile('median')}
                    className={`px-3 py-1 text-xs rounded font-mono ${selectedPercentile === 'median' ? 'bg-gold text-slate-950 font-bold' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'}`}
                  >
                    Median ({currentCCA.percentiles.median.multiple}x) ★
                  </button>
                  <button
                    onClick={() => setSelectedPercentile('p75')}
                    className={`px-3 py-1 text-xs rounded font-mono ${selectedPercentile === 'p75' ? 'bg-navy text-white' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'}`}
                  >
                    75th Percentile ({currentCCA.percentiles.p75.multiple}x)
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#141C2E] border border-slate-200 dark:border-[#223049] flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 font-mono">Implied Value per Share @ Selected Multiple</div>
                  <div className="text-3xl font-extrabold font-mono text-gold-dark dark:text-gold mt-1">
                    ₹{activePercentileData.impliedPrice.toFixed(2)}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Current Trading Price: ₹1,452.50
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-500 font-mono">Re-Rating Potential</div>
                  <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                    +{(((activePercentileData.impliedPrice - 1452.50) / 1452.50) * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-slate-500">
                    Implied Multiple Expansion
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 3: ARIMA STATIONARITY & FORECAST */}
        {activeLabTool === 'arima-sim' && (
          <div className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#223049]">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-burgundy dark:text-[#EFA4AD] bg-burgundy/10 px-2 py-0.5 rounded">
                  Time-Series Econometrics
                </span>
                <h3 className="text-2xl font-grotesk font-bold text-slate-900 dark:text-white mt-1">
                  Stationarity Transformations & 14-Day Trajectory
                </h3>
              </div>

              {/* View Selector */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setArimaView('raw')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                    arimaView === 'raw' ? 'bg-gold text-slate-950' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Raw Level (Yt)
                </button>
                <button
                  onClick={() => setArimaView('differenced')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                    arimaView === 'differenced' ? 'bg-gold text-slate-950' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  1st Difference (ΔYt)
                </button>
                <button
                  onClick={() => setArimaView('forecast')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                    arimaView === 'forecast' ? 'bg-gold text-slate-950' : 'bg-slate-100 dark:bg-[#182338] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  14-Day Forecast Trajectory
                </button>
              </div>
            </div>

            {/* Dynamic View Visualizer */}
            <div className="mt-8">
              {arimaView === 'raw' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
                    <strong>Level Series (Yt):</strong> Demonstrates strong persistent trend over 1,235 daily observations. ADF unit-root test fails to reject non-stationarity (p = 0.6239), making raw regression invalid.
                  </div>
                  {/* Simulated representative trend graph */}
                  <div className="h-44 w-full bg-slate-50 dark:bg-[#131B2C] rounded-xl p-4 flex items-end justify-between gap-1 border border-slate-200 dark:border-[#223049]">
                    {[1380, 1395, 1410, 1405, 1422, 1418, 1435, 1428, 1445, 1440, 1455, 1450, 1465, 1460, 1475, 1468, 1477].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                        <div 
                          className="w-full bg-slate-400 dark:bg-slate-500 hover:bg-gold rounded-t transition-all"
                          style={{ height: `${((val - 1350) / 150) * 100}%` }}
                        />
                        <span className="text-[9px] font-mono text-slate-400 hidden sm:inline">t-{17 - idx}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-right text-xs font-mono text-slate-500">Trending price levels (₹1,380 → ₹1,477)</div>
                </div>
              )}

              {arimaView === 'differenced' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                    <strong>First Differenced Series (ΔYt):</strong> Fluctuates around a constant zero mean. ADF significance F = 0.0383 (p &lt; 0.05) officially rejects the unit root, confirming stationary properties required for ARIMA.
                  </div>
                  <div className="h-44 w-full bg-slate-50 dark:bg-[#131B2C] rounded-xl p-4 flex items-center justify-between gap-1 border border-slate-200 dark:border-[#223049] relative">
                    {/* Zero axis line */}
                    <div className="absolute inset-x-4 top-1/2 h-px bg-slate-300 dark:bg-slate-600" />
                    {[2.7, -8.9, 12.5, -0.8, -9.8, 0.8, 4.6, -5.4, 20.6, -15.6, -12.1, 16.1, -7.6, -5.9, 8.0, -8.8, 6.6].map((diff, idx) => (
                      <div key={idx} className="flex-1 h-full flex flex-col justify-center items-center z-10">
                        <div 
                          className={`w-full rounded transition-all ${diff >= 0 ? 'bg-emerald-500' : 'bg-burgundy dark:bg-[#EFA4AD]'}`}
                          style={{ 
                            height: `${Math.abs(diff) * 2.5}%`,
                            marginTop: diff >= 0 ? `-${Math.abs(diff) * 2.5}%` : 0,
                            marginBottom: diff < 0 ? `-${Math.abs(diff) * 2.5}%` : 0
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-right text-xs font-mono text-slate-500">Mean-reverting daily percentage delta (ΔYt)</div>
                </div>
              )}

              {arimaView === 'forecast' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-navy text-white border border-gold/40 text-xs space-y-1">
                    <div className="font-bold text-gold font-mono">14-Day Out-of-Sample Forecast Output:</div>
                    <p className="text-slate-300">
                      Using trained parameters [AR(1) = 0.9972, MA(1) = 0.0267, Standard Error = 18.32], the model projects price convergence toward the ₹1,460 – ₹1,495 equilibrium corridor.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                    {[
                      { day: 'Day 1', price: 1502.73, band: '±18.3' },
                      { day: 'Day 2', price: 1459.64, band: '±18.5' },
                      { day: 'Day 3', price: 1499.61, band: '±18.8' },
                      { day: 'Day 4', price: 1454.45, band: '±19.1' },
                      { day: 'Day 5', price: 1496.52, band: '±19.4' },
                      { day: 'Day 6', price: 1449.22, band: '±19.7' },
                      { day: 'Day 7', price: 1493.50, band: '±20.0' },
                      { day: 'Day 8', price: 1443.95, band: '±20.3' },
                      { day: 'Day 9', price: 1490.54, band: '±20.6' },
                      { day: 'Day 10', price: 1438.63, band: '±20.9' },
                      { day: 'Day 11', price: 1487.65, band: '±21.2' },
                      { day: 'Day 12', price: 1433.27, band: '±21.5' },
                      { day: 'Day 13', price: 1484.84, band: '±21.8' },
                      { day: 'Day 14', price: 1427.85, band: '±22.1' },
                    ].map(f => (
                      <div key={f.day} className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#131B2C] border border-slate-200 dark:border-[#223049] text-center">
                        <div className="text-[10px] font-mono text-slate-500">{f.day}</div>
                        <div className="text-xs font-bold font-mono text-gold-dark dark:text-gold mt-0.5">₹{f.price.toFixed(0)}</div>
                        <div className="text-[9px] font-mono text-slate-400 mt-0.5">{f.band}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

