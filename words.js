// First-word decks. Format: [English word, English part of speech, English meaning, English example, picture, Chinese word, Chinese meaning, Chinese example, Chinese part of speech]
const DECK_CHARACTERS = {
  "Animal Friends": "🦊",
  "Colors & Shapes": "🐸",
  "Yummy Food": "🐻",
  "My Little World": "🐼"
};

const BUILTIN_DECKS = {
  "Animal Friends": [
    ["cat", "noun", "A fluffy pet that says meow.", "The cat is soft.", "🐱", "貓", "一種毛茸茸、會喵喵叫的寵物。", "這隻貓很柔軟。", "名詞"],
    ["dog", "noun", "A friendly pet that says woof.", "The dog can run.", "🐶", "狗", "一種友善、會汪汪叫的寵物。", "這隻狗會跑。", "名詞"],
    ["bird", "noun", "An animal with wings and feathers.", "The bird can fly.", "🐦", "鳥", "一種有翅膀和羽毛的動物。", "這隻鳥會飛。", "名詞"],
    ["fish", "noun", "An animal that swims in water.", "The fish is in the pond.", "🐠", "魚", "一種會在水中游的動物。", "魚兒在池塘裏。", "名詞"],
    ["frog", "noun", "A little green animal that can hop.", "The frog jumps.", "🐸", "青蛙", "一種綠色、會跳的小動物。", "青蛙在跳。", "名詞"],
    ["duck", "noun", "A bird that likes to swim.", "The duck says quack.", "🦆", "鴨", "一種喜歡游水的鳥。", "鴨子呱呱叫。", "名詞"],
    ["bear", "noun", "A big, furry animal.", "The bear likes honey.", "🐻", "熊", "一種又大又毛茸茸的動物。", "熊喜歡吃蜂蜜。", "名詞"],
    ["rabbit", "noun", "A soft animal with long ears.", "The rabbit hops.", "🐰", "兔仔", "一種毛茸茸、長着長耳朵的動物。", "兔仔在跳。", "名詞"],
    ["cow", "noun", "A farm animal that says moo.", "The cow eats grass.", "🐮", "牛", "一種住在農場、會哞哞叫的動物。", "牛在吃草。", "名詞"],
    ["sheep", "noun", "A farm animal with a woolly coat.", "The sheep is fluffy.", "🐑", "綿羊", "一種住在農場、披着厚厚羊毛的動物。", "綿羊毛茸茸的。", "名詞"],
    ["horse", "noun", "A big animal that can run and carry people.", "The horse runs fast.", "🐴", "馬", "一種又大又會跑，還可以載人的動物。", "馬跑得很快。", "名詞"],
    ["lion", "noun", "A big cat with a fluffy mane.", "The lion has a loud roar.", "🦁", "獅子", "一種有蓬鬆鬃毛的大型貓科動物。", "獅子大聲吼叫。", "名詞"]
  ],
  "Colors & Shapes": [
    ["red", "color", "The color of a strawberry.", "I see a red apple.", "🍓", "紅色", "草莓的顏色。", "我看見一個紅色的蘋果。", "顏色"],
    ["blue", "color", "The color of the sky on a sunny day.", "The sky is blue.", "🫐", "藍色", "晴天時天空的顏色。", "天空是藍色的。", "顏色"],
    ["yellow", "color", "The color of the sun.", "The duck is yellow.", "🌞", "黃色", "太陽的顏色。", "鴨子是黃色的。", "顏色"],
    ["green", "color", "The color of fresh grass.", "The frog is green.", "🍏", "綠色", "青草的顏色。", "青蛙是綠色的。", "顏色"],
    ["orange", "color", "The color of a carrot.", "I have an orange ball.", "🥕", "橙色", "紅蘿蔔的顏色。", "我有一個橙色的波。", "顏色"],
    ["purple", "color", "A color like a plum.", "The flower is purple.", "🍇", "紫色", "像梅子一樣的顏色。", "花是紫色的。", "顏色"],
    ["pink", "color", "A light red color.", "The pig is pink.", "🩷", "粉紅色", "淺淺的紅色。", "豬是粉紅色的。", "顏色"],
    ["black", "color", "The darkest color.", "The cat is black.", "🐈‍⬛", "黑色", "最深的顏色。", "貓是黑色的。", "顏色"],
    ["circle", "shape", "A round shape with no corners.", "The ball is a circle.", "⚽", "圓形", "沒有角的圓圓形狀。", "這個波是圓形的。", "形狀"],
    ["square", "shape", "A shape with four equal sides.", "The window is a square.", "🟦", "正方形", "四條邊一樣長的形狀。", "這扇窗是正方形的。", "形狀"],
    ["star", "shape", "A shape that shines in the night sky.", "I drew a yellow star.", "⭐", "星形", "像夜空中閃閃發光的星星的形狀。", "我畫了一顆黃色的星星。", "形狀"],
    ["heart", "shape", "A shape we use to show love.", "I drew you a heart.", "❤️", "心形", "用來表示愛的形狀。", "我畫了一個心形送給你。", "形狀"]
  ],
  "Yummy Food": [
    ["apple", "food", "A crunchy fruit that can be red or green.", "I eat an apple.", "🍎", "蘋果", "一種爽脆、可以是紅色或綠色的水果。", "我吃一個蘋果。", "食物"],
    ["banana", "food", "A long, soft, yellow fruit.", "The banana is sweet.", "🍌", "香蕉", "一種又長又軟的黃色水果。", "香蕉很甜。", "食物"],
    ["bread", "food", "A food made from flour. It makes yummy toast.", "I have bread for lunch.", "🍞", "麵包", "用麵粉做的食物，可以烘成美味的多士。", "我午餐吃麵包。", "食物"],
    ["cheese", "food", "A tasty food made from milk.", "The mouse likes cheese.", "🧀", "芝士", "用牛奶做成的美味食物。", "老鼠喜歡吃芝士。", "食物"],
    ["egg", "food", "A food with a shell that a hen lays.", "I had an egg for breakfast.", "🥚", "雞蛋", "母雞生的、有蛋殼的食物。", "我早餐吃了一隻雞蛋。", "食物"],
    ["milk", "food", "A white drink that comes from a cow.", "I drink a glass of milk.", "🥛", "牛奶", "牛產的白色飲品。", "我喝一杯牛奶。", "食物"],
    ["pizza", "food", "A round meal with cheese on top.", "We shared a pizza.", "🍕", "薄餅", "一種圓形、上面有芝士的食物。", "我們一起吃薄餅。", "食物"],
    ["carrot", "food", "A crunchy orange vegetable.", "The rabbit eats a carrot.", "🥕", "紅蘿蔔", "一種爽脆的橙色蔬菜。", "兔仔吃紅蘿蔔。", "食物"],
    ["cake", "food", "A sweet treat for a party.", "We ate cake at the party.", "🎂", "蛋糕", "派對上吃的甜點。", "我們在派對上吃蛋糕。", "食物"],
    ["water", "drink", "A clear drink that helps us grow.", "I drink water after playing.", "💧", "水", "清澈的飲品，幫助我們長大。", "我玩完後喝水。", "飲品"],
    ["grapes", "food", "Small, juicy fruits that grow in a bunch.", "The grapes are purple.", "🍇", "提子", "一串串生長、細小多汁的水果。", "提子是紫色的。", "食物"],
    ["cookie", "food", "A small, sweet, crunchy treat.", "I shared my cookie.", "🍪", "曲奇", "一種細小、香甜又香脆的小點心。", "我把曲奇分給大家吃。", "食物"]
  ],
  "My Little World": [
    ["sun", "thing", "The bright, warm light in the daytime sky.", "The sun is shining.", "☀️", "太陽", "白天在天空中發光發熱的天體。", "太陽正在照耀。", "事物"],
    ["moon", "thing", "The round light we can see at night.", "The moon is up.", "🌙", "月亮", "晚上可以看到的圓圓天體。", "月亮升起來了。", "事物"],
    ["tree", "thing", "A tall plant with a trunk and branches.", "The bird sits in the tree.", "🌳", "樹", "有樹幹和樹枝的高大植物。", "小鳥停在樹上。", "事物"],
    ["flower", "thing", "A colorful part of a plant that can smell nice.", "I picked a flower.", "🌼", "花", "植物上色彩繽紛、可能會散發香氣的部分。", "我摘了一朵花。", "事物"],
    ["house", "thing", "A place where people live.", "My house has a red door.", "🏠", "房子", "人們居住的地方。", "我的房子有一道紅色的門。", "事物"],
    ["book", "thing", "Pages with a story or pictures to read.", "I like my book.", "📖", "書", "有故事或圖畫可以看的書頁。", "我喜歡我的書。", "事物"],
    ["ball", "thing", "A round toy we can throw or kick.", "Let's kick the ball.", "🏀", "波", "可以拋或踢的圓形玩具。", "我們一起踢波吧。", "事物"],
    ["car", "thing", "A vehicle with wheels that people can ride in.", "The car goes beep beep.", "🚗", "汽車", "有車輪、可以載人的交通工具。", "汽車嘟嘟地響。", "事物"],
    ["hat", "thing", "Something we wear on our head.", "I wear a hat in the sun.", "🧢", "帽", "戴在頭上的東西。", "陽光猛烈時，我會戴帽。", "事物"],
    ["shoe", "thing", "Something we wear on our foot.", "I put on my shoe.", "👟", "鞋", "穿在腳上的東西。", "我穿上鞋子。", "事物"],
    ["happy", "feeling", "Feeling glad and full of smiles.", "I feel happy when I play.", "😊", "開心", "感到快樂，臉上掛着笑容。", "我玩耍時覺得很開心。", "感受"],
    ["sleepy", "feeling", "Feeling ready to go to bed.", "The sleepy bear yawns.", "😴", "想睡", "感到累了，想去睡覺。", "想睡的熊打呵欠。", "感受"]
  ]
};
