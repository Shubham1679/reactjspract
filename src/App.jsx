import React, { useState } from "react";
import Header from "./Components/Header";
import Header2 from "./Components/Header2";
import HeaderSearch from "./Components/HeaderSearch";
import HeaderSimple from "./Components/HeaderSimple";

function App() {
  const [activeHeader, setActiveHeader] = useState("simple");

  return (
    <div>
      {/* Control Buttons */}
      <div className="fixed top-20 right-4 bg-white shadow-md rounded-lg p-3 space-x-2 z-50">
        <button
          onClick={() => setActiveHeader("simple")}
          className={`px-3 py-1 rounded ${
            activeHeader === "simple" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Simple
        </button>
        <button
          onClick={() => setActiveHeader("balanced")}
          className={`px-3 py-1 rounded ${
            activeHeader === "balanced"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          Balanced
        </button>
        <button
          onClick={() => setActiveHeader("search")}
          className={`px-3 py-1 rounded ${
            activeHeader === "search" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Search
        </button>
      </div>

      {/* Show Active Header */}
      {activeHeader === "simple" && <Header2 />}
      {activeHeader === "balanced" && <HeaderSimple />}
      {activeHeader === "search" && <HeaderSearch />}

      {/* Page Content */}
      <main className="pt-20 max-w-5xl mx-auto px-6">
        <h1 className="text-2xl font-bold mb-4">Responsive Header Demo</h1>
        <p className="mb-2">
          Resize the window to see how each header adapts (mobile → desktop).
        </p>
        <p>
          Use the buttons on the top right to switch between <b>Simple</b>,{" "}
          <b>Balanced</b>, and <b>Search</b> header styles.
        </p>
        <div className="h-[1500px] mt-10">
          <p className="text-gray-600">
            Scroll down to see how fixed headers behave.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
