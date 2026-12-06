import confetti from 'canvas-confetti';

/**
 * High-performance visual confetti bursts tailored for academic & milestone achievements
 */

// Grand celebration confetti for completing an academic lesson
export const fireLessonCompleteConfetti = () => {
  try {
    // 1. Initial central burst of stars & circles
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c5a059', '#d4af37', '#10b981', '#38bdf8', '#f59e0b', '#ffffff'],
      shapes: ['star', 'circle'],
      scalar: 1.2,
      zIndex: 9999,
    });

    // 2. Left side cannon
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#c5a059', '#10b981', '#fbbf24', '#f43f5e'],
        zIndex: 9999,
      });
    }, 250);

    // 3. Right side cannon
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#c5a059', '#10b981', '#fbbf24', '#38bdf8'],
        zIndex: 9999,
      });
    }, 450);

    // 4. Soft golden rain drift
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 100,
        origin: { y: 0.2 },
        colors: ['#c5a059', '#e6ca65', '#ffd700'],
        shapes: ['star'],
        gravity: 0.6,
        scalar: 0.9,
        drift: 0,
        zIndex: 9999,
      });
    }, 700);
  } catch {
    // Fallback gracefully if canvas context is restricted in certain iframe sandboxes
  }
};

// Fiery warm confetti for reaching a new Streak milestone
export const fireStreakConfetti = () => {
  try {
    const end = Date.now() + 1200;
    const colors = ['#ff4500', '#ff8c00', '#ffa500', '#ffd700', '#c5a059', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: colors,
        zIndex: 9999,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: colors,
        zIndex: 9999,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } catch {
    // Graceful fallback
  }
};

// Quick mini burst for mastering a card
export const fireCardMasteredBurst = () => {
  try {
    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.75 },
      colors: ['#c5a059', '#10b981', '#34d399'],
      shapes: ['circle'],
      scalar: 0.8,
      zIndex: 9999,
    });
  } catch {
    // Graceful fallback
  }
};

export const fireConfettiFireworks = fireLessonCompleteConfetti;
