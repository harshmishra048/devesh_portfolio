import { useEffect, useState } from "react";
import "./TypingText.css";

const TypingText = ({ texts }) => {
  const [state, setState] = useState({
    textIndex: 0,
    charIndex: 0,
    isDeleting: false,
    displayText: "",
  });

  useEffect(() => {
    const { textIndex, charIndex, isDeleting } = state;
    const currentText = texts[textIndex];

    const timeout = setTimeout(
      () => {
        setState((prev) => {
          if (!isDeleting) {
            // Typing
            return {
              ...prev,
              displayText: currentText.slice(0, charIndex + 1),
              charIndex: charIndex + 1,
              isDeleting: charIndex + 1 === currentText.length,
            };
          } else {
            // Deleting
            return {
              ...prev,
              displayText: currentText.slice(0, charIndex - 1),
              charIndex: charIndex - 1,
              isDeleting: charIndex - 1 !== 0,
              textIndex:
                charIndex - 1 === 0
                  ? (textIndex + 1) % texts.length
                  : textIndex,
            };
          }
        });
      },
      isDeleting ? 150 : 220,
    );

    return () => clearTimeout(timeout);
  }, [state, texts]);

  return (
    <span className="typing-text">
      {state.displayText}
      <span className="cursor">|</span>
    </span>
  );
};

export default TypingText;
