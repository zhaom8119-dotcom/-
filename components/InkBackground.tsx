import React from 'react';

export const InkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-10">
      {/* Decorative Ink Splashes using CSS gradients/shapes approximation */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-ink-900 blur-[80px] opacity-40"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[300px] h-[300px] rounded-full bg-ink-800 blur-[60px] opacity-30"></div>
      <div className="absolute top-[40%] left-[20%] w-[100px] h-[100px] rounded-full bg-ink-700 blur-[40px] opacity-20"></div>
    </div>
  );
};