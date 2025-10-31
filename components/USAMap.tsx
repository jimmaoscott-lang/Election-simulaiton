import React from 'react';
import { State } from '../data/states';

interface USAMapProps {
  statesData: Record<string, State>;
  selectedStateId: string | null;
  onStateClick: (stateId: string) => void;
}

const USAMap: React.FC<USAMapProps> = ({ statesData, selectedStateId, onStateClick }) => {
  const getStateClassName = (stateId: string) => {
    const baseClasses = 'cursor-pointer transition-colors duration-300 ease-in-out';
    const state = statesData[stateId];
    const lead = state.playerSupport - state.opponentSupport;

    let fillClass = 'fill-purple-600'; // Toss-up
    if (lead > 5) fillClass = 'fill-blue-600'; // Player leading
    if (lead < -5) fillClass = 'fill-red-600'; // Opponent leading
    
    const strokeClass = stateId === selectedStateId 
      ? 'stroke-yellow-300 stroke-2' 
      : 'stroke-gray-900 stroke-1 hover:stroke-yellow-300 hover:stroke-2';

    return `${baseClasses} ${fillClass} ${strokeClass}`;
  };

  return (
    <div className="relative">
    <svg
      enableBackground="new 0 0 1000 589"
      version="1.1"
      viewBox="0 0 1000 589"
      width="100%"
      style={{ maxHeight: '70vh' }}
    >
        {Object.values(statesData).map(state => (
            <path
                key={state.id}
                id={state.id}
                data-name={state.name}
                d={state.d}
                onClick={() => onStateClick(state.id)}
                className={getStateClassName(state.id)}
            />
        ))}
         {Object.values(statesData).map(state => {
            const lead = state.playerSupport - state.opponentSupport;
            const leadText = lead > 0 ? `+${lead}` : `${lead}`;
            const leadColor = lead > 0 ? '#60a5fa' : lead < 0 ? '#f87171' : 'white'; // Corresponds to blue-400 and red-400

            const isSmallState = ['DC', 'RI', 'DE', 'MD', 'CT', 'NJ', 'VT', 'NH', 'MA'].includes(state.id);
            const fontSize = isSmallState ? 7 : 10;
            const lineHeight = isSmallState ? "8px" : "12px";
            
            // Adjust Y to center the text block vertically
            const yPosition = state.textY - (isSmallState ? 6 : 10);

            return (
                <text
                    key={`${state.id}-text`}
                    x={state.textX}
                    y={yPosition}
                    fontSize={fontSize}
                    fill="white"
                    textAnchor="middle"
                    className="pointer-events-none font-bold"
                    style={{ WebkitUserSelect: 'none', userSelect: 'none' }}
                >
                    <tspan x={state.textX} dy="0">{state.id}</tspan>
                    <tspan x={state.textX} dy={lineHeight} fill={leadColor}>{leadText}</tspan>
                    <tspan x={state.textX} dy={lineHeight}>{`${state.electoralVotes} EV`}</tspan>
                </text>
            );
        })}
    </svg>
    </div>
  );
};

export default USAMap;