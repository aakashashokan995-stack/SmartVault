import { html, Lucide } from '../lib.js';

const Card = ({ title, value, subtext, icon: IconName, color }) => {
    const Icon = Lucide[IconName];
    return html`
        <div className="glass glass-hover p-6 rounded-3xl relative overflow-hidden group">
            <div className=${`absolute top-0 right-0 w-24 h-24 bg-${color}-500/5 rounded-bl-[100px] -mr-8 -mt-8 group-hover:bg-${color}-500/10 transition-all`}></div>
            
            <div className="flex items-start justify-between mb-4">
                <div className=${`p-3 rounded-2xl bg-${color}-500/10 text-${color}-400`}>
                    <${Icon} size=${24} />
                </div>
                <div className=${`text-xs font-bold px-2 py-1 rounded-full bg-${color}-500/10 text-${color}-400 border border-${color}-500/20`}>
                    LIVE
                </div>
            </div>
            
            <h3 className="text-slate-400 text-sm font-medium mb-1">${title}</h3>
            <p className="text-3xl font-extrabold text-white tracking-tight">${value}</p>
            <p className=${`text-xs mt-2 flex items-center ${subtext.startsWith('+') ? 'text-emerald-400' : 'text-slate-500'}`}>
                ${subtext} <span className="ml-1 text-slate-500 font-normal">vs last month</span>
            </p>
        </div>
    `;
};

export default function MetricCards({ data }) {
    return html`
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <${Card} 
                title="Portfolio Balance" 
                value=${`$${data.balance.toLocaleString()}`} 
                subtext="+12.5%" 
                icon="DollarSign" 
                color="cyan" 
            />
            <${Card} 
                title="Performance" 
                value="18.2%" 
                subtext="+4.2%" 
                icon="TrendingUp" 
                color="emerald" 
            />
            <${Card} 
                title="Risk Score" 
                value=${data.riskScore} 
                subtext="Stable" 
                icon="Shield" 
                color="indigo" 
            />
            <${Card} 
                title="ESG Rating" 
                value=${`${data.esgScore}/100`} 
                subtext="+2pts" 
                icon="Leaf" 
                color="emerald" 
            />
        </div>
    `;
}
