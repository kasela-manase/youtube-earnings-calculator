import React, { useState, useMemo } from "react";
import Select from "react-select";
import countryList from "react-select-country-list";

// 🔹 Niche Base RPM (global base rates for 2025)
const niches = [
  { name: "Finance & Investing", low: 15, high: 30 },
  { name: "Business & Marketing", low: 10, high: 25 },
  { name: "Real Estate", low: 12, high: 28 },
  { name: "Luxury & Travel", low: 8, high: 20 },
  { name: "Technology", low: 6, high: 18 },
  { name: "Health & Fitness", low: 5, high: 15 },
  { name: "Education", low: 4, high: 12 },
  { name: "Science & Research", low: 5, high: 13 },
  { name: "Automotive", low: 6, high: 15 },
  { name: "Crypto & Web3", low: 8, high: 22 },
  { name: "Legal & Insurance", low: 15, high: 35 },
  { name: "Software & SaaS", low: 10, high: 24 },
  { name: "Gaming", low: 1, high: 6 },
  { name: "Lifestyle", low: 2, high: 6 },
  { name: "Food & Cooking", low: 2, high: 6 },
  { name: "Music", low: 1, high: 5 },
  { name: "Fashion & Beauty", low: 3, high: 8 },
  { name: "Parenting & Family", low: 3, high: 7 },
  { name: "Vlogs & Entertainment", low: 1, high: 4 },
  { name: "Sports", low: 2, high: 6 },
  { name: "Motivational & Self-Help", low: 3, high: 9 },
  { name: "Pets & Animals", low: 2, high: 6 },
  { name: "DIY & Crafts", low: 2, high: 6 },
  { name: "Productivity & Tools", low: 5, high: 12 },
];

// 🔹 Country RPM Multipliers
const countryRPM = {
  "United States": 1.5,
  "United Kingdom": 1.3,
  Canada: 1.3,
  Australia: 1.3,
  Germany: 1.2,
  France: 1.1,
  Japan: 1.1,
  Kenya: 0.4,
  Tanzania: 0.35,
  India: 0.5,
  Nigeria: 0.35,
  "South Africa": 0.6,
  Brazil: 0.7,
  China: 0.8,
};

const Input = () => {
  const [views, setViews] = useState("");
  const [selectedNiche, setSelectedNiche] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [earnings, setEarnings] = useState({ low: 0, high: 0 });

  const countryOptions = useMemo(() => countryList().getData(), []);
  const nicheOptions = useMemo(
    () =>
      niches.map((n) => ({
        value: n.name,
        label: n.name,
      })),
    []
  );

  const calculateRPM = () => {
    if (!selectedNiche || !views || !selectedCountry) {
      alert("Please fill all fields correctly!");
      return;
    }

    const niche = niches.find((n) => n.name === selectedNiche.value);
    const multiplier = countryRPM[selectedCountry.label] || 1;
    const adjustedLow = niche.low * multiplier;
    const adjustedHigh = niche.high * multiplier;

    const lowEarnings = ((views / 1000) * adjustedLow).toFixed(2);
    const highEarnings = ((views / 1000) * adjustedHigh).toFixed(2);

    setEarnings({ low: lowEarnings, high: highEarnings });
    setShowResult(true);
  };

  const resetCalculator = () => {
    setViews("");
    setSelectedNiche(null);
    setSelectedCountry(null);
    setShowResult(false);
    setEarnings({ low: 0, high: 0 });
  };

  return (
    <div className="w-[95%] sm:w-[90%] md:w-[80%] lg:w-[70%] max-w-xl mx-auto mt-8">
      {!showResult ? (
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-center text-white mb-4 sm:mb-6">
            Estimate Your YouTube Earnings
          </h2>

          {/* Views Input */}
          <div className="mb-4">
            <label className="block text-white text-sm mb-2">Total Views</label>
            <input
              type="number"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              placeholder="Enter total views"
              className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-gray-300 
                focus:outline-none focus:ring-2 focus:ring-red-400 text-base sm:text-lg"
            />
          </div>

          {/* Niche Dropdown */}
          <div className="mb-4">
            <label className="block text-white text-sm mb-2">
              Select Niche
            </label>
            <Select
              options={nicheOptions}
              value={selectedNiche}
              onChange={setSelectedNiche}
              placeholder="Search for niche"
              className="text-black"
              styles={{
                menu: (provided) => ({
                  ...provided,
                  maxHeight: 200,
                  overflowY: "auto",
                }),
              }}
            />
          </div>

          {/* Country Dropdown */}
          <div className="mb-6">
            <label className="block text-white text-sm mb-2">
              Select Audience Country
            </label>
            <Select
              options={countryOptions}
              value={selectedCountry}
              onChange={setSelectedCountry}
              placeholder="Search for country"
              className="text-black"
              styles={{
                menu: (provided) => ({
                  ...provided,
                  maxHeight: 200,
                  overflowY: "auto",
                }),
              }}
            />
          </div>

          {/* Calculate Button */}
          <button
            className="w-full bg-red-500 hover:bg-red-600 transition-all text-white font-semibold py-3 rounded-lg shadow-md text-base sm:text-lg"
            onClick={calculateRPM}
          >
            Calculate RPM
          </button>
        </div>
      ) : (
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-4 sm:p-6 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">
            Estimated Earnings
          </h2>
          <p className="text-sm sm:text-lg text-gray-200 mb-6">
            For <span className="font-bold">{views}</span> views in{" "}
            <span className="font-bold">{selectedNiche?.value}</span> niche from{" "}
            <span className="font-bold">{selectedCountry?.label}</span>, you
            could earn:
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-green-400">
            ${earnings.low} - ${earnings.high}
          </p>
          <button
            className="mt-6 w-full bg-red-500 hover:bg-red-600 transition-all text-white font-semibold py-3 rounded-lg shadow-md text-base sm:text-lg"
            onClick={resetCalculator}
          >
            Calculate Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Input;
