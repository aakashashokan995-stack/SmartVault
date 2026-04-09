import { html, Lucide } from '../lib.js';

export default function Header() {
    return html`
        <header className="h-20 flex items-center justify-between px-8 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-40">
            <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Investment Overview</h2>
                <p className="text-sm text-slate-400">Welcome back, Chief Investment Officer</p>
            </div>

            <div className="flex items-center space-x-6">
                <div className="relative group">
                    <${Lucide.Search} size=${18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search assets..." 
                        className="bg-slate-900 border border-slate-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 w-64 transition-all text-white"
                    />
                </div>

                <div className="flex items-center space-x-3 border-l border-slate-800 pl-6 text-slate-400">
                    <button className="p-2 hover:bg-slate-800 rounded-full hover:text-cyan-400 transition-all relative">
                        <${Lucide.Bell} size=${20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-slate-950"></span>
                    </button>
                    <button className="flex items-center space-x-3 p-1.5 hover:bg-slate-800 rounded-full transition-all border border-transparent hover:border-slate-700">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
                            <${Lucide.User} size=${18} className="text-slate-900 fill-current" />
                        </div>
                    </button>
                </div>
            </div>
        </header>
    `;
}
