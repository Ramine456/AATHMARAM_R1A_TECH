// script.js — drop this into your project (replace any broken file)
document.addEventListener('DOMContentLoaded', () => {
  const randomize = document.querySelector('.randomize');
  const storyEl = document.querySelector('.story');
  const nameInput = document.getElementById('customname');

  if (!randomize || !storyEl || !nameInput) {
    console.error('Missing required DOM elements: .randomize, .story, or #customname');
    return;
  }

  const stories = [
    "Percy the penguin opened the very first ice cream shop at the South Pole. He made every flavor you could imagine: sardine swirl, seaweed crunch, even snow-cone surprise. All the penguins lined up every day, but Percy had one problem — the ice cream never melted, so no one finished their cones! One day Percy tried making warm ice cream, and it melted all over the snow. The penguins slipped, slid, and laughed all the way home. Percy decided silly flavors were better than warm ones, and his shop became the silliest place in the South Pole.",
    "Tilly the turtle was tired of being the slowest in the forest. So she borrowed a pair of roller skates from a rabbit. At first, she wobbled and wiggled, but soon she zoomed past the rabbits, squirrels, even the deer! Everyone cheered until Tilly couldn’t stop and rolled straight into the pond. SPLASH! From that day on, Tilly wore skates only on land — but she still won every race, and the rabbit never bragged again.",
    "Oliver was a curious cat who wanted to see the stars. He built a rocket out of cardboard boxes and yarn balls. One night, when the moon was bright, the rocket actually lifted off! Oliver floated among stars shaped like fish, chasing them happily. When he came back, no one believed him… until he sneezed and a tiny moon rock fell out of his fur. From that day on, Oliver was known as 'Captain Meowstronaut.'",
    "Felix loved his bright red hat. One windy day, it blew into the river! Instead of crying, Felix asked his friends for help. The beaver built a bridge, the duck dived in, and the squirrel pointed from the tree. Together, they rescued the hat. Felix realized his hat was special — but his friends were even more special.",
    "Benny was scared of the dark. One night, the power went out in the whole village. The children were frightened too. Benny barked and wagged his tail, leading everyone safely with a lantern tied to his collar. From then on, whenever the lights went out, everyone called him 'Brave Benny.'",
    "Bella the bear loved honey so much that she kept it all to herself. But when winter came, her jar was stuck with ice, and she couldn’t open it. Her friends chipped away and shared their food with her until it melted. Bella promised never to keep things all to herself again.",
    "Ollie stayed up all night studying the stars, but in the morning he always forgot where he put his glasses. One day, a little mouse said, 'Try tying them on a string!' Ollie laughed but agreed — and never lost them again. He learned that even the smallest creatures can have the smartest ideas.",
    "Rosie the rabbit planted a giant carrot garden. She wanted to keep all the carrots for herself, but soon there were too many! She decided to share them with the birds, deer, and hedgehogs. Everyone feasted, and Rosie’s garden grew even bigger the next spring.",
    "Gerald loved being tall, but he couldn’t play hide-and-seek — his head always stuck out above the trees! He felt left out until his friends realized he was perfect for 'seek.' With Gerald’s tall neck, no one could ever hide too long. Gerald laughed the loudest — finally, his difference became his strength.",
    "Pip’s wings were small, and he couldn’t fly like the others. Instead, he hopped everywhere, feeling sad. One day, he found a lost egg on the ground — none of the flying birds noticed it! Pip kept it safe until it hatched, and the baby bird chirped for him first.",
    "Toby moved slowly, and everyone teased him. But when a big storm came, all the animals ran too fast and tripped over roots and rocks. Toby calmly led them, step by step, to a safe cave. Slow and steady saved the day."
  ];

  function randomValueFromArray(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  randomize.addEventListener('click', () => {
    const customName = nameInput.value.trim();

    // Require name: if empty show a warning
    if (!customName) {
      storyEl.textContent = "⚠️ Please enter a name first!";
      storyEl.style.visibility = 'visible';
      storyEl.style.color = 'red';
      // scroll story box to top (if present)
      const box = storyEl.closest('.story-box');
      if (box) box.scrollTop = 0;
      return;
    }

    // pick random story
    let text = randomValueFromArray(stories);

    // restore normal color (in case warning was shown earlier)
    storyEl.style.color = '';

    // show story
    storyEl.textContent = text;
    storyEl.style.visibility = 'visible';

    // reset scroll inside story box
    const box = storyEl.closest('.story-box');
    if (box) box.scrollTop = 0;
  });
});
