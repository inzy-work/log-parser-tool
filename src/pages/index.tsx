import Image from "next/image";
import React, { useState } from 'react';
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    const res = await fetch('/api/stats');
    const data = await res.json();
    setStats(data);
  };

  return (
      <div style={{ padding: '2rem' }}>
        <h1>----- Web Log Stats Data -----</h1>
        <button style={{
          backgroundColor: "lightgray", padding: "10px"
        }} onClick={fetchStats}>Get Stats</button>
        {stats && (
            <pre>{JSON.stringify(stats, null, 2)}</pre>
        )}
      </div>
  );
}