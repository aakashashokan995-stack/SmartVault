import { React, html, Lucide } from '../lib.js';

export default function StressSimulator() {
    const [intensity, setIntensity] = React.useState(50);
    const [scenario, setScenario] = React.useState('Recession');
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    const scenarios = ['Pandemic', 'War', 'Recession', 'Gold Crash'];
    
    const calculateProjection = (int, scen) => {
        const base = [100000, 102000, 101000, 104000, 108000, 110000];
        const factor = int / 100;
        let impact = 0;
        
        switch(scen) {
            case 'Pandemic': impact = -20 * factor; break;
            case 'War': impact = -15 * factor; break;
            case 'Recession': impact = -30 * factor; break;
            case 'Gold Crash': impact = -10 * factor; break;
            default: impact = 0;
        }
        
        return base.map((val, i) => i > 2 ? val * (1 + (impact / 100)) : val);
    };

    React.useEffect(() => {
        if (!chartRef.current) return;
        
        const ctx = chartRef.current.getContext('2d');
        const labels = ['Jan', 'Feb', 'Mar', 'Apr (Event)', 'May', 'Jun'];
        const data = calculateProjection(intensity, scenario);

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        chartInstance.current = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Projected Portfolio Value',
                    data: data,
                    borderColor: intensity > 60 ? '#f43f5e' : '#06b6d4',
                    borderWidth: 3,
                    fill: true,
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    tension: 0.4,
                    pointBackgroundColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                }
            }
        });

        return () => chartInstance.current?.destroy();
    }, [intensity, scenario]);

    return html`
        <div className="glass p-8 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-bold text-white">Stress Test Simulator</h3>
                    <p className="text-sm text-slate-400">Simulate market shocks and analyze portfolio resilience</p>
                </div>
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-2xl">
                    <${Lucide.Zap} size=${24} />
                </div>
            </div>

            <div className="flex-1 min-h-[250px] mb-8 relative">
                <canvas ref=${chartRef}></canvas>
                <div className="absolute top-4 right-4 flex items-center space-x-2 bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-800">
                    <${Lucide.AlertCircle} size=${14} className=${intensity > 60 ? 'text-rose-500' : 'text-cyan-400'} />
                    <span className="text-xs font-bold text-white uppercase tracking-tighter">
                        ${intensity > 60 ? 'High Risk Exposure' : 'Low Impact Mode'}
                    </span>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                    ${scenarios.map(s => html`
                        <button 
                            key=${s}
                            onClick=${() => setScenario(s)}
                            className=${`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                                scenario === s 
                                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400' 
                                : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                            }`}
                        >
                            ${s}
                        </button>
                    `)}
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Scenario Intensity</label>
                        <span className=${`text-sm font-bold ${intensity > 70 ? 'text-rose-400' : 'text-cyan-400'}`}>
                            ${intensity}%
                        </span>
                    </div>
                    <input 
                        type="range" 
                        min="0" max="100" 
                        value=${intensity}
                        onChange=${(e) => setIntensity(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                </div>
            </div>
        </div>
    `;
}
