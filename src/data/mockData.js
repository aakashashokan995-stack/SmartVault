export const portfolioData = {
    balance: 125430.50,
    change: 12.5,
    riskScore: 34,
    esgScore: 88,
    holdings: [
        { name: 'HDFC Bank', type: 'Equity', weight: 25, return: 18.2, esg: 82, sentiment: 'Bullish' },
        { name: 'Reliance', type: 'Equity', weight: 20, return: 14.5, esg: 75, sentiment: 'Neutral' },
        { name: 'Apple Inc.', type: 'Equity', weight: 15, return: 22.1, esg: 90, sentiment: 'Bullish' },
        { name: 'Gold ETF', type: 'Commodity', weight: 20, return: 8.4, esg: 95, sentiment: 'Neutral' },
        { name: 'Govt Bonds', type: 'Fixed Income', weight: 20, return: 6.2, esg: 100, sentiment: 'Bearish' }
    ]
};

export const sentimentTicker = [
    { stock: 'HDFC Bank', score: 88, mood: 'Bullish' },
    { stock: 'Reliance', score: 75, mood: 'Neutral' },
    { stock: 'Infosys', score: 92, mood: 'Bullish' },
    { stock: 'Tesla', score: 45, mood: 'Bearish' },
    { stock: 'Nvidia', score: 98, mood: 'Ultra-Bullish' },
    { stock: 'Google', score: 81, mood: 'Bullish' }
];

export const esgRecommendations = [
    { name: 'Adani Green', sector: 'Energy', esg: 94, reason: 'Carbon Neutral by 2030' },
    { name: 'Tata Power', sector: 'Energy', esg: 89, reason: 'Leading in Renewables' },
    { name: 'Wipro', sector: 'Tech', esg: 91, reason: 'Ethical Governance Leader' }
];

export const wealthScenarios = {
    years: [currentYear(), currentYear()+2, currentYear()+4, currentYear()+6, currentYear()+8, currentYear()+10],
    conservative: [100, 115, 132, 151, 174, 201],
    moderate: [100, 125, 156, 195, 244, 305],
    aggressive: [100, 140, 196, 274, 384, 537]
};

function currentYear() {
    return new Date().getFullYear();
}
