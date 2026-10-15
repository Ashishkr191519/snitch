import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * ScrollToTop ensures that whenever the route pathname changes,
 * the viewport instantly resets to the top (0, 0) instead of
 * keeping the previous page's scroll offset.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // If the URL has an anchor hash (e.g. #catalog), allow browser to target it
    if (!window.location.hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
      if (document.body) {
        document.body.scrollTop = 0;
      }
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
