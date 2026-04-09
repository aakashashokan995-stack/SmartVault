import { html, Lucide } from '../lib.js';

export default function DiversificationAlert() {
    return html`
        <div className="glass p-6 rounded-3xl border border-rose-500/20 bg-rose-500/5">
            <div className="flex items-start space-x-4">
                <div className="p-3 bg-rose-500/20 text-rose-400 rounded-2xl">
                    <${Lucide.AlertTriangle} size=${24} />
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Smart Diversification Alert</h4>
                        <span className="text-[10px] font-black bg-rose-500 text-white px-2 py-0.5 rounded-full">CRITICAL</span>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">
                        High Correlation Risk detected! Your portfolio is <span className="text-white font-bold">82% concentrated in Technology</span>. 
                    </p>
                    
                    <div className="flex items-center space-x-3">
                        <button className="flex-1 py-2 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2">
                            <${Lucide.Share2} size=${14} />
                            <span>Diversify into Gold/Bonds</span>
                        </button>
                        <button className="p-2 text-slate-500 hover:text-white transition-colors">
                            <${Lucide.ArrowUpRight} size=${18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}
