
import React from 'react';
import { SafetyEvent } from '../types';
import { Share2 } from 'lucide-react';

interface SafetyCardProps {
  event: SafetyEvent;
}

const SafetyCard: React.FC<SafetyCardProps> = ({ event }) => {
  const riskColors = {
    Low: 'bg-green-50 text-green-700 border-green-100',
    Medium: 'bg-yellow-50 text-yellow-700 border-yellow-100',
    High: 'bg-red-50 text-red-700 border-red-100',
  };

  const handleShare = async () => {
    const shareData = {
      title: `Life Safety Studio: ${event.activity}`,
      text: `Check out this safety insight about ${event.activity}.\nHazard: ${event.hazardDescription}\nPrevention: ${event.mitigationSteps.join(', ')}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: Copy to clipboard if Web Share API is not supported
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}`);
        alert('Safety information copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${riskColors[event.riskLevel]}`}>
            {event.riskLevel} Risk
          </span>
          <span className="text-slate-400 text-sm italic">{event.category}</span>
        </div>
        
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{event.activity}</h3>
          <button 
            onClick={handleShare}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Share Insight"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Potential Hazard</h4>
            <p className="text-slate-700 text-sm leading-relaxed">{event.hazardDescription}</p>
          </div>

          <div className="bg-red-50/50 p-3 rounded-lg border border-red-100/50">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">Common Near-Miss</h4>
            <p className="text-slate-700 text-sm leading-relaxed">"{event.nearMissScenario}"</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Prevention</h4>
            <ul className="space-y-1.5">
              {event.mitigationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-red-500 mt-0.5">●</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyCard;
