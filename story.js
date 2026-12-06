const chapters = [
  {
    title: "You have the whole afternoon.",
    mood: "festival",
    text: () => [
      "Someone at the gate ties a yellow ribbon around your wrist. A baker presses a warm roll into your hand and waves away your money. For the first time in weeks, there’s nowhere you’re supposed to be.",
      "Horses are gathering on the field. Musicians are setting up by the fountain. The streets above the harbor are open for wandering."
    ],
    choices: [
      ["race", "Watch the horse race"],
      ["music", "Listen to the musicians"],
      ["explore", "Explore the city"]
    ]
  },
  {
    title: "People make room for you here.",
    mood: "square",
    text: ({ festival }) => [
      festivalMemories[festival].scene,
      "Later, you help a woman named Mara carry a tray of cups up to the square. She tells you to keep one. You offer to find her tomorrow and return it. She says she hopes you do."
    ],
    choices: [
      ["trust", "Take the city’s kindness at face value"],
      ["doubt", "Ask Mara if life here is always like this"]
    ]
  },
  {
    title: "Someone calls from downstairs.",
    mood: "secret",
    text: ({ city }) => [
      city === "trust"
        ? "Mara offers to show you where the cups go. Halfway down the stairs, you hear a child call out. You ask if someone got locked in by mistake."
        : "Mara’s smile fades. She takes you through a service door beneath the square. Halfway down the stairs, you hear a child call out.",
      "“We keep a child in that room,” Mara says. You wait for her to tell you who’s coming to let them out. She puts her hand on the latch and waits for you to answer."
    ],
    choices: [
      ["see", "Ask to see the child"],
      ["listen", "Stay outside and ask Mara to explain"]
    ]
  },
  {
    title: "The child watches your cup.",
    mood: "room",
    text: () => [
      "Mara opens the door. The child turns toward the light. Their eyes settle on the cup you’re still holding. You move to set it down and Mara puts her hand out.",
      "Upstairs, the crowd starts a song you heard someone humming earlier. You recognize it by the second line."
    ],
    choices: [
      ["help", "Offer the child your water"],
      ["why", "Ask who decided the child had to stay"],
      ["leave", "Go back up the steps"]
    ]
  },
  {
    title: "Mara tells you what the city believes.",
    mood: "bargain",
    text: ({ child }) => [
      childReactions[child],
      "Mara says that if anyone frees the child or eases their suffering, the city’s good fortune will end. She names the harvest, the peace, and the lives people have built here. Then she asks whether you’d risk those lives."
    ],
    choices: [
      ["accept", "Tell Mara you accept the bargain"],
      ["oppose", "Tell Mara the bargain is wrong"],
      ["unsure", "Tell Mara you need time to think"]
    ]
  },
  {
    title: "The road is open.",
    mood: "road",
    text: ({ festival, child, price }) => [
      (child === "leave" ? bakerReactions : priceReactions)[price],
      festivalMemories[festival].return,
      "Behind you, someone calls your name. You can go back and answer, or follow the road out past the last house."
    ],
    choices: [
      ["stay", "Stay in Omelas"],
      ["walk", "Leave Omelas"]
    ]
  }
];

const festivalMemories = {
  race: {
    scene: "At the race, a boy stands on a bench to see the gray mare. When she wins, he turns to you like you had something to do with it.",
    return: "At the track, the boy who cheered for the gray mare is keeping your place on the bench."
  },
  music: {
    scene: "At the fountain, a drummer stops to show you the beat. You spend half a song getting it wrong. When you finally catch it, she grins and keeps playing.",
    return: "From the fountain, you hear the drummer counting in the song you learned."
  },
  explore: {
    scene: "Above the harbor, a painter asks you to hold the end of a blue banner. By the time it’s hung, you can see it from halfway down the hill.",
    return: "The blue banner you helped hang is still moving above the harbor."
  }
};

