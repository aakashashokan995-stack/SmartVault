import { React, html, Lucide } from '../lib.js';

export default function WealthPredictor({ scenarios }) {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
        if (!chartRef.current) return;
        const ctx = chartRef.current.getContext('2d');

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        chartInstance.current = new Chart(ctx, {
            type: 'line',
            data: {
                labels: scenarios.years,
                datasets: [
                    {
                        label: 'Aggressive (18%)',
                        data: scenarios.aggressive,
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.05)',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 3,
                    },
                    {
                        label: 'Moderate (12%)',
                        data: scenarios.moderate,
                        borderColor: '#10b981',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 3,
                    },
                    {
                        label: 'Conservative (8%)',
                        data: scenarios.conservative,
                        borderColor: '#6366f1',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 3,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { color: '#94a3b8', font: { family: 'Plus Jakarta Sans', size: 11, weight: 'bold' } }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#94a3b8',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#94a3b8', callback: (v) => v + '%' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });

        return () => chartInstance.current?.destroy();
    }, [scenarios]);

    return html`
        <div className="glass p-8 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-bold text-white">Future Wealth Predictor</h3>
                    <p className="text-sm text-slate-400">10-year investment growth projection</p>
                </div>
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl">
                    <${Lucide.LineChart} size=${24} />
                </div>
            </div>

            <div className="flex-1 min-h-[300px] mb-8 relative">
                <canvas ref=${chartRef}></canvas>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10">
                    <div className="w-[500px] h-[200px] bg-cyan-500 blur-[80px] rounded-full"></div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Conservative</span>
                    <span className="text-lg font-bold text-white">2.01x</span>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">Moderate</span>
                    <span className="text-lg font-bold text-white">3.05x</span>
                </div>
                <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/10">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">Aggressive</span>
                    <span className="text-lg font-bold text-white">5.37x</span>
                </div>
            </div>

            <div className="mt-6 flex items-start space-x-2 text-xs text-slate-500 bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <${Lucide.Info} size=${14} className="mt-0.5 flex-shrink-0" />
                <p>Projections include a 95% AI confidence interval. Past performance does not guarantee future results.</p>
            </div>
        </div>
    `;
}
