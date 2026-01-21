
import React, { useEffect, useState } from 'react';

interface WinScreenProps {
  night: number;
  onNext: () => void;
}

const WinScreen: React.FC<WinScreenProps> = ({ night, onNext }) => {
  const [showPaycheck, setShowPaycheck] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPaycheck(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 bg-black z-[250] flex flex-col items-center justify-center text-white">
      {!showPaycheck ? (
        <div className="text-center animate-pulse">
          <h1 className="text-[200px] font-black text-white italic leading-none">6 AM</h1>
          <p className="text-3xl tracking-[1rem] uppercase text-zinc-400">Survival Complete</p>
        </div>
      ) : (
        <div className="bg-zinc-100 p-8 w-[600px] text-zinc-900 border-[12px] border-zinc-400 shadow-2xl animate-[slideUp_1s_ease-out]">
           <div className="border-b-2 border-zinc-900 mb-4 pb-2 flex justify-between items-end">
              <div>
                <h2 className="text-3xl font-black italic uppercase">Fazbear Entertainment</h2>
                <p className="text-xs">VALUED EMPLOYEE REWARD</p>
              </div>
              <div className="text-right">
                <p className="text-xs">DATE: 11-12-1987</p>
                <p className="text-xs font-bold">SERIAL: #00{night}FNAF</p>
              </div>
           </div>
           
           <div className="py-8 text-center border-b-2 border-zinc-300 mb-8">
              <p className="text-sm uppercase tracking-widest text-zinc-500">PAY TO THE ORDER OF</p>
              <h3 className="text-4xl font-bold font-mono">JEREMY FITZGERALD</h3>
           </div>

           <div className="flex justify-between items-center mb-8">
              <div className="text-2xl font-black">$120.00</div>
              <div className="text-xs uppercase italic">Minimum Wage Satisfaction Guaranteed</div>
           </div>

           <button 
             onClick={onNext}
             className="w-full py-4 bg-zinc-900 text-white font-bold hover:bg-zinc-700 transition-colors uppercase tracking-widest"
           >
             Proceed to Next Night
           </button>
        </div>
      )}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default WinScreen;
