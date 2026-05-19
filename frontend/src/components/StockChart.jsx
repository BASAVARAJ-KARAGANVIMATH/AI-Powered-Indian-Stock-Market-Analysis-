import React, { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';

const TIMEFRAMES = [
  { label: '6M', days: 180 },
  { label: '1Y', days: 365 },
  { label: '5Y', days: 1825 },
];

export default function StockChart({ data, loading }) {
  const [activeTimeframe, setActiveTimeframe] = useState('1Y');

  // Filter data locally based on activeTimeframe
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const days = TIMEFRAMES.find(t => t.label === activeTimeframe)?.days || 365;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffTime = cutoff.getTime();

    // Assuming data is sorted descending (newest first), we can filter
    return data.filter(d => {
      const dateParts = d.date.split('-');
      // Create date object treating string as local time or UTC consistently
      // new Date(YYYY, MM-1, DD) is safer for comparisons
      const dDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
      return dDate.getTime() >= cutoffTime;
    });
  }, [data, activeTimeframe]);

  if (loading && (!data || data.length === 0)) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm bg-slate-900/50 rounded-lg">
        Loading chart data...
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm bg-slate-900/50 rounded-lg">
        No chart data available.
      </div>
    );
  }

  const dates = filteredData.map(d => d.date);
  const closes = filteredData.map(d => d.close);
  const opens = filteredData.map(d => d.open);
  const highs = filteredData.map(d => d.high);
  const lows = filteredData.map(d => d.low);

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <div className="flex gap-2 flex-wrap">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.label}
            onClick={() => setActiveTimeframe(tf.label)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${activeTimeframe === tf.label
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            disabled={loading}
          >
            {tf.label}
          </button>
        ))}
      </div>
      <div className="w-full h-full min-h-[400px] rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
        <Plot
          data={[
            {
              x: dates,
              close: closes,
              decreasing: { line: { color: '#ef4444' } },
              high: highs,
              increasing: { line: { color: '#10b981' } },
              line: { color: 'rgba(31,119,180,1)' },
              low: lows,
              open: opens,
              type: 'candlestick',
              xaxis: 'x',
              yaxis: 'y',
              name: 'Price'
            }
          ]}
          layout={{
            dragmode: 'zoom',
            margin: { r: 40, t: 20, b: 40, l: 60 },
            showlegend: false,
            xaxis: {
              showgrid: true,
            },
            yaxis: {
              gridcolor: '#243044',
              tickprefix: '₹',
              showgrid: true,
            },
            height: 450,
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: {
              color: '#94a3b8',
              family: 'Inter, sans-serif'
            }
          }}
          config={{ responsive: true, displayModeBar: true }}
          style={{ width: '100%' }}
          useResizeHandler
        />
      </div>
    </div>
  );
}
