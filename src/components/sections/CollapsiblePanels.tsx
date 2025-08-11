"use client";

import { useState } from "react";

interface FAQItem {
  title: string;
  content: string;
}

const items: FAQItem[] = [
  {
    title: "Q: Does This Come In Right-Handed And Left-Handed Configurations?",
    content: "A: No, the VNSH holster is a true ambidextrous holster."
  },
  {
    title: "Q: Will This Work With My Laser Sights Or A Mounted Light?",
    content:
      "A: Depending on the light or sight you are using it may fit. Smaller lights and lasers do fit with most compact and some full-size guns. You can safely purchase the holster and if it doesn’t work for your setup we’ll give you a prepaid return label for a full refund."
  },
  {
    title: "Q: Will This Work For My Revolver?",
    content:
      "A: The holster will fit most compact revolvers but we don't have an exhaustive list of which revolvers do and don't fit."
  },
  {
    title: "Q: Do I Need A Belt? How Does It Connect Around The Waist?",
    content:
      "A: NO! The holster has a built in Waist Band. It secures around your waist with built-in, high quality molded velcro. You do not need a belt... or anything else for that matter. You could even wear it naked if you wanted too. ;)"
  },
  {
    title: "Q: My Semi-Automatic Isn't Listed Above. Will It Fit?",
    content:
      "A: Yes, all semi-automatic firearms fit. In fact, that is what our design is specifically set for. This is the only holster on the market that will fit any semi-automatic firearm. The exception is the C.O.R.E. series from Smith and Wesson."
  },
  {
    title: "Q: Will My Magazines Fit In The Pouches?",
    content:
      "A: Yes, all magazines for all semi-automatics will fit in any or all of the two magazine pouches."
  },
  {
    title: "Q: Does This Holster Work With Slide-Mounted Optics (Red Dots, Etc)?",
    content:
      "A: In most cases no, though some smaller, sub-compact weapons may work with a slide-mounted optic. If you want to try the holster out with your optic and it doesn’t work, please remember we offer an any-reason return policy for the first 60-days you own the holster."
  }
];

export default function CollapsiblePanels() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const togglePanel = (index: number) => {
    setOpenIndexes(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="w-full space-y-2">
      {items.map((item, index) =>
        item.title.trim() === "" && item.content.trim() === "" ? null : (
          <div
            key={index}
            className="w-full border border-[rgba(0,0,0,0.125)] rounded mb-4"
          >
            <button
              onClick={() => togglePanel(index)}
              className="flex items-center justify-between w-full bg-[rgba(0,0,0,.03)] px-4 py-3 text-cyan-800 rounded-t-md shadow-md font-bold"
            >
              <span className="eyebrow-font !text-[#007bff] lg:text-[22px] text-[16px] font-weight-bolder text-left">
                {item.title}
              </span>

              {openIndexes.includes(index) ? (
                // Chevron Up
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 !text-[#007bff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={4}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              ) : (
                // Chevron Down
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 !text-[#007bff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={4}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 px-4 lg:text-[22px] text-[16px] ${
                openIndexes.includes(index) ? "max-h-96 py-4" : "max-h-0 py-0"
              }`}
            >
              <p>{item.content}</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
