if (import.meta.env.DEV) {
  await import("@animatorkit/editor");
}

import {
  createScope,
  createTimeline,
  onScroll,
  splitText,
  stagger,
} from "animejs";

const scope = createScope({
  root: "#about",
  mediaQueries: {
    reduceMotion: "(prefers-reduced-motion)",
  },
});

scope.add((self) => {
  const { reduceMotion } = self!.matches;
  if (reduceMotion) return;

  const titleSplit = splitText("#about h2", {
    words: { wrap: "clip" },
    chars: true,
  });

  const tl = createTimeline({
    id: "About section",
    autoplay: onScroll({
      id: "About scroll",
      target: ".aboutScrollTrack",
      enter: "80% start",
      leave: "end end",
      sync: 0.6,
    }),
  });

  tl.label("Start", 0)
    .add(titleSplit.chars, {
      id: "Title build",
      y: { from: "100%", to: 0 },
      opacity: { from: 0, to: 1 },
      duration: 500,
      ease: "out(3)",
      delay: stagger(25),
    })
    .add(
      ".aboutDescription",
      {
        id: "Description reveal",
        opacity: { from: 0, to: 1 },
        y: { from: 24, to: 0 },
        duration: 600,
        ease: "out(3)",
      },
      "+=100"
    )
    .add(
      ".skillCard",
      {
        id: "Cards enter",
        opacity: { from: 0, to: 1 },
        x: { from: stagger(["-20vw", "20vw"]), to: stagger(["-18vw", "18vw"]) },
        y: { from: 50, to: stagger([-8, 8]) },
        rotate: { from: stagger([-10, 10]), to: stagger([-6, 6]) },
        scale: { from: 0.9, to: 1 },
        duration: 700,
        ease: "out(3)",
        delay: stagger(100),
      },
      "+=100"
    )
    .add(
      ".skillCard",
      {
        id: "Cards stack",
        x: 0,
        y: stagger([0, 36]),
        scale: stagger([1, 0.88]),
        rotate: stagger([0, -3]),
        opacity: stagger([1, 0.7]),
        zIndex: stagger([4, 1]),
        duration: 700,
        ease: "inOut(2.5)",
        delay: stagger(60),
      },
      "+=200"
    )
    .label("Cycle one", "+=250")
    .add(
      ".skillCard:nth-child(1)",
      {
        id: "Card one out",
        x: { to: '30vw', duration: 350, delay: 0 },
        y: -24,
        rotate: 8,
        scale: 0.95,
        opacity: 0.65,
        duration: 350,
        ease: "in(2)",
      },
      "Cycle one"
    )
    .set(".skillCard:nth-child(1)", { id: "Card one behind", zIndex: 1 }, "Cycle one+=350")
    .set(".skillCard:nth-child(2)", { id: "Card two front", zIndex: 4 }, "Cycle one+=350")
    .set(".skillCard:nth-child(3)", { id: "Card three mid", zIndex: 3 }, "Cycle one+=350")
    .set(".skillCard:nth-child(4)", { id: "Card four mid", zIndex: 2 }, "Cycle one+=350")
    .add(
      ".skillCard:nth-child(1)",
      {
        id: "Card one back",
        x: 0,
        y: 36,
        rotate: -3,
        scale: 0.88,
        opacity: 0.7,
        duration: 400,
        ease: "out(3)",
      },
      "Cycle one+=350"
    )
    .add(
      ".skillCard:nth-child(2)",
      {
        id: "Card two advance",
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle one+=200"
    )
    .add(
      ".skillCard:nth-child(3)",
      {
        id: "Card three advance",
        y: 12,
        rotate: -1,
        scale: 0.96,
        opacity: 0.9,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle one+=200"
    )
    .add(
      ".skillCard:nth-child(4)",
      {
        id: "Card four advance",
        y: 24,
        rotate: -2,
        scale: 0.92,
        opacity: 0.8,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle one+=200"
    )
    .label("Cycle two", "+=300")
    .add(
      ".skillCard:nth-child(2)",
      {
        id: "Card two out",
        x: '30vw',
        y: -24,
        rotate: 8,
        scale: 0.95,
        opacity: 0.65,
        duration: 350,
        ease: "in(2)",
      },
      "Cycle two"
    )
    .set(".skillCard:nth-child(2)", { id: "Card two behind", zIndex: 1 }, "Cycle two+=350")
    .set(".skillCard:nth-child(3)", { id: "Card three front", zIndex: 4 }, "Cycle two+=350")
    .set(".skillCard:nth-child(4)", { id: "Card four next", zIndex: 3 }, "Cycle two+=350")
    .set(".skillCard:nth-child(1)", { id: "Card one mid", zIndex: 2 }, "Cycle two+=350")
    .add(
      ".skillCard:nth-child(2)",
      {
        id: "Card two back",
        x: 0,
        y: 36,
        rotate: -3,
        scale: 0.88,
        opacity: 0.7,
        duration: 400,
        ease: "out(3)",
      },
      "Cycle two+=350"
    )
    .add(
      ".skillCard:nth-child(3)",
      {
        id: "Card three promote",
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle two+=200"
    )
    .add(
      ".skillCard:nth-child(4)",
      {
        id: "Card four promote",
        y: 12,
        rotate: -1,
        scale: 0.96,
        opacity: 0.9,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle two+=200"
    )
    .add(
      ".skillCard:nth-child(1)",
      {
        id: "Card one promote",
        y: 24,
        rotate: -2,
        scale: 0.92,
        opacity: 0.8,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle two+=200"
    )
    .label("Cycle three", "+=300")
    .add(
      ".skillCard:nth-child(3)",
      {
        id: "Card three out",
        x: '30vw',
        y: -24,
        rotate: 8,
        scale: 0.95,
        opacity: 0.65,
        duration: 350,
        ease: "in(2)",
      },
      "Cycle three"
    )
    .set(".skillCard:nth-child(3)", { id: "Card three behind", zIndex: 1 }, "Cycle three+=350")
    .set(".skillCard:nth-child(4)", { id: "Card four front", zIndex: 4 }, "Cycle three+=350")
    .set(".skillCard:nth-child(1)", { id: "Card one next", zIndex: 3 }, "Cycle three+=350")
    .set(".skillCard:nth-child(2)", { id: "Card two mid", zIndex: 2 }, "Cycle three+=350")
    .add(
      ".skillCard:nth-child(3)",
      {
        id: "Card three back",
        x: 0,
        y: 36,
        rotate: -3,
        scale: 0.88,
        opacity: 0.7,
        duration: 400,
        ease: "out(3)",
      },
      "Cycle three+=350"
    )
    .add(
      ".skillCard:nth-child(4)",
      {
        id: "Card four top",
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle three+=200"
    )
    .add(
      ".skillCard:nth-child(1)",
      {
        id: "Card one step",
        y: 12,
        rotate: -1,
        scale: 0.96,
        opacity: 0.9,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle three+=200"
    )
    .add(
      ".skillCard:nth-child(2)",
      {
        id: "Card two step",
        y: 24,
        rotate: -2,
        scale: 0.92,
        opacity: 0.8,
        duration: 450,
        ease: "out(3)",
      },
      "Cycle three+=200"
    );

  tl.init();
});
