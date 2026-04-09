import { html, Lucide } from '../lib.js';

export default function Footer() {
    return html`
        <footer className="mt-12 py-8 border-t border-slate-800 bg-slate-950/80 backdrop-blur-xl rounded-t-[50px]">
            <div className="container mx-auto px-8">
                <div className="flex flex-wrap justify-center gap-8 mb-8">
                    <div className="flex items-center space-x-2 text-slate-400 border border-slate-800 px-4 py-2 rounded-full bg-slate-900/50">
                        <${Lucide.ShieldCheck} size=${16} className="text-emerald-500" />
                        <span className="text-xs font-bold uppercase tracking-widest">SEBI Framework Compliant</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 border border-slate-800 px-4 py-2 rounded-full bg-slate-900/50">
                        <${Lucide.Lock} size=${16} className="text-cyan-500" />
                        <span className="text-xs font-bold uppercase tracking-widest">AES-256 Data Encryption</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 border border-slate-800 px-4 py-2 rounded-full bg-slate-900/50">
                        <${Lucide.CheckCircle2} size=${16} className="text-indigo-500" />
                        <span className="text-xs font-bold uppercase tracking-widest">AI-Verified Advisory</span>
                    </div>
                </div>
                
                <div className="text-center space-y-2">
                    <p className="text-xs text-slate-500">
                        &copy; 2026 Anti-Gravity AI Wealth Engine. All rights reserved. Registered Investment Advisor (AI-RA).
                    </p>
                    <p className="text-[10px] text-slate-600 max-w-2xl mx-auto italic">
                        Disclaimer: Investing in financial markets involves risk. AI-generated projections are probabilistic and should not be considered guaranteed outcomes. Please consult a human advisor for critical decisions.
                    </p>
                </div>
            </div>
        </footer>
    `;
}
