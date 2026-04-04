"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const messages = [
  "Reading between the lines...",
  "Finding the juicy parts...",
  "Channeling our inner podcast nerd...",
  "Extracting knowledge bombs...",
  "Condensing hours into minutes...",
  "Making your brain happy...",
  "Almost there, hang tight...",
  "Crafting something beautiful...",
];

export default function FunMessage() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setVisible(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <p
      className={cn(
        "text-center text-sm italic text-muted-foreground transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0"
      )}
    >
      {messages[index]}
    </p>
  );
}
