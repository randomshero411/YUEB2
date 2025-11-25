import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function usePulls(initialPulls = 10, notifyCallback) {
  const [pulls, setPulls] = useLocalStorage('ueb_pulls', initialPulls);
  const [lastRefill, setLastRefill] = useLocalStorage('ueb_lastRefill', Date.now());

  // Check regeneration logic
  useEffect(() => {
    const checkRegen = () => {
      const now = Date.now();
      const msPerHour = 3600000;
      const timeDiff = now - lastRefill;

      if (timeDiff >= msPerHour) {
        const hoursPassed = Math.floor(timeDiff / msPerHour);
        
        setPulls(prev => prev + hoursPassed);
        setLastRefill(prev => prev + (hoursPassed * msPerHour));
        
        if (notifyCallback) {
            notifyCallback(hoursPassed);
        }
      }
    };

    // Check immediately on mount (app open/resume)
    checkRegen();

    // Check every minute while app is open
    const interval = setInterval(checkRegen, 60000);
    return () => clearInterval(interval);
  }, [lastRefill, setPulls, setLastRefill, notifyCallback]);

  const consumePull = () => {
    if (pulls > 0) {
      setPulls(p => p - 1);
      return true;
    }
    return false;
  };

  const addPulls = (amount) => {
    setPulls(p => p + amount);
  };

  return { pulls, consumePull, addPulls };
}