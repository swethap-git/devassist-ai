"use client";

import { useState } from "react";

export default function Home() {
  const [errorText,setErrorText]=useState("");
  const [response,setResponse]=useState("");

  const handleAnalyze=async()=>{
    const response= await fetch("/api/debug",{method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body: JSON.stringify({
        error:errorText,
    }),
    });
    const data=await response.json();
    setResponse(data.response);
    // setResponse(`
    //   Explanation:
    //   This is a sample AI response.
      
    //   Possible Cause:
    //   Undefined value.
      
    //   Suggested Fix:
    //   use optional chaining`);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold">
          DevAssist AI
        </h1>

        <p className="text-zinc-400 mt-2">
          AI-powered debugging assistant
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
            <h2 className="text-xl font-semibold mb-4">
              Paste Error
            </h2>
            <textarea value={errorText} onChange={(e)=>setErrorText(e.target.value)}
            placeholder="Paste your error here..."
            className="w-full h-64 bg-zinc-950 border border-zinc-700 rounded-lg p-4 outline-none resize-none"
            />
            <button onClick={handleAnalyze} className="w-full mt-4 bg-white text-black py-3 rounded-lg font-medium hover:bg-zinc-300 transition">Analyse Error</button>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
            <h2 className="text-xl font-semibold mb-4">
              AI Response
            </h2>
            <div className="whitespace-pre-wrap" text-zinc-300>
              {response||"AI response will appear here"}
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}