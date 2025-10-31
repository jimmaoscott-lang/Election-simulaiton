import React from 'react';

interface WelcomeProps {
  onStartGame: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStartGame }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800 rounded-xl shadow-2xl">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-teal-300">Welcome to Race to 270!</h1>
      <p className="text-lg text-gray-300 max-w-2xl mb-6">
        Your mission is to win the presidency by securing at least 270 electoral votes.
      </p>
      <p className="text-lg text-gray-300 max-w-2xl mb-8">
        You have <span className="font-bold text-white">10 weeks</span> and a <span className="font-bold text-white">$100 million</span> budget. Good luck!
      </p>
      <button
        onClick={onStartGame}
        className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Start Campaign
      </button>
    </div>
  );
};

export default Welcome;
