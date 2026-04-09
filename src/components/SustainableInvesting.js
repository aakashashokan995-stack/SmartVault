import { React, html, Lucide } from '../lib.js';

export default function SustainableInvesting({ recommendations }) {
    const [filters, setFilters] = React.useState({
        carbon: true,
        green: false,
        ethical: true
    });

    const toggleFilter = (key) => setFilters(prev => ({ ...prev, [key]: !prev[key] }));

    return html`
        <div className="glass p-8 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-bold text-white">Sustainable (ESG) Investing</h3>
                    <p className="text-sm text-slate-400">Align your portfolio with your values</p>
                </div>
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
                    <${Lucide.Leaf} size=${24} />
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <div className="flex items-center space-x-3">
                        <${Lucide.Globe} size=${18} className="text-emerald-400" />
                        <span className="text-sm font-medium text-slate-200">Carbon Neutral</span>
                    </div>
                    <button 
                        onClick=${() => toggleFilter('carbon')}
                        className=${`w-10 h-5 rounded-full transition-all relative ${filters.carbon ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <div className=${`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${filters.carbon ? 'left-6' : 'left-1'}`}></div>
                    </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <div className="flex items-center space-x-3">
                        <${Lucide.Zap} size=${18} className="text-cyan-400" />
                        <span className="text-sm font-medium text-slate-200">Green Energy</span>
                    </div>
                    <button 
                        onClick=${() => toggleFilter('green')}
                        className=${`w-10 h-5 rounded-full transition-all relative ${filters.green ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <div className=${`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${filters.green ? 'left-6' : 'left-1'}`}></div>
                    </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <div className="flex items-center space-x-3">
                        <${Lucide.ShieldCheck} size=${18} className="text-indigo-400" />
                        <span className="text-sm font-medium text-slate-200">Ethical Governance</span>
                    </div>
                    <button 
                        onClick=${() => toggleFilter('ethical')}
                        className=${`w-10 h-5 rounded-full transition-all relative ${filters.ethical ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <div className=${`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${filters.ethical ? 'left-6' : 'left-1'}`}></div>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-hide">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">AI Recommended Stocks</h4>
                ${recommendations.map((stock, i) => html`
                    <div key=${i} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-500/30 transition-all cursor-default group">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-bold text-white uppercase">${stock.name}</span>
                            <span className="text-xs font-bold text-emerald-400">${stock.esg} ESG</span>
                        </div>
                        <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">${stock.reason}</p>
                    </div>
                `)}
            </div>
        </div>
    `;
}
