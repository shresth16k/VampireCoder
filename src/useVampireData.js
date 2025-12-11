import { useMemo } from 'react';

const useVampireData = () => {
  const vampireData = useMemo(() => {
    const data = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Simulate spring sunlight variation (10-14 hours)
      // Using sine wave to create natural variation
      const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
      const sunlightBase = 12 + 2 * Math.sin((dayOfYear / 365) * 2 * Math.PI);
      const sunlightNoise = (Math.random() - 0.5) * 2; // Add some randomness
      const sunlight = Math.max(10, Math.min(14, sunlightBase + sunlightNoise));
      
      // Inverse relationship: high sunlight = low code, low sunlight = high code
      // Normalize sunlight to 0-1 range, then invert
      const sunlightNormalized = (sunlight - 10) / 4; // 0 to 1
      const codeIntensity = 1 - sunlightNormalized; // Invert
      
      // Map to code range: 0-50 lines (high sun) to 300-500 lines (low sun)
      const linesOfCode = Math.floor(50 + codeIntensity * 450 + (Math.random() - 0.5) * 50);
      
      data.push({
        date: date.toISOString().split('T')[0], // YYYY-MM-DD format
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        sunlight: Math.round(sunlight * 10) / 10, // Round to 1 decimal
        linesOfCode: Math.max(0, Math.min(500, linesOfCode)), // Clamp to range
        productivity: Math.round((linesOfCode / 500) * 100), // Percentage
        mood: linesOfCode > 300 ? 'energized' : linesOfCode > 150 ? 'focused' : 'sluggish'
      });
    }
    
    return data;
  }, []);

  return vampireData;
};

export default useVampireData;