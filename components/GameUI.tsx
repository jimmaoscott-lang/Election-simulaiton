import React, { useState, useMemo } from 'react';
import { State } from '../data/states';
import USAMap from './USAMap';

interface GameUIProps {
  statesData: Record<string, State>;
  currentWeek: number;
  budget: number;
  selectedStateId: string | null;
  setSelectedStateId: (id: string | null) => void;
  onVisitState: () => void;
  onRunAds: () => void;
  onGetEndorsement: () => void;
  onHoldRally: () => void;
  onFundraise: () => void;
  onEndTurn: () => void;
  newsEvent: string | null;
  actionsThisWeek: { visits: number; rallies: number };
  opponentReport: string | null;
}

const StateActionsModal: React.FC<{
  state: State;
  budget: number;
  onVisit: () => void;
  onAd: () => void;
  onEndorse: () => void;
  onRally: () => void;
  onClose: () => void;
  actionsThisWeek: { visits: number; rallies: number };
}> = ({ state, budget, onVisit, onAd, onEndorse, onRally, onClose, actionsThisWeek }) => {
  const visitsDisabled = actionsThisWeek.visits >= 3;
  const ralliesDisabled = actionsThisWeek.rallies >= 3;

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg p-6 shadow-xl text-left w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <h3 className="text-2xl font-bold mb-4 text-teal-300">{state.name}</h3>
        <p className="text-gray-400 text-sm mb-4">You can visit and hold a rally in up to 3 states each per week. Ads and endorsements are unlimited.</p>
        <div className="space-y-3">
          <button
            onClick={onVisit}
            disabled={budget < 500000 || visitsDisabled}
            className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-teal-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <p className="font-bold">Visit State ({actionsThisWeek.visits}/3 used)</p>
            <p className="text-sm text-gray-300">Cost: $500k | Effect: +5 Player Support</p>
          </button>
          <button
            onClick={onAd}
            disabled={budget < 3000000}
            className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-teal-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <p className="font-bold">Run TV Ads</p>
            <p className="text-sm text-gray-300">Cost: $3M | Effect: +2 Player Support</p>
          </button>
          <button
            onClick={onRally}
            disabled={budget < 4000000 || ralliesDisabled}
            className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-teal-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <p className="font-bold">Hold a Rally ({actionsThisWeek.rallies}/3 used)</p>
            <p className="text-sm text-gray-300">Cost: $4M | Effect: +4 Player Support</p>
          </button>
          <button
            onClick={onEndorse}
            disabled={budget < 1000000}
            className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-teal-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <p className="font-bold">Get Endorsement</p>
            <p className="text-sm text-gray-300">Cost: $1M | Effect: +1 Support in this state</p>
          </button>
        </div>
        <button onClick={onClose} className="mt-6 w-full p-2 bg-gray-600 hover:bg-gray-500 rounded-md">Close</button>
      </div>
    </div>
  );
}

