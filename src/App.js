import { React, ReactDOM, html } from './lib.js';
import Sidebar from './components/Sidebar.js';
import Header from './components/Header.js';
import MetricCards from './components/MetricCards.js';
import SentimentAnalytics from './components/SentimentAnalytics.js';
import StressSimulator from './components/StressSimulator.js';
import SustainableInvesting from './components/SustainableInvesting.js';
import WealthPredictor from './components/WealthPredictor.js';
import PortfolioOptimizer from './components/PortfolioOptimizer.js';
import DiversificationAlert from './components/DiversificationAlert.js';
import Chatbot from './components/Chatbot.js';
import Footer from './components/Footer.js';
import { portfolioData, sentimentTicker, esgRecommendations, wealthScenarios } from './data/mockData.js';

function App() {
    const [currentSection, setCurrentSection] = React.useState('Dashboard');

    const renderContent = () => {
        switch(currentSection) {
            case 'Dashboard':
                return html`
                    <div className="space-y-8 animate-slide-up">
                        <${MetricCards} data=${portfolioData} />
                        <${DiversificationAlert} />
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-1">
                                <${SentimentAnalytics} tickerData=${sentimentTicker} />
                            </div>
                            <div className="lg:col-span-2">
                                <${StressSimulator} />
                            </div>
                        </div>
                    </div>
                `;
            case 'Sentiment':
                return html`<div className="animate-slide-up"><${SentimentAnalytics} tickerData=${sentimentTicker} /></div>`;
            case 'Stress Test':
                return html`<div className="animate-slide-up h-[600px]"><${StressSimulator} /></div>`;
            case 'Predictions':
                return html`<div className="animate-slide-up h-[600px]"><${WealthPredictor} scenarios=${wealthScenarios} /></div>`;
            case 'Rebalancing':
                return html`<div className="animate-slide-up"><${PortfolioOptimizer} /></div>`;
            case 'ESG Portfolio':
                return html`<div className="animate-slide-up h-[600px]"><${SustainableInvesting} recommendations=${esgRecommendations} /></div>`;
            case 'Compliance':
                return html`
                    <div className="glass p-12 rounded-[40px] text-center animate-slide-up">
                        <h2 className="text-3xl font-bold mb-4">Compliance & Regulatory Framework</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">This dashboard is built following SEBI and DPDP Act 2023 guidelines. Data encryption is active with AES-256 standards.</p>
                    </div>
                `;
            default:
                return html`<div className="text-center p-20 text-slate-500">Section ${currentSection} is coming soon...</div>`;
        }
    };

    return html`
        <div className="flex bg-slate-950 text-white min-h-screen">
            <${Sidebar} currentSection=${currentSection} onNavigate=${setCurrentSection} />

            <main className="flex-1 ml-64 min-h-screen pb-12">
                <${Header} />

                <div className="max-w-[1400px] mx-auto p-8 space-y-8">
                    ${renderContent()}
                </div>

                <${Footer} />
            </main>

            <${Chatbot} />
        </div>
    `;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(html`<${App} />`);
