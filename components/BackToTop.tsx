"use client";
import { Button } from "@base-ui/react/button";
import { ChevronUpIcon } from "lucide-react";
import React, { useEffect, useState } from "react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Condition: Show button only if scrolled down more than 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    // Clean up listener on unmount
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Condition to hide the button completely at the top
  if (!isVisible) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={scrollToTop}
        className="flex items-center justify-center rounded-full bg-primary p-3 text-primary-foreground shadow-lg transition hover:bg-primary/90"
      >
        <ChevronUpIcon className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default BackToTop;
