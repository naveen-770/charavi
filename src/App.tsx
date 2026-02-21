"use client";
import { useState } from "react";
import heartSrc from "./assets/heart.svg";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const handleNoClick = () => setNoCount((c) => c + 1);

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Please?",
      "Pretty please ",
      "With a cupcake? ",
      "Okay fine... maybe",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card">
        <img className="cute-heart" src={heartSrc} alt="heart" />
        <h1 className="title">Will you be my Valentine?</h1>
        <p className="subtitle">be mine? </p>

        <div className="actions">
          <button
            className="btn-yes"
            onClick={() => setYesPressed(true)}
            aria-label="Yes, I'll be your valentine"
          >
            {yesPressed ? "Yay! " : "Yes!"}
          </button>

          <button className="btn-no" onClick={handleNoClick} aria-label="No">
            {noCount === 0 ? "No" : getNoButtonText()}
          </button>
        </div>

        {yesPressed && (
          <div className="mt-4 text-center text-pink-600 font-bold">
            WOOOOO!!! I love you arviiii!!{" "}
          </div>
        )}
      </div>

      <div className="floating-hearts" aria-hidden>
        <svg
          style={{ left: 12, top: 40, width: 28 }}
          viewBox="0 0 512 512"
          fill="#ffb3d0"
        >
          <path d="M462.3 62.7c-54.5-46.4-136-38.3-186.4 13.8L256 96l-19.8-19.5C186.2 24.4 104.8 16.3 50.3 62.7-18.6 123.4 3.4 220 50.4 268.6L239 457.5a31.99 31.99 0 0045.3 0l188.6-188.9c47-48.6 69-145.2-.6-205.9z" />
        </svg>
        <svg
          style={{ right: 18, bottom: 40, width: 20 }}
          viewBox="0 0 512 512"
          fill="#ff87a9"
        >
          <path d="M462.3 62.7c-54.5-46.4-136-38.3-186.4 13.8L256 96l-19.8-19.5C186.2 24.4 104.8 16.3 50.3 62.7-18.6 123.4 3.4 220 50.4 268.6L239 457.5a31.99 31.99 0 0045.3 0l188.6-188.9c47-48.6 69-145.2-.6-205.9z" />
        </svg>
      </div>
    </div>
  );
}
