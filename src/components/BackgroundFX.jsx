import React from "react";

function BackgroundFX() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#05070f]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_60%,transparent_100%)]" />

      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-cyan-500/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] bg-indigo-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-fuchsia-500/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
    </div>
  );
}

export default BackgroundFX;
