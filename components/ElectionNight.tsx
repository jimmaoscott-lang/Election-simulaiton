import React, { useState, useEffect } from 'react';
import { State } from '../data/states';
import USAMap from './USAMap';

interface ElectionNightProps {
  statesData: Record<string, State>;
  onFinish: () => void;
}

const ElectionNight: React.FC<ElectionNightProps> = ({ statesData, onFinish }) => {
  const [results, setResults] = useState<Record<string, 'player' | 'opponent'>>({});
  const [playerEV, setPlayerEV] = useState(0);
  const [opponentEV, setOpponentEV] = useState(0);
  const [currentStatus, setCurrentStatus] = useState("It's Election Night! The polls are closing...");

  useEffect(() => {
    const statesToCall = Object.values(statesData).sort((a, b) => a.electoralVotes - b.electoralVotes);
    let index = 0;

    const interval = setInterval(() => {
      if (index >= statesToCall.length) {
        clearInterval(interval);
        setCurrentStatus("All precincts reporting!");
        setTimeout(onFinish, 2000);
        return;
      }

      const state = statesToCall[index];
      const winner = state.playerSupport > state.opponentSupport ? 'player' : 'opponent';
      
      setCurrentStatus(`${state.name} (${state.electoralVotes} EV) has been called for the ${winner === 'player' ? 'Player' : 'Opponent'}!`);

      setResults(prev => ({ ...prev, [state.id]: winner }));
      if (winner === 'player') {
        setPlayerEV(prev => prev + state.electoralVotes);
      } else {
        setOpponentEV(prev => prev + state.electoralVotes);
      }

      index++;
    }, 150); // Call a state every 150ms

    return () => clearInterval(interval);
  }, [statesData, onFinish]);

  const mapDataWithResults = Object.entries(statesData).reduce((acc, [id, data]) => {
    const winner = results[id];
    acc[id] = {
      ...data,
      playerSupport: winner === 'player' ? 100 : 0,
      opponentSupport: winner === 'opponent' ? 100 : 0,
    };
    return acc;
  }, {} as Record<string, State>);

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-4 md:p-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">Election Night</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-center text-2xl font-bold">
        <div className={`p-4 rounded-lg transition-colors ${playerEV >= 270 ? 'bg-blue-800' : 'bg-gray-900'}`}>
            Player: <span className="text-blue-400">{playerEV}</span>
        </div>
        <div className={`p-4 rounded-lg transition-colors ${opponentEV >= 270 ? 'bg-red-800' : 'bg-gray-900'}`}>
            Opponent: <span className="text-red-400">{opponentEV}</span>
        </div>
      </div>
       <p className="text-center text-yellow-300 mb-4 italic h-6">{currentStatus}</p>
      
      <USAMap statesData={mapDataWithResults} selectedStateId={null} onStateClick={() => {}} />
    </div>
  );
};

export default ElectionNight;