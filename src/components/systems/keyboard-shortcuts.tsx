"use client";

import { useEffect } from "react";

type Props = {
  onCommandPalette: () => void;
};

export default function KeyboardShortcuts({
  onCommandPalette,
}: Props) {
  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      const isCommandK =
        (event.metaKey ||
          event.ctrlKey) &&
        event.key === "k";

      if (isCommandK) {
        event.preventDefault();

        onCommandPalette();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onCommandPalette]);

  return null;
}