const PollsModal: React.FC<{
    states: State[];
    onClose: () => void;
}> = ({ states, onClose }) => (
     <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-20" onClick={onClose}>
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
             <h3 className="text-2xl font-bold mb-4 text-teal-300 flex-shrink-0">State Polling Data</h3>
             <div className="overflow-y-auto">
                 <table className="w-full text-left">
                    <thead className="sticky top-0 bg-gray-800">
                        <tr className="border-b border-gray-600">
                            <th className="p-2 font-semibold">State</th>
                            <th className="p-2 text-blue-400 font-semibold">Player Support</th>
                            <th className="p-2 text-red-400 font-semibold">Opponent Support</th>
                            <th className="p-2 font-semibold">Electoral Votes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {states.map(state => (
                            <tr key={state.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="p-2 font-semibold text-white">{state.name}</td>
                                <td className="p-2 text-blue-400 font-bold">{state.playerSupport}%</td>
                                <td className="p-2 text-red-400 font-bold">{state.opponentSupport}%</td>
                                <td className="p-2 text-gray-300">{state.electoralVotes}</td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
             </div>
             <button onClick={onClose} className="mt-6 w-full p-2 bg-gray-600 hover:bg-gray-500 rounded-md flex-shrink-0">Close</button>
        </div>
     </div>
);


const GameUI: React.FC<GameUIProps> = (props) => {
  const { statesData, currentWeek, budget, selectedStateId, setSelectedStateId, newsEvent, actionsThisWeek, opponentReport } = props;
  const [showPolls, setShowPolls] = useState(false);
  
  const electoralSummary = useMemo(() => {
    return Object.values(statesData).reduce((acc, state) => {
      const lead = state.playerSupport - state.opponentSupport;
      if (lead > 0) acc.player += state.electoralVotes;
      else if (lead < 0) acc.opponent += state.electoralVotes;
      else acc.tossup += state.electoralVotes;
      return acc;
    }, { player: 0, opponent: 0, tossup: 0 });
  }, [statesData]);

  return (
    <div className="w-full">
      {selectedStateId && <StateActionsModal 
        state={statesData[selectedStateId]} 
        budget={budget} 
        onVisit={props.onVisitState} 
        onAd={props.onRunAds}
        onEndorse={props.onGetEndorsement}
        onRally={props.onHoldRally}
        onClose={() => setSelectedStateId(null)} 
        actionsThisWeek={actionsThisWeek}
      />}
      {showPolls && <PollsModal states={Object.values(statesData).sort((a,b) => a.name.localeCompare(b.name))} onClose={() => setShowPolls(false)} />}

      <div className="bg-gray-800 rounded-xl shadow-2xl p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-center">
            <div className="bg-gray-900 p-3 rounded-lg flex flex-col justify-center">
                <h2 className="text-xl md:text-2xl font-semibold">Week: <span className="text-teal-400">{currentWeek} / 10</span></h2>
                <div className="text-sm text-gray-400 mt-1">
                    <span>Visits: <span className={actionsThisWeek.visits >= 3 ? 'text-red-500 font-bold' : 'text-white'}>{actionsThisWeek.visits}/3</span></span> |
                    <span> Rallies: <span className={actionsThisWeek.rallies >= 3 ? 'text-red-500 font-bold' : 'text-white'}>{actionsThisWeek.rallies}/3</span></span>
                </div>
            </div>
            <div className="bg-gray-900 p-3 rounded-lg flex items-center justify-center">
                <h2 className="text-xl md:text-2xl font-semibold">Budget: <span className="text-teal-400">${(budget / 1_000_000).toFixed(2)}M</span></h2>
            </div>
             <div className="bg-gray-900 p-3 rounded-lg flex items-center justify-center">
                <h2 className="text-sm md:text-base font-semibold">Polling EVs: <span className="text-blue-400">P:{electoralSummary.player}</span>, <span className="text-red-400">O:{electoralSummary.opponent}</span>, <span className="text-purple-400">T:{electoralSummary.tossup}</span></h2>
            </div>
        </div>
        
        <div className="text-center text-yellow-300 mb-4 italic h-12 flex flex-col justify-center text-sm">
          {opponentReport && <p className="leading-tight"><span className="font-bold">Last Week:</span> {opponentReport}</p>}
          {newsEvent && <p className="leading-tight">{newsEvent}</p>}
        </div>

        <div className="relative">
            <USAMap 
                statesData={statesData}
                selectedStateId={selectedStateId} 
                onStateClick={(id) => setSelectedStateId(id)} 
            />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <button onClick={props.onFundraise} className="w-full p-4 bg-green-600 hover:bg-green-700 rounded-lg text-lg font-bold transition-transform transform hover:scale-105">Fundraise (+$10M, Ends Week)</button>
        <button onClick={() => setShowPolls(true)} className="w-full p-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-bold transition-transform transform hover:scale-105">Poll the States</button>
        <button onClick={props.onEndTurn} className="w-full p-4 bg-red-600 hover:bg-red-700 rounded-lg text-lg font-bold transition-transform transform hover:scale-105">End Week</button>
      </div>
    </div>
  );
};

export default GameUI;