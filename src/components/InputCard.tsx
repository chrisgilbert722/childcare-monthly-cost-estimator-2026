import { ChildcareInput } from '../logic/childcareCalculations';

interface InputCardProps { inputs: ChildcareInput; setInputs: React.Dispatch<React.SetStateAction<ChildcareInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Child Age</label>
                    <select value={inputs.childAge} onChange={e => setInputs(prev => ({ ...prev, childAge: e.target.value }))}>
                        <option value="infant">Infant (0–12 months)</option>
                        <option value="toddler">Toddler (1–3 years)</option>
                        <option value="preschool">Preschool (3–5 years)</option>
                        <option value="school-age">School-Age (5+ years)</option>
                    </select>
                </div>
                <div className="input-group"><label>Care Type</label>
                    <select value={inputs.careType} onChange={e => setInputs(prev => ({ ...prev, careType: e.target.value }))}>
                        <option value="center">Daycare Center</option>
                        <option value="home">Home-Based Care</option>
                        <option value="nanny">Nanny</option>
                    </select>
                </div>
                <div className="input-group"><label>Hours per Week</label><input type="number" min="5" max="60" step="5" value={inputs.hoursPerWeek} onChange={e => setInputs(prev => ({ ...prev, hoursPerWeek: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Region Cost Tier</label>
                    <select value={inputs.regionTier} onChange={e => setInputs(prev => ({ ...prev, regionTier: e.target.value }))}>
                        <option value="low-cost">Low-Cost Region</option>
                        <option value="moderate">Moderate-Cost Region</option>
                        <option value="high-cost">High-Cost Region</option>
                        <option value="very-high">Very High-Cost Region</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
