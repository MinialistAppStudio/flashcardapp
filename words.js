// First-word decks. Format: [word, part of speech, meaning, example, picture]
const DECK_CHARACTERS = {
  "Animal Friends": "🦊",
  "Colors & Shapes": "🐸",
  "Yummy Food": "🐻",
  "My Little World": "🐼"
};

const BUILTIN_DECKS = {
  "Animal Friends": [
    ["cat", "noun", "A fluffy pet that says meow.", "The cat is soft.", "🐱"],
    ["dog", "noun", "A friendly pet that says woof.", "The dog can run.", "🐶"],
    ["bird", "noun", "An animal with wings and feathers.", "The bird can fly.", "🐦"],
    ["fish", "noun", "An animal that swims in water.", "The fish is in the pond.", "🐠"],
    ["frog", "noun", "A little green animal that can hop.", "The frog jumps.", "🐸"],
    ["duck", "noun", "A bird that likes to swim.", "The duck says quack.", "🦆"],
    ["bear", "noun", "A big, furry animal.", "The bear likes honey.", "🐻"],
    ["rabbit", "noun", "A soft animal with long ears.", "The rabbit hops.", "🐰"],
    ["cow", "noun", "A farm animal that says moo.", "The cow eats grass.", "🐮"],
    ["sheep", "noun", "A farm animal with a woolly coat.", "The sheep is fluffy.", "🐑"],
    ["horse", "noun", "A big animal that can run and carry people.", "The horse runs fast.", "🐴"],
    ["lion", "noun", "A big cat with a fluffy mane.", "The lion has a loud roar.", "🦁"]
  ],
  "Colors & Shapes": [
    ["red", "color", "The color of a strawberry.", "I see a red apple.", "🍓"],
    ["blue", "color", "The color of the sky on a sunny day.", "The sky is blue.", "🫐"],
    ["yellow", "color", "The color of the sun.", "The duck is yellow.", "🌞"],
    ["green", "color", "The color of fresh grass.", "The frog is green.", "🍏"],
    ["orange", "color", "The color of a carrot.", "I have an orange ball.", "🥕"],
    ["purple", "color", "A color like a plum.", "The flower is purple.", "🍇"],
    ["pink", "color", "A light red color.", "The pig is pink.", "🩷"],
    ["black", "color", "The darkest color.", "The cat is black.", "🐈‍⬛"],
    ["circle", "shape", "A round shape with no corners.", "The ball is a circle.", "⚽"],
    ["square", "shape", "A shape with four equal sides.", "The window is a square.", "🟦"],
    ["star", "shape", "A shape that shines in the night sky.", "I drew a yellow star.", "⭐"],
    ["heart", "shape", "A shape we use to show love.", "I drew you a heart.", "❤️"]
  ],
  "Yummy Food": [
    ["apple", "food", "A crunchy fruit that can be red or green.", "I eat an apple.", "🍎"],
    ["banana", "food", "A long, soft, yellow fruit.", "The banana is sweet.", "🍌"],
    ["bread", "food", "A food made from flour. It makes yummy toast.", "I have bread for lunch.", "🍞"],
    ["cheese", "food", "A tasty food made from milk.", "The mouse likes cheese.", "🧀"],
    ["egg", "food", "A food with a shell that a hen lays.", "I had an egg for breakfast.", "🥚"],
    ["milk", "food", "A white drink that comes from a cow.", "I drink a glass of milk.", "🥛"],
    ["pizza", "food", "A round meal with cheese on top.", "We shared a pizza.", "🍕"],
    ["carrot", "food", "A crunchy orange vegetable.", "The rabbit eats a carrot.", "🥕"],
    ["cake", "food", "A sweet treat for a party.", "We ate cake at the party.", "🎂"],
    ["water", "drink", "A clear drink that helps us grow.", "I drink water after playing.", "💧"],
    ["grapes", "food", "Small, juicy fruits that grow in a bunch.", "The grapes are purple.", "🍇"],
    ["cookie", "food", "A small, sweet, crunchy treat.", "I shared my cookie.", "🍪"]
  ],
  "My Little World": [
    ["sun", "thing", "The bright, warm light in the daytime sky.", "The sun is shining.", "☀️"],
    ["moon", "thing", "The round light we can see at night.", "The moon is up.", "🌙"],
    ["tree", "thing", "A tall plant with a trunk and branches.", "The bird sits in the tree.", "🌳"],
    ["flower", "thing", "A colorful part of a plant that can smell nice.", "I picked a flower.", "🌼"],
    ["house", "thing", "A place where people live.", "My house has a red door.", "🏠"],
    ["book", "thing", "Pages with a story or pictures to read.", "I like my book.", "📖"],
    ["ball", "thing", "A round toy we can throw or kick.", "Let's kick the ball.", "🏀"],
    ["car", "thing", "A vehicle with wheels that people can ride in.", "The car goes beep beep.", "🚗"],
    ["hat", "thing", "Something we wear on our head.", "I wear a hat in the sun.", "🧢"],
    ["shoe", "thing", "Something we wear on our foot.", "I put on my shoe.", "👟"],
    ["happy", "feeling", "Feeling glad and full of smiles.", "I feel happy when I play.", "😊"],
    ["sleepy", "feeling", "Feeling ready to go to bed.", "The sleepy bear yawns.", "😴"]
  ]
};
