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
    <main className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* 🌄 Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('/images/insect-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-black opacity-60 z-0" />

      {/* 🎁 Main Content */}
      <div className="relative z-10 px-6 py-12 flex items-center justify-center min-h-screen">
        <div className="max-w-3xl w-full bg-white/90 text-gray-800 rounded-lg shadow-lg p-8 text-center backdrop-blur-sm">
          {/* Typing Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 mb-6">
            <Typewriter
              words={[
                "Welcome to Tropical Insect Explorer",
                "Thank You IPB University 💚",
                "Special Thanks to Organizers & Committee",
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

          {/* Body Content */}
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            I would like to express my deepest appreciation to the entire team behind the
            <strong> 7th Summer Course on Tropical Insect Biology</strong> at <strong>IPB University</strong>.
          </p>

          <ul className="text-left text-gray-800 mb-6 list-disc list-inside text-base">
            <li><strong>Organizers</strong> – Dr. Windra Priawandiputra, for their planning and vision</li>
            <li><strong>Professors & Lecturers</strong> – for their insightful knowledge</li>
            <li><strong>Committee</strong> – for smooth coordination</li>
            <li><strong>All Participants</strong> – for creating a great environment</li>
          </ul>

          <div className="bg-blue-100 rounded p-4 mb-6 shadow-sm">
            <h2 className="text-lg font-semibold text-blue-800 mb-2">💙 My Group Members</h2>
            <ul className="text-gray-800 list-disc list-inside text-sm">
              <li>[Member 1 Name]</li>
              <li>Chan Su Thet</li>
              <li>Darren Rahayu</li>
              <li>[Your Name]</li>
            </ul>
          </div>

          <p className="italic text-gray-600 mb-8 text-sm">
            “Together, we explored, learned, and grew with passion.”
          </p>

          <button
            onClick={handleContinue}
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
          >
            Continue to App →
          </button>
        </div>
      </div>
    </main>
  );
}
