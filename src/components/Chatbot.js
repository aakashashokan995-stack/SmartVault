import { React, html, Lucide } from '../lib.js';

export default function Chatbot() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [message, setMessage] = React.useState('');
    const [chat, setChat] = React.useState([
        { role: 'bot', text: "Hello! I'm your AI Wealth Advisor. How can I help you optimize your portfolio today?" }
    ]);

    const handleSend = () => {
        if (!message.trim()) return;
        setChat([...chat, { role: 'user', text: message }]);
        setMessage('');
        
        setTimeout(() => {
            setChat(prev => [...prev, { 
                role: 'bot', 
                text: "Analyzing your request... Based on your current risk profile, I recommend increasing your exposure to ESG funds by 5%." 
            }]);
        }, 1000);
    };

    const chips = ['Analyze my risk', 'Top 5 ESG funds', 'Market outlook'];

    return html`
        <div className="fixed bottom-8 right-8 z-[60]">
            ${!isOpen && html`
                <button 
                    onClick=${() => setIsOpen(true)}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-[0_0_30px_rgba(6,182,212,0.4)] flex items-center justify-center text-slate-900 transition-transform hover:scale-110 active:scale-95 group"
                >
                    <${Lucide.MessageSquare} size=${28} className="group-hover:rotate-12 transition-transform" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-slate-950 animate-bounce"></div>
                </button>
            `}

            ${isOpen && html`
                <div className="glass w-96 h-[500px] rounded-[32px] flex flex-col overflow-hidden animate-slide-up">
                    <div className="p-5 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                <${Lucide.Sparkles} size=${20} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white">AI Advisor</h4>
                                <div className="flex items-center space-x-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Active Intelligence</span>
                                </div>
                            </div>
                        </div>
                        <button onClick=${() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                            <${Lucide.X} size=${20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide">
                        ${chat.map((msg, i) => html`
                            <div key=${i} className=${`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className=${`max-w-[80%] p-3 rounded-2xl text-sm ${
                                    msg.role === 'user' 
                                    ? 'bg-cyan-500 text-slate-900 font-medium rounded-tr-none' 
                                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                                }`}>
                                    ${msg.text}
                                </div>
                            </div>
                        `)}
                    </div>

                    <div className="p-5 bg-slate-900/50 border-t border-slate-800 space-y-4">
                        <div className="flex flex-wrap gap-2">
                            ${chips.map(c => html`
                                <button 
                                    key=${c}
                                    onClick=${() => setMessage(c)}
                                    className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-full hover:bg-cyan-500/20 transition-all"
                                >
                                    ${c}
                                </button>
                            `)}
                        </div>
                        <div className="relative">
                            <input 
                                type="text"
                                value=${message}
                                onChange=${(e) => setMessage(e.target.value)}
                                onKeyDown=${(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask your AI advisor..."
                                className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-cyan-500/50 text-white placeholder:text-slate-500"
                            />
                            <button 
                                onClick=${handleSend}
                                className="absolute right-2 top-2 p-2 bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors"
                            >
                                <${Lucide.Send} size=${16} />
                            </button>
                        </div>
                    </div>
                </div>
            `}
        </div>
    `;
}
