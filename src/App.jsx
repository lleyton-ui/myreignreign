import React, { useState, useEffect } from 'react';
import { Heart, Send, PenTool, Sparkles } from 'lucide-react';

const App = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [likes, setLikes] = useState(0);

  // Animation trigger on load
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Use inline styles for the handwritten font feel since we can't rely on local assets
  // We'll use common cursive fallbacks or Google Fonts imports
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Indie+Flower&display=swap';
  fontLink.rel = 'stylesheet';
  document.head.appendChild(fontLink);

  return (
    <div className="min-h-screen bg-[#fdf6e3] flex flex-col items-center justify-center p-4 sm:p-8 font-['Caveat',_cursive]">
      {/* Floating Decorative Hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              opacity: 0.15
            }}
          >
            <Heart size={48} fill="#e53e3e" color="#e53e3e" />
          </div>
        ))}
      </div>

      {/* The Notepad Container */}
      <div 
        className={`w-full max-w-2xl bg-[#fffef0] shadow-2xl rounded-sm border-l-[30px] border-l-red-200 relative transform transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100 rotate-1' : 'translate-y-10 opacity-0'
        }`}
        style={{
          boxShadow: '5px 5px 15px rgba(0,0,0,0.1), -1px 0 0px #e2e8f0',
          minHeight: '80vh'
        }}
      >
        {/* Horizontal Lines */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px)',
          backgroundSize: '100% 2.5rem',
          marginTop: '4rem'
        }}></div>

        {/* Notepad Content */}
        <div className="relative p-8 sm:p-12 pt-16">
          <header className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">My Dearest,</h1>
              <p className="text-gray-500 text-lg">March 26, 2026</p>
            </div>
            <Sparkles className="text-yellow-400 animate-pulse" />
          </header>

          <main className="text-2xl sm:text-3xl leading-[2.5rem] text-gray-700 space-y-10">
            <p>
              i know i can be so very annoying sometimes, it's just that every time 
              the distance feels a bit too long or the day feels a bit too quiet, 
              i find myself missing you so much it makes me cry☹️ sorry for being like this
              sadyang namimiss lang talaga kita kapag ganito ako sayoo and sana hindi ka 
              magsawa sa akin kahit na ganito ako, i just want you to know that i love you so much
              alam ko naman magkikita tayoooo and gustong gusto na talaga kita yakapin at makita ulit
              maybe tomorrow imma try na pumunta sainyo kauwi mo sa scholar kasi gusto na kitang yakapin-
              ng mahigpit☹️
            </p>

            <p>
              thank you for being my safe space everyday and for putting up with my 
              dramatic heart, i'm writing this because i want you to know 
              that even though na matagal na tayo di nag kikita(nag kita pa lang tayo nakaraan), 
              you're always in my thoughts and in my heart,,
              i love you so much and i can't wait to see you again soon
            </p>

            <p className="pt-4">
              di na ako makapag hintay na makita kita ulit🧡☹️
            </p>
          </main>

          <footer className="mt-16 border-t border-dashed border-gray-300 pt-8">
            <div className="flex flex-col items-end">
              <p className="text-3xl text-gray-800">always yours baby,</p>
              <p className="text-4xl font-bold text-red-600 mt-2">-lley</p>
            </div>

            <div className="mt-12 bg-red-50 p-4 rounded-lg border border-red-100 inline-block rotate-[-1deg]">
              <p className="text-xl text-red-800 font-['Indie_Flower',_cursive]">
                welp, habang binasa mo yung buong letter,, namimiss na kita ng sobra sobra and hindi ko na matiis☹️🧡
              </p>
            </div>
          </footer>
        </div>

        {/* Interaction Section */}
        <div className="absolute bottom-[-60px] left-0 right-0 flex justify-center gap-4 py-4">
          <button 
            onClick={() => setLikes(prev => prev + 1)}
            className="flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 group"
          >
            <Heart 
              className={`transition-colors ${likes > 0 ? 'fill-red-500 text-red-500' : 'text-gray-400 group-hover:text-red-400'}`} 
              size={20} 
            />
            <span className="text-gray-600 font-sans text-sm font-bold">{likes > 0 ? likes : 'Send Love'}</span>
          </button>
        </div>
      </div>

      {/* Bottom helper text */}
      <p className="mt-20 text-gray-400 font-sans text-xs italic">
        ngayon ko lang ginawa to so.. ayun
      </p>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        body {
          margin: 0;
          background-color: #fdf6e3;
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
};

export default App;