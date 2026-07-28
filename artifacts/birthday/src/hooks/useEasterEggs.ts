import { useState, useCallback } from 'react';

export const useEasterEggs = () => {
  const [kittyTaps, setKittyTaps] = useState(0);
  const [showKittySecret, setShowKittySecret] = useState(false);

  const handleKittyTap = useCallback(() => {
    setKittyTaps(prev => {
      const next = prev + 1;
      if (next === 5) {
        setShowKittySecret(true);
        setTimeout(() => setShowKittySecret(false), 4000);
        return 0;
      }
      return next;
    });
  }, []);

  const [strawberryKisses, setStrawberryKisses] = useState<{ id: number, x: number, y: number }[]>([]);

  const handleStrawberryTap = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const newId = Date.now();
    setStrawberryKisses(prev => [...prev, { id: newId, x: clientX, y: clientY }]);
    setTimeout(() => {
      setStrawberryKisses(prev => prev.filter(k => k.id !== newId));
    }, 1500);
  }, []);

  return {
    handleKittyTap,
    showKittySecret,
    handleStrawberryTap,
    strawberryKisses
  };
};
