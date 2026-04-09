import { React, html, Lucide } from '../lib.js';

const Gauge = ({ value }) => {
    const rotation = (value / 100) * 180 - 90;
    return html`
        <div className="relative w-48 h-24 mx-auto overflow-hidden">
            <svg viewBox="0 0 100 50" className="w-full h-full">
                <path 
                    d="M 10 50 A 40 40 0 0 1 90 50" 
                    fill="none" 
                    stroke="rgba(255,255,255,0.05)" 
                    strokeWidth="10" 
                    strokeLinecap="round"
                />
                <path 
                    d="M 10 50 A 40 40 0 0 1 30 16" 
                    fill="none" 
                    stroke="#f43f5e" 
                    strokeWidth="10" 
                />
                <path 
                    d="M 30 16 A 40 40 0 0 1 70 16" 
                    fill="none" 
                    stroke="#eab308" 
                    strokeWidth="10" 
                />
                <path 
                    d="M 70 16 A 40 40 0 0 1 90 50" 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="10" 
                />
            </svg>
            
            <div 
                className="absolute bottom-0 left-1/2 w-1 h-20 bg-white origin-bottom -translate-x-1/2 rounded-full transition-transform duration-1000 ease-out"
                style=${{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
            >
                <div className="w-3 h-3 bg-white rounded-full absolute -bottom-1.5 -left-1 shadow-[0_0_10px_white]"></div>
            </div>
        </div>
    `;
};

export default function SentimentAnalytics({ tickerData }) {
    const [score, setScore] = React.useState(72);
    
    React.useEffect(() => {
        const interval = setInterval(() => {
            setScore(prev => Math.min(100, Math.max(0, prev + (Math.random() * 4 - 2))));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const getMoodText = (s) => s > 75 ? 'Greed' : s < 25 ? 'Fear' : 'Neutral';
    const getMoodColor = (s) => s > 75 ? 'text-emerald-400' : s < 25 ? 'text-rose-400' : 'text-yellow-400';

    return html`
        <div className="space-y-6">
            <div className="glass p-8 rounded-3xl text-center">
                <h3 className="text-xl font-bold text-white mb-8">Fear & Greed Index</h3>
                <${Gauge} value=${score} />
                <div className="mt-4">
                    <p className=${`text-4xl font-black ${getMoodColor(score)} tracking-tighter`}>
                        ${Math.round(score)}
                    </p>
                    <p className="text-sm text-slate-400 font-medium uppercase tracking-widest mt-1">
                        Current Mood: <span className=${getMoodColor(score)}>${getMoodText(score)}</span>
                    </p>
                </div>
            </div>

            <div className="glass p-4 rounded-2xl overflow-hidden relative">
                <div className="flex items-center space-x-2 mb-3 px-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">AI Sentiment Ticker</span>
                </div>
                
                <div className="flex space-x-6 animate-marquee whitespace-nowrap overflow-x-auto scrollbar-hide py-2">
                    ${tickerData.concat(tickerData).map((item, i) => html`
                        <div key=${i} className="flex items-center space-x-2 bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
                            <span className="text-sm font-bold text-white">${item.stock}</span>
                            <span className=${`text-xs font-medium ${item.score > 70 ? 'text-emerald-400' : 'text-slate-400'}`}>
                                ${item.score}%
                            </span>
                            ${item.score > 70 ? html`<${Lucide.TrendingUp} size=${14} className="text-emerald-500" />` 
                             : item.score < 40 ? html`<${Lucide.TrendingDown} size=${14} className="text-rose-500" />` 
                             : html`<${Lucide.Minus} size=${14} className="text-slate-500" />`}
                        </div>
                    `)}
                </div>
            </div>
        </div>
    `;
}
