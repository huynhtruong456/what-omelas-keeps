const chapters = [
  {
    title: "The festival",
    mood: "festival",
    text: () => [
      "The streets are full of people when you get there. A baker gives you a free roll and tells you that everything is free today because of the festival.",
      "He says the horse race is about to start and there is music by the fountain. If you don’t like crowds, you can walk up the hill and look at the harbor."
    ],
    choices: [
      ["race", "Watch the horse race"],
      ["music", "Listen to the music"],
      ["explore", "Walk up the hill"]
    ]
  },
  {
    title: "Meeting Anna",
    mood: "square",
    text: ({ festival }) => [
      festivalMemories[festival].scene,
      "Afterward you go to the main square, where a woman named Anna is giving out water. She gives you a cup and you start talking. She has lived in Omelas her whole life and says she has never wanted to move. When she starts cleaning up, you stay to talk some more."
    ],
    choices: [
      ["trust", "Help Anna put the cups away"],
      ["doubt", "Ask Anna if anything bad ever happens here"]
    ]
  },
  {
    title: "The basement",
    mood: "secret",
    text: ({ city }) => [
      city === "trust"
        ? "The cups go in the basement of a building next to the square. While you are carrying them down the stairs, you hear a child crying behind a door. You ask Anna if someone got locked in."
        : "Anna says there is one thing, and that visitors should probably know about it. She takes you to the basement of a building next to the square. On the way down the stairs you hear a child crying behind a door.",
      "Anna tells you that the child lives there and is not allowed to come out. She says everyone in Omelas knows about it, and most people come to see the child at least once. She asks if you want to look."
    ],
    choices: [
      ["see", "Look at the child"],
      ["listen", "Stay outside and ask her to explain"]
    ]
  },
  {
    title: "The child",
    mood: "room",
    text: () => [
      "Anna opens the door. The room is about the size of a closet and it smells terrible. The child is sitting on the floor and is so thin that you can’t tell how old they are. They say, “I will be good. Please let me out.”",
      "Anna doesn’t answer the child. You are standing in the doorway with your cup of water, staring, and you realize this is what every other visitor does too."
    ],
    choices: [
      ["help", "Offer the child your water"],
      ["why", "Ask who decided this"],
      ["leave", "Go back upstairs"]
    ]
  },
  {
    title: "The deal",
    mood: "bargain",
    text: ({ child }) => [
      childReactions[child],
      "Anna explains that Omelas is only a happy place because this child is miserable. If anyone lets the child out, or is even kind to them, the whole city loses everything it has. She says thousands of people would suffer instead of one, and she asks what you think."
    ],
    choices: [
      ["accept", "Say you accept the deal"],
      ["oppose", "Say the deal is wrong"],
      ["unsure", "Say you don’t know"]
    ]
  },
  {
    title: "Stay or leave",
    mood: "road",
    text: ({ festival, child, price }) => [
      (child === "leave" ? bakerReactions : priceReactions)[price],
      festivalMemories[festival].return,
      "It is getting late and you have to decide what to do. You can stay in Omelas and have a good life here like everyone else, or you can take the road out of the city."
    ],
    choices: [
      ["stay", "Stay in Omelas"],
      ["walk", "Leave Omelas"]
    ]
  }
];

const festivalMemories = {
  race: {
    scene: "You find a seat at the race next to a boy and his dad. The boy tells you to cheer for the gray horse because she is the fastest, and he turns out to be right.",
    return: "On your way through the city you see the boy from the race with his dad. He waves at you. You wonder if he has been told about the child yet."
  },
  music: {
    scene: "You sit by the fountain and listen to the band for about an hour. One of the drummers lets you try her drum between songs, even though you have never played before.",
    return: "On your way through the city you pass the fountain, and the band is still playing. You wonder how the drummer can have so much fun when she knows about the child."
  },
  explore: {
    scene: "You walk up the hill, and an old man shows you the best place to see the harbor. He points out his house and the school where he used to teach.",
    return: "On your way through the city you see the old man from the hill. He was a teacher, so you wonder if he had to explain the child to his students."
  }
};

const childReactions = {
  help: "You hold out your cup to the child, but Anna pulls your arm back and shuts the door. She says the child gets food and water every day, but nobody is allowed to do anything nice for them.",
  why: "You ask Anna who decided this. She says nobody knows, because it started a long time before she was born. Her parents told her about it when she was ten.",
  knock: "You try to knock on the door, but Anna stops you. She says that letting the child know someone cares would count as being kind, and that is against the rules.",
  guard: "Anna says she has a key, and so do a lot of other people. Any of them could let the child out, but nobody ever has."
};

const outsideScene = {
  title: "Outside the door",
  mood: "landing",
  text: () => [
    "You tell Anna you don’t want to look. She says that’s fine, because some people in Omelas never do. They just know the child is there.",
    "You sit down on the stairs. You can still hear the child through the door, so not looking doesn’t help very much."
  ],
  choices: [
    ["knock", "Knock so the child knows you’re there"],
    ["guard", "Ask Anna who has the key"],
    ["leave", "Go back upstairs"]
  ]
};

const squareScene = {
  title: "The baker",
  mood: "bakery",
  text: () => [
    "You leave Anna in the basement and go back to the baker who gave you the roll. You ask him if he knows about the child. He says yes, and that he went to see the child when he was twelve and was upset about it for months.",
    "He explains that Omelas is only a happy place because the child is miserable. If anyone lets the child out, or is even kind to them, the whole city loses everything it has. He has three kids of his own, and he asks what you would do."
  ],
  choices: [
    ["accept", "Say you accept the deal"],
    ["oppose", "Say the deal is wrong"],
    ["unsure", "Say you don’t know"]
  ]
};

const bakerReactions = {
  accept: "You tell the baker you would probably do the same thing. He says most people end up thinking that way.",
  oppose: "You tell the baker it’s wrong to do that to a child for any reason. He says he used to think so too, but then he had a family to worry about.",
  unsure: "You tell the baker you don’t know. He says it took him a long time to get used to it."
};

const priceReactions = {
  accept: "You tell Anna that you understand, and that one person suffering is better than thousands. She says most people end up thinking that way.",
  oppose: "You tell Anna it’s wrong to do that to a child for any reason. She says she was angry too when she first found out, but she got used to it.",
  unsure: "You tell Anna you don’t know what to think. She says that’s normal and it took her a few years."
};

const endings = {
  stay: {
    title: "You stay in Omelas.",
    answer: {
      accept: "You already said you accept the deal, so staying makes sense. You still feel bad about it sometimes.",
      oppose: "You said the deal was wrong, but you stay anyway because life here is so good. You feel like a hypocrite at first.",
      unsure: "You still don’t know what you think about the deal, but by staying you are going along with it."
    },
    text: "You get a job and make friends, and the next summer you help Anna give out water at the festival. The child is still in the basement. You think about them less than you used to."
  },
  walk: {
    title: "You walk away from Omelas.",
    answer: {
      accept: "You said you accept the deal, but you can’t live there after hearing that child.",
      oppose: "You said the deal was wrong, so you don’t want to be part of it anymore.",
      unsure: "You still don’t know what the right answer is, but you know you can’t be happy there."
    },
    text: "You walk past the last houses and keep going toward the mountains. You don’t know where you will end up. Leaving means you aren’t living off the child anymore, but it doesn’t help the child, who is still locked in the basement."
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
  playScene(opening.querySelector(".hero-art"), opening.querySelectorAll("h1, .byline, .lede, button"), "harbor");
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
    addParagraph(ending.answer[decisions.price]);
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
