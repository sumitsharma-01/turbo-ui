import { useEffect, useState } from "react";

function useScrollDirection(threshold: number = 10) {
    const [scrollDirection, setScrollDirection] = useState(true);
  
    useEffect(() => {
      let lastScrollY = window.scrollY;
      let ticking = false;
  
      const updateScrollDirection = () => {
        const scrollY = window.scrollY;
  
        if (Math.abs(scrollY - lastScrollY) < threshold) {
          ticking = false;
          return;
        }
  
        setScrollDirection(scrollY < lastScrollY);
        lastScrollY = scrollY > 0 ? scrollY : 0;
        ticking = false;
      };
  
      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollDirection);
          ticking = true;
        }
      };
  
      window.addEventListener("scroll", onScroll);
  
      return () => window.removeEventListener("scroll", onScroll);
    }, [threshold]);
  
    return scrollDirection;
  }

  export default useScrollDirection;