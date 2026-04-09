import { html, Lucide } from '../lib.js';

const NavItem = ({ icon: IconName, label, active = false, onClick }) => {
    const Icon = Lucide[IconName];
    return html`
        <div 
            onClick=${onClick}
            className=${`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all ${
                active 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
        >
            <${Icon} size=${20} />
            <span className="font-medium">${label}</span>
        </div>
    `;
};

export default function Sidebar({ currentSection, onNavigate }) {
    return html`
        <aside className="w-64 h-screen glass border-r border-slate-800 p-6 flex flex-col fixed left-0 top-0 z-50">
            <div className="flex items-center space-x-3 mb-10 px-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
                    <${Lucide.Zap} size=${18} className="text-slate-900 fill-current" />
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-white">
                    ANTI-GRAVITY <span className="text-cyan-400 font-normal">AI</span>
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                <${NavItem} icon="LayoutDashboard" label="Dashboard" active=${currentSection === 'Dashboard'} onClick=${() => onNavigate('Dashboard')} />
                <${NavItem} icon="BarChart3" label="Sentiment" active=${currentSection === 'Sentiment'} onClick=${() => onNavigate('Sentiment')} />
                <${NavItem} icon="Zap" label="Stress Test" active=${currentSection === 'Stress Test'} onClick=${() => onNavigate('Stress Test')} />
                <${NavItem} icon="LineChart" label="Predictions" active=${currentSection === 'Predictions'} onClick=${() => onNavigate('Predictions')} />
                <${NavItem} icon="RefreshCcw" label="Rebalancing" active=${currentSection === 'Rebalancing'} onClick=${() => onNavigate('Rebalancing')} />
                <${NavItem} icon="Leaf" label="ESG Portfolio" active=${currentSection === 'ESG Portfolio'} onClick=${() => onNavigate('ESG Portfolio')} />
            </nav>

            <div className="pt-6 border-t border-slate-800 space-y-2">
                <${NavItem} icon="ShieldCheck" label="Compliance" active=${currentSection === 'Compliance'} onClick=${() => onNavigate('Compliance')} />
                <${NavItem} icon="HelpCircle" label="Support" active=${currentSection === 'Support'} onClick=${() => onNavigate('Support')} />
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/10">
                <p className="text-xs text-cyan-400 font-semibold mb-1 uppercase tracking-wider">AI Engine</p>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-white font-medium">Neural Net v4.0</span>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                </div>
            </div>
        </aside>
    `;
}
