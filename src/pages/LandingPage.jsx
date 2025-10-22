// LandingPage.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import ThreeDMarqueeDemoSecond from "../components/ThreeDMarqueeDemoSecond";
import TimelineDemo from "@/components/TimelineDemo";
import NavbarDemo from "@/components/NavBarDemo";
import GoogleGeminiEffectDemo from "@/components/GoogleGeminiEffectDemo";
import MacbookScrollDemo from "@/components/MacBookScrollDemo";
import PeerConnect from "./PeerConnect";
import EduResources from "./EduResources";

// Note: No more CSS import or backgroundImageUrl constant needed here.

const LandingPage = () => {
  return (
    // The section is back to its original centered layout
    <div className="w-full h-full">
    <NavbarDemo />
    <section className="w-full px-4 py-24 grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-6xl mx-auto">
      <div>
        <span className="block mb-4 text-xs md:text-sm text-indigo-500 font-medium">
          Your Mental Wellness Companion
        </span>
        <h3 className="text-4xl md:text-6xl font-semibold">
          A Mind-Space to talk and grow
        </h3>
        <p className="text-base md:text-lg text-slate-700 my-4 md:my-6">
          Discover a new path to mental clarity with our AI companion, designed to listen and provide supportive guidance. Our platform offers a secure and non-judgmental space for you to explore your thoughts and feelings, available whenever you need it. Join us today and take the first step towards a healthier, happier you.
        </p>

        {/* The organized button layout is kept */}
        <div className="flex flex-col items-start gap-4">
          
          <Link to="/chat">
            <button className="bg-indigo-500 text-white font-medium py-3 px-6 rounded-lg text-lg transition-all hover:bg-indigo-600 active:scale-95 shadow-lg hover:shadow-xl">
              Chat with AI Therapist
            </button>
          </Link>

          <div className="flex items-center gap-4 mt-2 text-sm">
            <Link 
              to="/signup" 
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Sign Up for Newsletter
            </Link>
            <span className="text-slate-300">|</span>
            <button className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">
              Find a Center Nearby
            </button>
          </div>

        </div>
      </div>
      <ShuffleGrid />
    </section>
    <ThreeDMarqueeDemoSecond  />
    <GoogleGeminiEffectDemo />
    <MacbookScrollDemo />
    <PeerConnect />
    <TimelineDemo />
    <EduResources />
    </div>
  );
};

// ... The rest of your component code (shuffle, squareData, ShuffleGrid) remains the same.

const shuffle = (array) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData = [
  {
    id: 1,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445910.png",
  },
  {
    id: 2,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445773.png",
  },
  {
    id: 3,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445809.png",
  },
  {
    id: 4,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445916.png",
  },
  {
    id: 5,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445867.png",
  },
  {
    id: 6,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445889.png",
  },
  {
    id: 7,
src: "https://cdn-icons-png.flaticon.com/256/8445/8445829.png"  },
  {
    id: 8,
src: "https://cdn-icons-png.flaticon.com/256/8445/8445873.png"  },
  {
    id: 9,
 src: "https://cdn-icons-png.flaticon.com/256/8445/8445784.png"  },
  {
    id: 10,
 src: "https://cdn-icons-png.flaticon.com/256/8445/8445882.png"  },
  {
    id: 11,
 src: "https://cdn-icons-png.flaticon.com/256/8445/8445930.png"  },
  {
    id: 12,
 src: "https://cdn-icons-png.flaticon.com/256/8445/8445829.png"  },
  {
    id: 13,
      src: "https://cdn-icons-png.flaticon.com/256/8445/8445922.png"},
  {
    id: 14,
   src: "https://cdn-icons-png.flaticon.com/256/8445/8445849.png"  },
  {
    id: 15,
     src : "https://cdn-icons-png.flaticon.com/256/8445/8445916.png"  },
  {
    id: 16,
    src: "https://cdn-icons-png.flaticon.com/256/8445/8445936.png",
  },
];

const generateSquares = () => {
  return shuffle(squareData).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="w-full h-full"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
      }}
    ></motion.div>
  ));
};

const ShuffleGrid = () => {
  const timeoutRef = useRef(null);
  const [squares, setSquares] = useState(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => clearTimeout(timeoutRef.current);
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-1">
      {squares.map((sq) => sq)}
    </div>
  );
};

export default LandingPage;