const childReactions = {
  help: "You tell Mara the child can have your water. She asks you to bring the cup upstairs. You can still feel the water move when you stop.",
  why: "You ask who decided this. Mara says her mother brought her down these same stairs. She can’t tell you who brought her mother.",
  knock: "You tap twice. After a moment, there’s a single tap from inside. You raise your hand again, but Mara puts her palm flat against the door.",
  guard: "Mara shows you the key on her ring. The caretaker trusts her to lock up when she brings visitors. Your hand moves toward it before you know what you’d say if she asked why."
};

const outsideScene = {
  title: "The latch stays shut.",
  mood: "landing",
  text: () => [
    "Mara takes her hand off the latch and sits beside you on the landing. She tells you how long the child has been here. You try to count the summers and realize she’s still talking.",
    "Through the door, you hear a scrape and then silence. There’s room to sit beside the door if you want to get closer."
  ],
  choices: [
    ["knock", "Knock so the child knows someone is there"],
    ["guard", "Ask Mara who keeps the key"],
    ["leave", "Go back up to the square"]
  ]
};

const squareScene = {
  title: "You find the baker again.",
  mood: "bakery",
  text: () => [
    "Mara stays downstairs. In the square, you find the baker who gave you the roll. You ask if he knows about the room. He wraps a loaf without looking up. “Everyone who gives you bread here knows.”",
    "He tells you what the city believes will happen if anyone frees the child or eases their suffering. He folds the paper over the loaf and asks if you’d risk the harvest. His hands shake when he ties the string."
  ],
  choices: [
    ["accept", "Tell the baker you accept the bargain"],
    ["oppose", "Tell the baker the bargain is wrong"],
    ["unsure", "Leave without giving the baker an answer"]
  ]
};

const bakerReactions = {
  accept: "The baker puts the loaf in your hands. You were hungry when you arrived. You try to remember when that changed.",
  oppose: "The baker looks down at the loaf. By the time he looks up, there’s a customer standing where you were.",
  unsure: "You let the baker finish his knot. He sets the loaf on the counter between you. Neither of you reaches for it."
};

const priceReactions = {
  accept: "You tell Mara you understand why she’d protect the city. She thanks you. You had expected the conversation to feel finished after that.",
  oppose: "You tell Mara the festival can’t justify the locked room. She looks as if she wants to answer. When you turn to go, she lets you.",
  unsure: "You ask Mara for a little time. She says you can take as long as you like. The child will still be there when you’re ready."
};

const endings = {
  stay: {
    title: "You stay in Omelas.",
    text: "Mara finds you at the edge of the square and asks if you’ll help with the cups again tomorrow. You say yes. Before you put yours down, you drink the water."
  },
  walk: {
    title: "You walk away from Omelas.",
    text: "Beyond the last house, you finish the water and carry the empty cup with you. The child is still in the room. You keep walking as the light goes out of the road."
  }
};

const choiceKeys = ["festival", "city", "access", "child", "price", "ending"];
const opening = document.querySelector("#opening");
const story = document.querySelector("#story");
const title = document.querySelector("#chapter-title");
const text = document.querySelector("#chapter-text");
const options = document.querySelector("#choices");
const start = document.querySelector("#start");
const restart = document.querySelector("#restart");
const storyArt = story.querySelector(".story-art");
const transitionLayer = document.querySelector("#scene-transition");
const motion = window.gsap?.matchMedia();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let chapterIndex = 0;
let decisions = {};
let sceneTransition;

function changeScene(showScene, direction = "forward") {
  if (sceneTransition) return;
  if (!window.gsap || reducedMotion.matches) {
    showScene();
    return;
  }

  const [entryEdge, exitEdge] = direction === "forward" ? ["left", "right"] : ["right", "left"];
  sceneTransition = window.gsap.timeline({
    defaults: { ease: "power3.inOut" },
    onComplete: () => { sceneTransition = undefined; }
  });
  sceneTransition
    .set(transitionLayer, { autoAlpha: 1, scaleX: 0, transformOrigin: entryEdge })
    .to(transitionLayer, { scaleX: 1, duration: .26 })
    .call(showScene)
    .set(transitionLayer, { transformOrigin: exitEdge })
    .to(transitionLayer, { scaleX: 0, duration: .44, ease: "expo.out" })
    .set(transitionLayer, { autoAlpha: 0 });
}

