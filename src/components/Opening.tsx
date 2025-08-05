'use client';

import { useState, useEffect } from "react";
import { Typewriter } from 'react-simple-typewriter';

export default function Opening({ onContinue }: Readonly<{ onContinue: () => void }>) {
  const [hasSeen, setHasSeen] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("hasSeenOpening");
    if (seen) setHasSeen(true);
  }, []);

  const handleContinue = () => {
    sessionStorage.setItem("hasSeenOpening", "true");
    onContinue();
  };

  if (hasSeen) return null;

  return (
    <main className="relative min-h-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* 🌄 Background Image with Soft Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('/insect-images/insect-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 z-0" />

      {/* 💡 Glassmorphism Box */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6 py-12">
        <div className="max-w-3xl w-full bg-white/60 text-gray-800 rounded-xl shadow-xl p-8 text-center backdrop-blur-md border border-white/20 transition-all duration-700 animate-fade-in">
          
          {/* 🔤 Typing Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900 mb-6 drop-shadow-lg">
            <Typewriter
              words={[
                "Welcome to Tropical Insect Explorer",
                "Thank You IPB University 💚",
                "Special Thanks to Committee",
                "Proud of My Group Members",
              ]}
              loop={false}
              cursor
              cursorStyle="|"
              typeSpeed={55}
              deleteSpeed={20}
              delaySpeed={1600}
            />
          </h1>

          {/* 📝 Appreciation Message */}
          <p className="text-base md:text-lg text-gray-900 mb-6 leading-relaxed">
            I would like to express my deepest appreciation to the team behind the <strong>7th Summer Course on Tropical Insect Biology</strong> at <strong>IPB University</strong>.
          </p>

          <ul className="text-left text-gray-900 mb-6 list-disc list-inside text-sm md:text-base">
            <li><strong>Organizers</strong> – Dr. Windra Priawandiputra for their planning and vision</li>
            <li><strong>Professors</strong> – for their insightful knowledge</li>
            <li><strong>Committee</strong> – for smooth coordination Specially for Mbah Ashaa</li>
            <li><strong>All Participants</strong> – for creating a great environment</li>
          </ul>

          {/* 👥 Group Members */}
          <div className="bg-white/50 rounded p-4 mb-6 shadow-inner border border-blue-200">
            <h2 className="text-lg font-semibold text-blue-800 mb-2">💙 My Group Members</h2>
            <ul className="text-gray-800 list-disc list-inside text-sm">
              <li>Annie from Pakistan</li>
              <li>Chan from Myanmar</li>
              <li>Darren from Australia</li>
              <li>Natt from Thailand</li>
            </ul>
          </div>

          {/* 🧠 Quote */}
          <p className="italic text-gray-700 mb-8 text-sm">
            “Together, we explored, learned, and grew with passion.”
          </p>

          {/* 🔘 Continue Button */}
          <button
            onClick={handleContinue}
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition font-medium shadow-md"
          >
            Continue to App →
          </button>
        </div>
      </div>
    </main>
  );
}
