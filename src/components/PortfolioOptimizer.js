import { React, html, Lucide } from '../lib.js';

export default function PortfolioOptimizer() {
    const [isOptimizing, setIsOptimizing] = React.useState(false);
    const [optimized, setOptimized] = React.useState(false);
    const beforeChartRef = React.useRef(null);
    const afterChartRef = React.useRef(null);

    const createChart = (ctx, data, labels, colors) => {
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: colors,
                    borderColor: 'rgba(15, 23, 42, 1)',
                    borderWidth: 4,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 } } }
                },
                cutout: '70%'
            }
        });
    };

    React.useEffect(() => {
        if (!beforeChartRef.current) return;
        const ctx = beforeChartRef.current.getContext('2d');
        const chart = createChart(
            ctx, 
            [60, 20, 10, 10], 
            ['High Risk', 'Medium Risk', 'Low Risk', 'Cash'],
            ['#f43f5e', '#f59e0b', '#10b981', '#64748b']
        );
        return () => chart.destroy();
    }, []);

    React.useEffect(() => {
        if (!optimized || !afterChartRef.current) return;
        const ctx = afterChartRef.current.getContext('2d');
        const chart = createChart(
            ctx, 
            [20, 30, 40, 10], 
            ['High Risk', 'Medium Risk', 'Low Risk', 'Cash'],
            ['#f43f5e', '#f59e0b', '#10b981', '#64748b']
        );
        return () => chart.destroy();
    }, [optimized]);

    const handleOptimize = () => {
        setIsOptimizing(true);
        setTimeout(() => {
            setIsOptimizing(false);
            setOptimized(true);
        }, 2000);
    };

    return html`
        <div className="glass p-8 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-bold text-white">AI Portfolio Rebalancing</h3>
                    <p className="text-sm text-slate-400">Optimize for current market volatility</p>
                </div>
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-2xl">
                    <${Lucide.RefreshCcw} size=${24} className=${isOptimizing ? 'animate-spin' : ''} />
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                <div className="flex items-center justify-center space-x-12 w-full">
                    <div className="flex-1 h-64 relative">
                        <canvas ref=${beforeChartRef}></canvas>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Current</span>
                            <span className="text-xl font-black text-rose-500">High Risk</span>
                        </div>
                    </div>

                    ${optimized && html`
                        <${Lucide.ArrowRight} className="text-slate-700" size=${32} />
                        <div className="flex-1 h-64 relative animate-slide-up">
                            <canvas ref=${afterChartRef}></canvas>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-[10px] font-bold text-slate-500 uppercase">Optimized</span>
                                <span className="text-xl font-black text-emerald-500">Safe</span>
                            </div>
                        </div>
                    `}
                </div>

                ${!optimized && html`
                    <button 
                        onClick=${handleOptimize}
                        disabled=${isOptimizing}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-900 font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all active:scale-[0.98] flex items-center justify-center space-x-3 disabled:opacity-50"
                    >
                        ${isOptimizing ? html`
                            <${Lucide.RefreshCcw} size=${20} className="animate-spin" />
                            <span>Rebalancing Assets...</span>
                        ` : html`
                            <${Lucide.Zap} size=${20} className="fill-current" />
                            <span>Optimize Portfolio</span>
                        `}
                    </button>
                `}

                ${optimized && html`
                    <div className="w-full p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center animate-slide-up">
                        <p className="text-emerald-400 font-bold text-sm">✓ Optimization Complete</p>
                        <p className="text-xs text-slate-400">Projected risk reduction: 64%</p>
                    </div>
                `}
            </div>
        </div>
    `;
}