reducedMotion.addEventListener("change", ({ matches }) => {
  if (matches) sceneTransition?.progress(1);
});

function playScene(art, copy, mood) {
  motion?.revert();
  const canvas = document.createElement("canvas");
  art.replaceChildren(canvas);
  const draw = createScenery(canvas, mood);
  draw(0);
  if (mood === "road") {
    const city = document.createElement("canvas");
    city.className = "city-preview";
    createScenery(city, "harbor")(0);
    art.append(city);
  }
  if (mood === "room") {
    const illuminate = event => {
      const bounds = canvas.getBoundingClientRect();
      art.style.setProperty("--beam-x", (event.clientX - bounds.left) + "px");
      art.style.setProperty("--beam-y", (event.clientY - bounds.top) + "px");
    };
    canvas.addEventListener("pointermove", illuminate);
    canvas.addEventListener("pointerdown", illuminate);
  }
  motion?.add("(prefers-reduced-motion: no-preference)", () => {
    const clock = { time: 0 };
    const timeline = window.gsap.timeline();
    if (mood === "secret") {
      timeline.from(title, { filter: "blur(7px)", duration: .75 }, 0);
    }
    timeline.from(copy, { opacity: .25, y: 12, duration: .5, stagger: .06 }, 0);
    timeline.to(clock, {
      time: 4.8, duration: 4.8, ease: "none",
      onUpdate: () => draw(clock.time)
    }, 0);
  });
}

function animateOpening() {
  playScene(opening.querySelector(".hero-art"), opening.querySelectorAll("h1, .lede, button"), "harbor");
}

function addParagraph(copy) {
  const paragraph = document.createElement("p");
  paragraph.textContent = copy;
  text.append(paragraph);
}

function render() {
  let chapter = chapters[chapterIndex];
  if (choiceKeys[chapterIndex] === "child" && decisions.access === "listen") {
    chapter = outsideScene;
  }
  if (choiceKeys[chapterIndex] === "price" && decisions.child === "leave") {
    chapter = squareScene;
  }
  storyArt.removeAttribute("style");
  delete story.dataset.preview;
  const ending = endings[decisions.ending];
  text.replaceChildren();
  options.replaceChildren();
  options.hidden = Boolean(ending);

  if (ending) {
    story.dataset.mood = decisions.ending === "stay" ? "stay" : "walk";
    title.textContent = ending.title;
    addParagraph(ending.text);
  } else {
    story.dataset.mood = chapter.mood;
    title.textContent = chapter.title;
    chapter.text(decisions).forEach(addParagraph);

    for (const [value, copy] of chapter.choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = copy;
      if (chapter.mood === "road") {
        const preview = () => { story.dataset.preview = value; };
        const clear = () => { delete story.dataset.preview; };
        button.addEventListener("pointerenter", preview);
        button.addEventListener("focus", preview);
        button.addEventListener("blur", clear);
        button.addEventListener("pointerleave", clear);
      }
      button.addEventListener("click", () => {
        changeScene(() => {
          decisions[choiceKeys[chapterIndex]] = value;
          if (chapterIndex < chapters.length - 1) chapterIndex += 1;
          render();
        });
      });
      options.append(button);
    }
  }

  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  playScene(storyArt, [title, ...text.children, ...options.children], story.dataset.mood);
}

start.hidden = false;
animateOpening();
start.addEventListener("click", () => {
  changeScene(() => {
    opening.hidden = true;
    story.hidden = false;
    render();
  });
});

restart.addEventListener("click", () => {
  changeScene(() => {
    chapterIndex = 0;
    decisions = {};
    story.hidden = true;
    opening.hidden = false;
    start.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    animateOpening();
  }, "back");
});
