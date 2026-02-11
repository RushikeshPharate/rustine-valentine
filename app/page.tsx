"use client";
import { useState, useEffect } from "react";

export default function ValentinePage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  const [isClient, setIsClient] = useState(false);

  // Ensure we are on the client to avoid hydration errors with window
  useEffect(() => {
    setIsClient(true);
  }, []);

  const phrases = [
    "No", "Are you sure?", "Really sure?", "Think again!", 
    "Last chance!", "Surely not?", "You might regret this!", 
    "Give it another thought!", "Are you absolutely certain?", 
    "This could be a mistake!", "Have a heart!", "Don't be so cold!", 
    "Change of heart?", "Wouldn't you reconsider?", 
    "Is that your final answer?", "You're breaking my heart ;("
  ];

  const moveButton = (e?: React.MouseEvent | React.TouchEvent) => {
    // Prevent default to stop mobile "clicks" after a touch
    if (e && 'preventDefault' in e) e.preventDefault();
    
    // Padding to keep button away from extreme edges
    const padding = 20;
    const x = Math.random() * (window.innerWidth - 150 - padding * 2) + padding;
    const y = Math.random() * (window.innerHeight - 100 - padding * 2) + padding;
    
    setPosition({ top: `${y}px`, left: `${x}px` });
    setNoCount(prev => prev + 1);
  };

  const yesButtonSize = noCount * 20 + 16;

  if (!isClient) return null;

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-pink-50 p-4 overflow-hidden touch-none">
      {yesPressed ? (
        <div className="flex flex-col items-center animate-bounce">
          <img 
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
            alt="Bear Kissing" 
            className="w-48 h-48 md:w-64 md:h-64"
          />
          <h1 className="text-4xl md:text-6xl font-bold my-6 text-center text-rose-600 drop-shadow-md p-2">
            Yay!! I love you 💖
          </h1>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full max-w-2xl text-center">
          <img 
            className="w-48 h-48 md:w-64 md:h-64 rounded-lg shadow-inner" 
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif" 
            alt="Cute Bear"
          />
          <h1 className="text-4xl md:text-6xl font-bold my-10 text-rose-500 font-serif leading-tight px-2">
            Ms. Kristine, will you be my Valentine?
          </h1>
          
          <div className="flex flex-col md:flex-row gap-6 items-center justify-center w-full relative min-h-[200px]">
            <button
              className="rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-all duration-200 shadow-xl px-8 py-3 z-10"
              style={{ fontSize: `${yesButtonSize}px` }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>

            <button
              className={`rounded-xl bg-red-500 text-white font-bold py-3 px-8 shadow-lg touch-none
                ${noCount > 0 ? 'fixed z-50' : 'relative z-10'}`}
              style={noCount > 0 ? { 
                top: position.top, 
                left: position.left, 
                transition: 'none', // Critical: Instant movement
                pointerEvents: 'auto'
              } : {}}
              // Handles desktop
              onMouseEnter={() => moveButton()}
              // Handles mobile: Triggered as soon as finger touches
              onTouchStart={(e) => moveButton(e)}
              // Prevents accidental clicks
              onClick={(e) => moveButton(e)}
            >
              {noCount === 0 ? "No" : phrases[Math.min(noCount, phrases.length - 1)]}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}