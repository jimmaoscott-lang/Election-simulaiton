import React, { useMemo } from 'react';
import { State, statePopulations } from '../data/states';
import USAMap from './USAMap';

interface ResultsProps {
  statesData: Record<string, State>;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ statesData, onRestart }) => {

  const finalTally = useMemo(() => {
    let playerEV = 0;
    let opponentEV = 0;
    let playerPopVote = 0;
    let opponentPopVote = 0;

    Object.values(statesData).forEach(state => {
      const statePopulation = statePopulations[state.id] || 0;
      playerPopVote += Math.round(state.playerSupport / 100 * statePopulation);
      opponentPopVote += Math.round(state.opponentSupport / 100 * statePopulation);

      if (state.playerSupport > state.opponentSupport) {
        playerEV += state.electoralVotes;
      } else {
        opponentEV += state.electoralVotes;
      }
    });

    return { playerEV, opponentEV, playerPopVote, opponentPopVote };
  }, [statesData]);

  const mapDataWithResults = Object.entries(statesData).reduce((acc, [id, data]) => {
    acc[id] = {
      ...data,
      playerSupport: data.playerSupport > data.opponentSupport ? 100 : 0,
      opponentSupport: data.playerSupport <= data.opponentSupport ? 100 : 0,
    };
    return acc;
  }, {} as Record<string, State>);
  
  const playerWinsEV = finalTally.playerEV >= 270;
  const playerWinsPop = finalTally.playerPopVote > finalTally.opponentPopVote;
  
  let conclusionText = '';
  if(playerWinsEV) {
      conclusionText = "Congratulations, you've won the presidency!";
      if(!playerWinsPop) {
          conclusionText += " Notice that you won the 270 electoral votes needed, even though your opponent earned more individual votes nationwide. This is a key feature of the Electoral College system."
      }
  } else {
      conclusionText = "Unfortunately, you did not secure enough electoral votes to win the presidency.";
       if(playerWinsPop) {
          conclusionText += " Despite winning the national popular vote, you lost the Electoral College. This is a key feature of the system."
      }
  }

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-4 md:p-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">{playerWinsEV ? "Victory!" : "Better Luck Next Time!"}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-center">
        <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="text-xl font-bold text-gray-400">Final Electoral College Tally</h3>
            <p className="text-2xl mt-2"><span className="text-blue-400">Player: {finalTally.playerEV}</span> | <span className="text-red-400">Opponent: {finalTally.opponentEV}</span></p>
        </div>
        <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="text-xl font-bold text-gray-400">Final National Popular Vote</h3>
            <p className="text-2xl mt-2"><span className="text-blue-400">Player: {finalTally.playerPopVote.toLocaleString()}</span></p>
            <p className="text-2xl"><span className="text-red-400">Opponent: {finalTally.opponentPopVote.toLocaleString()}</span></p>
        </div>
      </div>

      <USAMap statesData={mapDataWithResults} selectedStateId={null} onStateClick={() => {}} />

      <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">{conclusionText}</p>
      
      <button onClick={onRestart} className="mt-8 bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105">
        Play Again
      </button>
    </div>
  );
};

export default Results;
