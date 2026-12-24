import { useEffect, useState } from 'react';

/**
 * Custom hook to animate counting from 0 to a target number.
 * @param {number} target - The final number to reach.
 * @param {number} duration - Animation duration in milliseconds.
 * @param {boolean} start - Set to true to start the animation.
 */
export function useCountUp(target, duration = 1500, start = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    const endValue = parseInt(target, 10);
    if (isNaN(endValue)) {
      setCount(target);
      return;
    }

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressPercentage = Math.min(progress / duration, 1);

      // Ease out quad formula: f(t) = t * (2 - t)
      const easeProgress = progressPercentage * (2 - progressPercentage);

      setCount(Math.floor(easeProgress * endValue));

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration, start]);

  return count;
}
