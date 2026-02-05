import { ChildcareResult } from '../logic/childcareCalculations';
interface ResultsPanelProps { result: ChildcareResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Monthly Childcare Cost</h2>
            <div className="hero-number">{fmt(result.monthlyCostLow)} – {fmt(result.monthlyCostHigh)}</div>
            <div className="hero-label">Monthly childcare cost estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.annualCostLow)} – {fmt(result.annualCostHigh)}</div><div className="stat-label">Annual Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">${result.costPerHourLow.toFixed(2)}</div><div className="stat-label">Per Hour (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">${result.costPerHourHigh.toFixed(2)}</div><div className="stat-label">Per Hour (High)</div></div>
            </div>
        </div>
    );
}
