import { fadeUp, scrollViewport, staggerContainer } from "@/lib/motion";

export function useScrollReveal() {
  return {
    fadeUp,
    staggerContainer,
    viewport: scrollViewport,
  };
}
