/* ============================================================
   CONTENT PACK: g3-reading  (Grade 3 · Reading & Writing)
   Pure lesson data for the Lessons engine (index.html).
   - levels:    8 levels x 4 sets (passage, questions, writing prompt)
   - skills:    one Learn First writing-skill pack per level
   - vocab:     2 preview words per set, [level][set]
   - placement: the placement-check passage, 4 questions, prompt
   Data shapes are exactly what the engine has always consumed.
   ============================================================ */
window.PACK_G3_READING = {
  id: "g3-reading",
  subject: "reading",
  levels: [
 {title:"Sentences That Make Sense",sub:"Capitals, end marks & complete thoughts",sets:[
  {name:"The Lost Puppy",passage:"<p>Mia found a small puppy sitting by the school gate. The puppy had no collar, so Mia asked her teacher for help. Together, they made a poster that said FOUND PUPPY. By lunchtime, a boy named Arun came running over. It was his puppy, Biscuit!</p>",qs:[
    {q:"Where did Mia find the puppy?",opts:["At the park","By the school gate","In her backyard"],a:1},
    {q:"Why did Mia ask her teacher for help?",opts:["The puppy had no collar","The puppy was hurt","The puppy ran away"],a:0},
    {q:"Whose puppy was Biscuit?",opts:["Mia's","The teacher's","Arun's"],a:2}],
   prompt:"Write 2 complete sentences about a time you helped someone (or someone helped you). Start each sentence with a capital letter and end it with a period."},
  {name:"Rainy Day Fun",passage:"<p>It rained all morning, so Leo could not ride his bike. Instead, he built a fort out of pillows and blankets in the living room. He read three books inside his fort with a flashlight. When the sun came out, Leo smiled. The fort had made the rainy day fun after all.</p>",qs:[
    {q:"Why couldn't Leo ride his bike?",opts:["His bike was broken","It rained all morning","He lost his helmet"],a:1},
    {q:"What did Leo build?",opts:["A fort of pillows and blankets","A tall tower of books","A tent in the garden"],a:0},
    {q:"How many books did Leo read?",opts:["Two","Five","Three"],a:2}],
   prompt:"Write 2 complete sentences about something fun you like to do on a rainy day. Remember: capital letter first, period last!"},
  {name:"The Class Plant",passage:"<p>Our class has a bean plant on the windowsill. Every Monday, two students water it and measure how tall it has grown. Last week it was 4 inches tall. This week it is 7 inches tall and has two new leaves. We write the numbers in our science notebooks.</p>",qs:[
    {q:"How often do students water the plant?",opts:["Every Monday","Every day","Every Friday"],a:0},
    {q:"How tall is the plant this week?",opts:["4 inches","10 inches","7 inches"],a:2},
    {q:"Where do students write the numbers?",opts:["On the board","In their science notebooks","On the windowsill"],a:1}],
   prompt:"Write 2 complete sentences about a plant or animal you have watched grow or change."},
  {name:"Sam's Big Game",passage:"<p>Sam practiced kicking the soccer ball every day after school. On Saturday, his team played its first game. Sam ran fast and passed the ball to his friend Zara, who scored a goal. The team cheered loudly. Sam did not score, but he felt proud because his pass helped the team win.</p>",qs:[
    {q:"What did Sam practice every day?",opts:["Throwing a ball","Kicking a soccer ball","Running races"],a:1},
    {q:"Who scored the goal?",opts:["Sam","The coach","Zara"],a:2},
    {q:"Why did Sam feel proud?",opts:["His pass helped the team win","He scored two goals","He got a trophy"],a:0}],
   prompt:"Write 2 complete sentences about a sport or game you like and what makes you feel proud when you play it."}
 ]},
 {title:"Strong Sentences",sub:"Adding describing words & details",sets:[
  {name:"The Hungry Bear",passage:"<p>The big brown bear woke up from his long winter nap. His empty stomach growled like thunder. He sniffed the cool spring air and followed the sweet smell of berries to a bush by the river. He ate and ate until his belly was round and full.</p>",qs:[
    {q:"Why was the bear hungry?",opts:["He woke from a long winter nap","He lost his food","He ran a long way"],a:0},
    {q:"What did the bear's stomach sound like?",opts:["A drum","Thunder","A whistle"],a:1},
    {q:"Where was the berry bush?",opts:["On a mountain","In a cave","By the river"],a:2}],
   prompt:"Write 3 sentences about an animal eating its favorite food. Use at least 3 describing words (like big, sweet, crunchy, tiny)."},
  {name:"A Snowy Morning",passage:"<p>Soft white snow covered the whole street when Ana woke up. She pulled on her warm red mittens and her fuzzy hat. Outside, the cold air pinched her cheeks, but she did not mind. Ana scooped up the powdery snow and began building the tallest snowman on the block.</p>",qs:[
    {q:"What color were Ana's mittens?",opts:["Red","Blue","White"],a:0},
    {q:"How did the cold air feel on her cheeks?",opts:["It felt warm","It pinched them","It tickled them"],a:1},
    {q:"What did Ana start building?",opts:["An igloo","A snow fort","The tallest snowman on the block"],a:2}],
   prompt:"Write 3 sentences describing a morning in your favorite season. Use words that tell how things look, feel, or sound."},
  {name:"The Noisy Parrot",passage:"<p>Pedro the parrot had bright green feathers and a loud, squeaky voice. Every morning he shouted, \u201CGood morning!\u201D to everyone in the pet shop. One day, a kind old lady laughed at his joke and decided to take him home. Pedro flapped his wings with joy.</p>",qs:[
    {q:"What color were Pedro's feathers?",opts:["Bright blue","Bright green","Sunny yellow"],a:1},
    {q:"What did Pedro shout every morning?",opts:["\u201CTime to eat!\u201D","\u201CLet's play!\u201D","\u201CGood morning!\u201D"],a:2},
    {q:"Who took Pedro home?",opts:["A kind old lady","A young boy","The shop owner"],a:0}],
   prompt:"Write 3 sentences about a pet (real or pretend). Describe what it looks like and one funny thing it does."},
  {name:"Baking Day",passage:"<p>Grandma and I made chocolate chip cookies on Sunday. First, we mixed the soft butter and sweet sugar in a big blue bowl. Then we added the flour and a handful of tiny chocolate chips. The warm cookies smelled amazing when they came out of the oven.</p>",qs:[
    {q:"What did they mix first?",opts:["Flour and chips","Butter and sugar","Eggs and milk"],a:1},
    {q:"What color was the bowl?",opts:["Blue","Red","Green"],a:0},
    {q:"When did the cookies smell amazing?",opts:["Before baking","While mixing","When they came out of the oven"],a:2}],
   prompt:"Write 3 sentences about making or eating your favorite food. Use the words first, then, and last to put your sentences in order."}
 ]},
 {title:"Paragraph Basics",sub:"One main idea · a topic sentence",sets:[
  {name:"Why Dogs Make Great Pets",passage:"<p>Dogs make wonderful pets for many reasons. First, dogs are loyal and love to spend time with their families. They are also playful, so they make every day more fun. Finally, dogs can learn tricks and commands, which makes them smart companions. For all these reasons, many families choose a dog as their pet.</p>",qs:[
    {q:"What is the main idea of this paragraph?",opts:["Dogs can learn tricks","Dogs make wonderful pets","Families like animals"],a:1},
    {q:"Which word tells the reader the FIRST reason?",opts:["First","Finally","Also"],a:0},
    {q:"What is the last sentence called — it repeats the main idea at the end?",opts:["A topic sentence","A detail","A closing sentence"],a:2}],
   prompt:"Write a paragraph (4 sentences) about an animal that makes a great pet. Start with a topic sentence that tells your main idea, then give 2–3 reasons."},
  {name:"Our School Library",passage:"<p>Our school library is the best place to spend a free period. Rows of tall shelves hold stories about dragons, space, and faraway lands. In the corner, soft beanbag chairs wait for readers who want to get cozy. Best of all, our librarian always knows the perfect book to suggest. Everyone leaves the library with a smile and a story.</p>",qs:[
    {q:"What is the topic sentence of this paragraph?",opts:["Our school library is the best place to spend a free period.","The librarian knows the perfect book.","Beanbag chairs wait for readers."],a:0},
    {q:"Which detail supports the main idea?",opts:["School starts at 8 o'clock","Soft beanbag chairs wait for cozy readers","Lunch is at noon"],a:1},
    {q:"What do the stories on the shelves describe?",opts:["Only animals","Math problems","Dragons, space, and faraway lands"],a:2}],
   prompt:"Write a paragraph (4 sentences) about your favorite place. Start with a topic sentence, then add details that prove it."},
  {name:"Learning to Swim",passage:"<p>Learning to swim took hard work, but it was worth it. At my first lesson, I held the edge of the pool and kicked my legs. The next week, I floated on my back while my teacher counted to ten. By the end of summer, I could swim across the whole pool by myself. I felt brave and proud.</p>",qs:[
    {q:"What happened at the first lesson?",opts:["She swam across the pool","She floated on her back","She held the edge and kicked"],a:2},
    {q:"What is the main idea?",opts:["Learning to swim took hard work, but it was worth it","Pools are fun in summer","Teachers are helpful"],a:0},
    {q:"How did she feel at the end?",opts:["Tired and bored","Brave and proud","Scared"],a:1}],
   prompt:"Write a paragraph (4 sentences) about something that was hard to learn but worth it. Tell what happened first, next, and last."},
  {name:"The Busy Bees",passage:"<p>Bees are some of the hardest workers in nature. A single bee visits hundreds of flowers in one day, collecting sweet nectar. As bees travel, they spread pollen that helps new plants grow. Back at the hive, bees work together to make honey and care for the baby bees. Without bees, many of the foods we love would disappear.</p>",qs:[
    {q:"What does a single bee do in one day?",opts:["Sleeps in the hive","Visits hundreds of flowers","Builds a new hive"],a:1},
    {q:"How do bees help plants?",opts:["They spread pollen","They water them","They shade them"],a:0},
    {q:"What is the main idea of the paragraph?",opts:["Honey is sweet","Bees live in hives","Bees are some of the hardest workers in nature"],a:2}],
   prompt:"Write a paragraph (4 sentences) about a hardworking animal or insect. Give at least 2 facts that support your topic sentence."}
 ]},
 {title:"Paragraphs with Detail",sub:"Examples, reasons & describing details",sets:[
  {name:"The Best Birthday Ever",passage:"<p>My eighth birthday was the best one ever. In the morning, my whole class sang to me, and my teacher let me wear a paper crown. After school, my cousins came over for a treasure hunt in the backyard. The best part was the chocolate cake shaped like a rocket ship. I blew out all eight candles in one breath!</p>",qs:[
    {q:"Which detail is an EXAMPLE that supports \u201Cbest birthday ever\u201D?",opts:["The cake was shaped like a rocket ship","Birthdays happen every year","She turned eight"],a:0},
    {q:"What did the class do in the morning?",opts:["Ate cake","Sang to her","Did a treasure hunt"],a:1},
    {q:"Where was the treasure hunt?",opts:["At school","At the park","In the backyard"],a:2}],
   prompt:"Write a paragraph (5 sentences) about your best day ever. Include at least 3 details or examples that show why it was the best."},
  {name:"Why We Need Trees",passage:"<p>Trees are important for our planet. They clean the air by taking in gases we don't need and giving out the oxygen we breathe. Trees also give homes to birds, squirrels, and insects. On hot days, their leafy branches make cool shade for people and animals. Planting even one tree helps the whole neighborhood.</p>",qs:[
    {q:"How do trees clean the air?",opts:["They make shade","They give out oxygen we breathe","They grow tall"],a:1},
    {q:"Which animals are named as living in trees?",opts:["Birds, squirrels, and insects","Dogs and cats","Fish and frogs"],a:0},
    {q:"What is the closing sentence?",opts:["Trees are important for our planet.","On hot days, trees make shade.","Planting even one tree helps the whole neighborhood."],a:2}],
   prompt:"Write a paragraph (5 sentences) about why something in nature is important. Give at least 3 reasons or examples."},
  {name:"The Night the Lights Went Out",passage:"<p>Last winter, a storm knocked out the lights in our house for a whole evening. Without the TV or tablets, my family lit candles and played card games at the kitchen table. Dad told funny stories from when he was a kid, and Mom made hot cocoa on the gas stove. When the lights finally flickered back on, part of me wished they hadn't. That dark, cozy evening had become one of my favorite memories.</p>",qs:[
    {q:"What caused the lights to go out?",opts:["A winter storm","A broken lamp","Bedtime"],a:0},
    {q:"What did the family do without lights?",opts:["Went to sleep right away","Played card games and told stories","Watched TV"],a:1},
    {q:"How did the writer feel when the lights came back?",opts:["Very happy","A little disappointed","Angry"],a:2}],
   prompt:"Write a paragraph (5 sentences) about a surprising or unusual evening at home. Use details that help the reader picture it."},
  {name:"Inventors Are Problem Solvers",passage:"<p>Inventors are people who solve problems in clever ways. When Thomas Edison wanted a safe light for homes, he tested thousands of materials before his light bulb finally worked. The Wright brothers studied birds to figure out how humans could fly. Even kids can be inventors — the trampoline was invented by a teenager! Every invention starts with someone asking, \u201CWhat if?\u201D</p>",qs:[
    {q:"What did Edison test thousands of times?",opts:["Airplanes","Materials for his light bulb","New recipes"],a:1},
    {q:"What did the Wright brothers study?",opts:["Birds","Fish","Trains"],a:0},
    {q:"What question starts every invention, according to the passage?",opts:["\u201CWho did it?\u201D","\u201CWhen is lunch?\u201D","\u201CWhat if?\u201D"],a:2}],
   prompt:"Write a paragraph (5 sentences) about an invention you would like to create. Explain the problem it solves and how it works."}
 ]},
 {title:"Opinion Paragraphs",sub:"Say what you think — and prove it",sets:[
  {name:"Should Kids Have Homework?",passage:"<p>I believe students should have a little homework each night. Homework helps us practice what we learned, so we don't forget it. It also shows our parents what we are studying in school. However, too much homework can leave no time for playing outside or reading for fun. A small amount — about 20 minutes — is just right.</p>",qs:[
    {q:"What is the writer's opinion?",opts:["Kids should have no homework","Kids should have a little homework each night","Kids should have hours of homework"],a:1},
    {q:"Which is one reason the writer gives?",opts:["Homework helps us practice so we don't forget","Homework is always fun","Teachers like homework"],a:0},
    {q:"How much homework does the writer say is just right?",opts:["One hour","Five minutes","About 20 minutes"],a:2}],
   prompt:"Write an opinion paragraph (5 sentences). Pick a side: Should kids have homework every night? State your opinion in sentence 1, give 2 reasons, and end by restating your opinion."},
  {name:"The Best Season",passage:"<p>Autumn is the best season of all. The air turns cool and crisp, which is perfect for playing outside without getting sweaty. Colorful leaves fall from the trees, and jumping in leaf piles never gets old. Autumn also brings my favorite holiday, when I get to dress up in a costume. No other season can beat autumn!</p>",qs:[
    {q:"What is the writer's opinion?",opts:["Autumn is the best season","Summer is the best season","Winter is too cold"],a:0},
    {q:"Which reason supports the opinion?",opts:["School starts in autumn","Jumping in leaf piles never gets old","Leaves are green"],a:1},
    {q:"What does \u201Ccrisp\u201D mean for the air here?",opts:["Warm and sticky","Wet","Cool and fresh"],a:2}],
   prompt:"Write an opinion paragraph (5 sentences) about YOUR favorite season. Give at least 2 reasons it's the best."},
  {name:"Cats vs. Dogs",passage:"<p>Many people argue about whether cats or dogs make better pets. In my opinion, cats are the better choice for busy families. Cats can stay home alone during the day without getting lonely or bored. They are quiet, clean, and happy to curl up next to you in the evening. Dogs are fun too, but cats are calmer and easier to care for.</p>",qs:[
    {q:"What is the writer's opinion?",opts:["Dogs are better pets","Cats are the better choice for busy families","All pets are the same"],a:1},
    {q:"Why can cats stay home during the day?",opts:["They don't get lonely or bored","They sleep outside","They watch TV"],a:0},
    {q:"How does the writer describe cats in the evening?",opts:["Loud and wild","Happy to curl up next to you","Hungry all the time"],a:1}],
   prompt:"Write an opinion paragraph (5 sentences): Cats or dogs — which makes the better pet? Give 2 reasons for your choice."},
  {name:"Reading Every Day",passage:"<p>Every kid should read for at least 15 minutes a day. Reading makes your brain stronger, just like exercise makes your muscles stronger. Books also take you on adventures to places you may never visit in real life. On top of that, kids who read a lot usually find school easier. So grab a book — your brain will thank you!</p>",qs:[
    {q:"What does the writer compare reading to?",opts:["Eating vegetables","Exercise for muscles","Sleeping"],a:1},
    {q:"How long should kids read each day, says the writer?",opts:["At least 15 minutes","One hour","Only on weekends"],a:0},
    {q:"What is one benefit of reading named in the passage?",opts:["It makes you taller","It helps you run faster","It can make school easier"],a:2}],
   prompt:"Write an opinion paragraph (5 sentences) about something kids should do every day. Give 2 reasons why."}
 ]},
 {title:"Multi-Paragraph Essays",sub:"Introduction, body & conclusion",sets:[
  {name:"All About Elephants",passage:"<p>Elephants are the largest land animals on Earth, and they are full of surprises.</p><p>An elephant's trunk is like a hand, a nose, and a straw all in one. Elephants use their trunks to breathe, smell, grab food, and spray water to cool off. A trunk has no bones, but it is strong enough to lift a heavy log.</p><p>Elephants are also very smart and caring. They live in family groups led by the oldest female. When an elephant is sad or hurt, the others gather around to comfort it. Elephants can even recognize themselves in a mirror!</p><p>From their amazing trunks to their kind hearts, elephants truly are some of the most wonderful animals on our planet.</p>",qs:[
    {q:"What is the FIRST paragraph (introduction) mostly about?",opts:["Elephants are the largest land animals and full of surprises","How trunks work","Mirror tricks"],a:0},
    {q:"Which paragraph is all about the trunk?",opts:["Paragraph 1","Paragraph 2","Paragraph 4"],a:1},
    {q:"What does the LAST paragraph do?",opts:["Introduces a new animal","Tells a joke","Wraps up the essay (conclusion)"],a:2}],
   prompt:"Write a short essay of 3 paragraphs about an animal. Paragraph 1: introduce it. Paragraph 2: one amazing fact, explained. Paragraph 3: wrap it up."},
  {name:"How to Make a Friend",passage:"<p>Making a new friend can feel scary, but it is easier than you think.</p><p>First, be brave and say hello. You can start with a smile and a question, like asking what someone's favorite game is. Listening is just as important as talking. When you listen, people feel like you really care about them.</p><p>Next, be kind and include others. Share your crayons, save someone a seat, or invite them to join your game. Small kind actions are how big friendships begin.</p><p>Everyone deserves a friend, and the secret is simple: be the kind of friend you would like to have.</p>",qs:[
    {q:"What is the essay's main idea?",opts:["Games are fun","Making a friend is easier than you think","Smiling is healthy"],a:1},
    {q:"What two things does paragraph 2 say to do?",opts:["Say hello and listen","Run and jump","Draw and write"],a:0},
    {q:"What is \u201Cthe secret\u201D in the conclusion?",opts:["Always win games","Tell jokes","Be the kind of friend you would like to have"],a:2}],
   prompt:"Write a 3-paragraph essay: How to do something you are good at (ride a bike, draw, make a snack…). Introduce it, explain the steps, and wrap it up."},
  {name:"A Trip to the Ocean",passage:"<p>Last July, my family drove to the ocean, and it was the best trip of my summer.</p><p>On the first day, we built a sandcastle with four towers and a moat. My brother and I collected shells shaped like tiny fans. When the waves knocked our castle down, we just laughed and built it again, bigger.</p><p>On the last evening, we walked along the shore as the sky turned pink and orange. I dipped my toes in the cool water one more time and made a wish to come back next year.</p><p>Trips end, but the memories stay. I still keep my favorite shell on my desk to remind me of the ocean.</p>",qs:[
    {q:"How many towers did the sandcastle have?",opts:["Two","Four","Six"],a:1},
    {q:"What did they do when the waves knocked the castle down?",opts:["Cried","Went home","Laughed and built it again, bigger"],a:2},
    {q:"Where does the writer keep the favorite shell?",opts:["On a desk","In a pocket","At the beach"],a:0}],
   prompt:"Write a 3-paragraph essay about a trip or special day. Paragraph 1: where and when. Paragraph 2: what happened. Paragraph 3: how it ended and how you felt."},
  {name:"Why Libraries Matter",passage:"<p>A library is much more than a room full of books. It is a treasure chest that is free for everyone to open.</p><p>First, libraries let anyone borrow books, movies, and music without paying a cent. A kid whose family cannot buy many books can still read a hundred stories. Libraries also have computers that people can use for homework and job searches.</p><p>Libraries bring people together, too. They host story times for little kids, clubs for readers, and quiet rooms for studying. In every neighborhood, the library is a place where everyone belongs.</p><p>That is why libraries matter: they open doors for everybody, one book at a time.</p>",qs:[
    {q:"What does the writer compare a library to?",opts:["A treasure chest","A school bus","A garden"],a:0},
    {q:"Which is a reason given in paragraph 2?",opts:["Libraries are old buildings","Anyone can borrow books for free","Librarians are strict"],a:1},
    {q:"How do libraries bring people together?",opts:["By selling books","By locking doors","With story times, clubs, and study rooms"],a:2}],
   prompt:"Write a 3-paragraph essay about a place that matters to you or your town. Introduce it, give 2 reasons it matters, and finish with a strong closing sentence."}
 ]},
 {title:"Stories & Narrative Writing",sub:"Characters, a problem & an ending",sets:[
  {name:"The Brave Little Fox",passage:"<p>Pip was the smallest fox in the forest, and the other animals often forgot to invite him to play. One stormy night, a baby bird fell from its nest near Pip's den. The wind howled, and the bird chirped in fear. Pip gently carried the bird through the rain to the tall oak tree and nudged it back toward its nest, where its mother waited. The next morning, the whole forest had heard the story. From that day on, no one forgot Pip — the little fox with the biggest heart.</p>",qs:[
    {q:"What was Pip's problem at the start?",opts:["He was lost","Other animals forgot to invite him to play","He was afraid of birds"],a:1},
    {q:"What did Pip do for the baby bird?",opts:["Carried it back toward its nest","Built it a new nest","Fed it berries"],a:0},
    {q:"How did the story change things for Pip?",opts:["He moved away","He got bigger","No one forgot him anymore"],a:2}],
   prompt:"Write a short story (6+ sentences) about a small character who does something brave. Give your character a name, a problem, and a happy ending."},
  {name:"The Magic Backpack",passage:"<p>On the first day of school, Nora found a backpack in her closet that she had never seen before. It was purple with silver stars. When she whispered, \u201CI wish I had a pencil,\u201D a pencil popped out of the front pocket! All day, the backpack gave her exactly what she needed — an eraser, a snack, even an umbrella when it rained. That night, Nora hung the backpack up carefully. She couldn't wait to see what tomorrow would bring.</p>",qs:[
    {q:"What color was the magic backpack?",opts:["Purple with silver stars","Red with gold dots","Blue with stripes"],a:0},
    {q:"What happened when Nora whispered for a pencil?",opts:["Nothing happened","One popped out of the front pocket","The backpack disappeared"],a:1},
    {q:"Which item did the backpack NOT give her?",opts:["An umbrella","A snack","A bicycle"],a:2}],
   prompt:"Write a short story (6+ sentences) about finding something magical. What is it? What does it do? End with what happens next."},
  {name:"Race Day",passage:"<p>Diego had finished last in every race that year, but he kept practicing. On the morning of the big race, his shoes felt too tight and his stomach felt fluttery. The whistle blew, and Diego ran with all his might. He didn't win — he came in third — but when he crossed the finish line, his family cheered like he had won the whole Olympics. Diego grinned. Third place had never felt so good.</p>",qs:[
    {q:"How had Diego done in races before this one?",opts:["He always won","He finished last every time","He never raced"],a:1},
    {q:"What place did Diego finish in the big race?",opts:["Third","First","Last"],a:0},
    {q:"Why did Diego grin at the end?",opts:["His shoes fit better","He won a medal of gold","Third place felt great after finishing last before"],a:2}],
   prompt:"Write a short story (6+ sentences) about a character who keeps trying and doesn't give up. Show what changes by the end."},
  {name:"The Talking Tree",passage:"<p>Every day, Zara walked past the old apple tree on her way to school. One morning, she heard a tiny voice say, \u201CYou look sad today.\u201D Zara looked up in shock — the tree was talking! The tree listened while Zara told it about her fight with her best friend. \u201CApples fall,\u201D the tree said, \u201Cbut the tree keeps growing. Say sorry, and your friendship will grow again too.\u201D Zara took a deep breath and went to find her friend.</p>",qs:[
    {q:"What surprised Zara?",opts:["An apple fell","The old tree talked to her","School was closed"],a:1},
    {q:"Why was Zara sad?",opts:["She fought with her best friend","She lost her backpack","She failed a test"],a:0},
    {q:"What advice did the tree give?",opts:["Forget your friend","Say sorry and the friendship will grow again","Climb the tree"],a:1}],
   prompt:"Write a short story (6+ sentences) where an animal, tree, or object talks to you. What does it say, and what do you do?"}
 ]},
 {title:"4th Grade Writing Bridge",sub:"Sneak peek · longer, stronger writing",sets:[
  {name:"Should School Start Later?",passage:"<p>Many doctors say that children need nine to eleven hours of sleep each night. Yet most schools start before 8:30 in the morning, which means many students wake up while it is still dark. Studies show that well-rested students pay better attention, remember more, and even get sick less often. Of course, starting later would mean ending later too, which could affect sports and family dinners. Still, when we weigh sleepy learning against a small schedule change, the choice seems clear: healthy students learn better.</p>",qs:[
    {q:"How much sleep do doctors say children need?",opts:["Six to seven hours","Nine to eleven hours","Twelve hours"],a:1},
    {q:"What is one argument AGAINST starting later?",opts:["Students would sleep too much","It could affect sports and family dinners","Teachers dislike mornings"],a:0},
    {q:"What is the writer's final position?",opts:["School should start later","School should start earlier","It doesn't matter"],a:0}],
   prompt:"Write a 3-paragraph opinion essay: Should school start later? Paragraph 1: your opinion. Paragraph 2: two reasons with details. Paragraph 3: answer the other side, then restate your opinion."},
  {name:"The Deep Sea",passage:"<p>Far below the sunny surface of the ocean lies a world of complete darkness called the midnight zone. No sunlight reaches this deep, icy water, yet it is full of life.</p><p>Creatures there have amazing adaptations. The anglerfish dangles a glowing lure in front of its sharp teeth to attract prey. The gulper eel can swallow animals bigger than itself thanks to its enormous mouth. Some deep-sea animals make their own light, a power called bioluminescence.</p><p>Scientists have explored only a tiny part of the deep ocean. Every expedition discovers new species, which means the midnight zone still holds countless secrets waiting in the dark.</p>",qs:[
    {q:"What is the midnight zone?",opts:["A dark, deep part of the ocean","A beach at night","A type of fish"],a:0},
    {q:"What is bioluminescence?",opts:["Swimming very fast","Making your own light","Eating big prey"],a:1},
    {q:"What does \u201Cadaptations\u201D mean in this passage?",opts:["Special features that help creatures survive","Types of boats","Ocean currents"],a:0}],
   prompt:"Write a 3-paragraph information essay about a place or animal you find fascinating. Include at least 3 facts and explain them in your own words."},
  {name:"Two Poems, Two Feelings",passage:"<p>Poem 1 — \u201CStorm\u201D: The thunder grumbles, the windows shake, / The rain drums hard on the roof. / I hide beneath my blanket fort / And wait for the sun as proof.</p><p>Poem 2 — \u201CMorning\u201D: The sun peeks in with golden light, / The birds sing soft and sweet. / I stretch, I smile, I jump from bed — / A brand-new day to meet!</p><p>Both poems use rhyme, but their feelings are opposite. The first poem's words — grumbles, shake, hide — create a nervous mood. The second poem's words — golden, smile, brand-new — create a cheerful one. Poets choose words carefully to build a feeling.</p>",qs:[
    {q:"What do BOTH poems use?",opts:["Rhyme","Long sentences","Questions"],a:0},
    {q:"Which words create the nervous mood in \u201CStorm\u201D?",opts:["Golden, smile","Grumbles, shake, hide","Peeks, sings"],a:1},
    {q:"What is the main lesson of the analysis paragraph?",opts:["Poems must be long","Poets choose words carefully to build a feeling","Morning is better than storms"],a:1}],
   prompt:"Write your own short rhyming poem (at least 8 lines) about weather or a time of day. Then add 2 sentences explaining which feeling your words create."},
  {name:"Explaining Photosynthesis",passage:"<p>Photosynthesis is the way plants make their own food. The word itself gives a clue: \u201Cphoto\u201D means light, and \u201Csynthesis\u201D means putting together.</p><p>A plant takes in sunlight through its leaves, water through its roots, and a gas called carbon dioxide through tiny holes in its leaves. Using the sun's energy, the plant combines the water and gas to make sugar — its food. As it works, the plant releases oxygen into the air.</p><p>Almost all life on Earth depends on this process. The food we eat traces back to plants, and the oxygen we breathe is their gift. A tiny leaf, quietly working in the sun, helps keep the whole planet alive.</p>",qs:[
    {q:"What does \u201Cphoto\u201D mean?",opts:["Light","Water","Food"],a:0},
    {q:"Which three things does a plant take in?",opts:["Sunlight, water, carbon dioxide","Soil, wind, rain","Sugar, oxygen, light"],a:0},
    {q:"What does the plant release?",opts:["Carbon dioxide","Sugar","Oxygen"],a:2}],
   prompt:"Write a 3-paragraph \u201Chow it works\u201D essay explaining a process (how rain forms, how bread is made, how a bicycle works…). Introduce it, explain the steps in order, and end with why it matters."}
 ]}
],
  skills: [
 {skill:"Complete sentences — capitals & end marks",
  learn:"<p>A <b>complete sentence</b> tells a whole thought: it says <b>who or what</b> it is about, and <b>what happens</b>. “The puppy” by itself is not finished — “The puppy <b>ran home</b>” is!</p><p>Every sentence starts with a <b>capital letter</b> and ends with a mark: a period <b>.</b> for a telling sentence, <b>?</b> for a question, and <b>!</b> for excitement.</p>",
  example:"Tiny example: “sam fed his cat” → fix it → “<b>Sam fed his cat.</b>” The S became a capital, and a period finished the thought.",
  guided:{q:"Which one is a complete sentence?",opts:["Running very fast.","The puppy chased the ball.","In the big park."],a:1,hint:"A complete sentence needs who/what AND what happens.",why:"“The puppy chased the ball” has both parts: the puppy (who) chased the ball (what happened). The other two are unfinished pieces."},
  model:"“One morning, I helped my neighbor carry her heavy bags. She smiled and said thank you.” — two complete sentences, each starting with a capital and ending with a period.",
  starters:["One day, I …","I helped when I …","It made me feel … because …"]},
 {skill:"Describing words paint pictures",
  learn:"<p><b>Describing words</b> (like <i>big, soft, crunchy, bright</i>) paint a picture in the reader's mind. Compare: “The dog slept.” → “The <b>tiny, fluffy</b> dog slept in the <b>warm</b> sun.” Same dog — a much better picture!</p><p>Use your senses: what does it <b>look</b> like, <b>sound</b> like, <b>feel</b> like, <b>smell</b> like, or <b>taste</b> like?</p>",
  example:"Tiny example: “I ate a cookie” becomes “I crunched a <b>warm, gooey</b> cookie.” The describing words tell you just how it tasted and felt.",
  guided:{q:"Which sentence paints the clearest picture?",opts:["The bird sang a song.","The tiny red bird sang a sweet, chirpy song at sunrise.","A bird was there."],a:1,hint:"Count the describing words in each sentence.",why:"“Tiny, red, sweet, chirpy” plus “at sunrise” lets you see and hear the scene. The other sentences give almost no picture."},
  model:"“The enormous elephant sprayed cool, sparkling water over its dusty back. Its big ears flapped like fans in the hot sun.”",
  starters:["The ___ was so ___ that …","I saw a ___ , ___ …","It felt ___ and smelled like …"]},
 {skill:"Main idea & the topic sentence",
  learn:"<p>A paragraph is a group of sentences about <b>one main idea</b>. The <b>topic sentence</b> — usually the first sentence — tells that main idea, like a title written as a sentence. Every other sentence must <b>stick to that idea</b>.</p><p>Reader's trick: after reading, ask “What was that mostly about?” and answer in just a few words. That's the main idea!</p>",
  example:"Tiny example: “<b>Bees are amazing helpers.</b> They carry pollen from flower to flower so new plants can grow. Without bees, many fruits would disappear.” The bold sentence is the topic sentence — the others prove it.",
  guided:{q:"Read: “Soccer is the best sport to learn first. The ball is cheap, the rules are simple, and you can play with just two friends.” What is the main idea?",opts:["Soccer balls are cheap","Soccer is the best sport to learn first","Friends are fun to play with"],a:1,hint:"Find the sentence the other sentences are trying to prove.",why:"The first sentence is the topic sentence. The cheap ball and simple rules are details that prove it."},
  model:"“Our garden is full of surprises. Tiny tomatoes hide under the leaves. A sunflower taller than me waves over the fence. Every morning, something new has grown.” — topic sentence first, then details that prove it.",
  starters:["___ is the best ___ because …","My favorite place is ___ .","Learning to ___ was hard, but …"]},
 {skill:"Details & examples prove your point",
  learn:"<p>Good writers don't just <i>say</i> something — they <b>prove</b> it with details and examples. “My party was fun” is a claim. “We raced go-karts, ate rocket-shaped cake, and I blew out all the candles in one breath” <b>proves</b> it!</p><p>When you read, hunt for details that answer <b>What? Where? When? How?</b> Those are the proof sentences.</p>",
  example:"Tiny example: Claim — “Winter is magical.” Proof — “Snow sparkles like glitter, and icicles hang like glass from the roof.” The second sentence shows the magic instead of just saying it.",
  guided:{q:"Which sentence is a DETAIL that proves “The beach was crowded”?",opts:["The beach was very crowded that day.","Towels covered every patch of sand, and the line for ice cream stretched to the road.","Beaches are popular in summer."],a:1,hint:"A detail shows you something you could picture or count.",why:"Towels on every patch of sand and a long ice-cream line are things you can picture — they prove it was crowded."},
  model:"“It was the best day ever. First, my whole class sang to me at morning meeting. Then we had a treasure hunt in the backyard. Best of all, my cake was shaped like a rocket ship!”",
  starters:["For example, …","One time, …","Best of all, …"]},
 {skill:"Opinion + reasons",
  learn:"<p>An <b>opinion</b> is what you think or feel — nobody can prove it with a ruler! A strong opinion paragraph has three parts: <b>1)</b> Say your opinion clearly. <b>2)</b> Give reasons, using the word <i>because</i>. <b>3)</b> Say your opinion again at the end, in new words.</p><p>Opinion signal words: <i>I believe, the best, should, in my opinion.</i></p>",
  example:"Tiny example: “<b>I think every class should have a pet fish.</b> Fish are quiet, so they never disturb lessons. Watching them swim also calms everyone down. <b>That's why a class fish is a great idea.</b>” Opinion → reasons → opinion again.",
  guided:{q:"Which sentence is an OPINION?",opts:["Dogs have four legs.","Dogs are the friendliest pets of all.","Many families own dogs."],a:1,hint:"An opinion is a feeling or judgment — someone could disagree with it.",why:"“Friendliest” is a judgment, and someone could disagree. The other two sentences are facts that can be checked."},
  model:"“In my opinion, autumn is the best season. The cool air is perfect for playing outside. Leaf piles are the best playground ever. No season beats autumn!”",
  starters:["In my opinion, …","I believe ___ because …","That's why I think …"]},
 {skill:"Essays — introduction, body & conclusion",
  learn:"<p>An essay is like a sandwich! The <b>introduction</b> (the top bread) tells what the whole essay is about. The <b>body</b> (the filling) gives facts and details — one big idea in each paragraph. The <b>conclusion</b> (the bottom bread) wraps it up and reminds the reader of the main idea. It never adds brand-new facts.</p>",
  example:"Tiny example: Introduction — “Koalas look like teddy bears, but they are full of surprises.” Body — one paragraph about their pouches, one about sleeping 20 hours a day. Conclusion — “Cuddly, sleepy, and surprising — koalas are one of a kind!”",
  guided:{q:"What job does the CONCLUSION of an essay do?",opts:["It introduces a brand-new topic","It wraps up and restates the main idea","It repeats every fact word for word"],a:1,hint:"Think of the bottom slice of bread — it holds everything together at the end.",why:"A conclusion wraps up the essay and reminds the reader of the main idea. It never starts a new topic."},
  model:"Paragraph 1 — “___ is/are ___ .” Paragraph 2 — “One amazing thing is ___ . For example, ___ .” Paragraph 3 — “From ___ to ___ , ___ truly is/are ___ .”",
  starters:["___ is/are full of surprises.","One amazing fact is …","From ___ to ___ , …"]},
 {skill:"Stories — character, problem & ending",
  learn:"<p>Every story needs three things: a <b>character</b> (who it is about), a <b>problem</b> (something goes wrong, or something is wanted), and an <b>ending</b> (how the problem gets solved). Without a problem, there is no story — just a list of things that happened!</p><p>Strong stories also <b>show feelings</b>: instead of “He was scared,” write “His hands shook as he reached for the door.”</p>",
  example:"Tiny example: Character — Milo the mouse. Problem — Milo is too small to reach the cheese on the high shelf. Ending — Milo stacks books into stairs and reaches it all by himself!",
  guided:{q:"Mini-story: “Ava loved to sing, but on concert day she lost her voice. She sipped warm water and rested backstage, and by showtime her voice came back.” What is the PROBLEM?",opts:["Ava loved to sing","Ava lost her voice on concert day","Ava's voice came back"],a:1,hint:"The problem is the trouble the character must solve.",why:"Losing her voice is the trouble. Sipping warm water is her trying to fix it, and her voice returning is the ending."},
  model:"“Pip was the smallest fox in the forest, and nobody ever picked him for their team. But one stormy night, a tiny cry for help changed everything…” — character + problem + a hook that makes you keep reading!",
  starters:["___ was the ___ who …","One day, everything changed when …","At last, …"]},
 {skill:"Stronger writing — both sides & explaining",
  learn:"<p>Fourth-grade writing goes one step further. In an <b>opinion essay</b>, you name the <b>other side</b> and answer it: “Some may say…, but…” In an <b>information essay</b>, you don't just list facts — you <b>explain</b> them in your own words. And poets choose every word on purpose to build a <b>feeling (mood)</b>.</p><p>Whatever you write: introduce it, build the middle with details, and end strong.</p>",
  example:"Tiny example (answering the other side): “Some people say homework is boring. That may be true sometimes, but ten minutes of practice tonight makes tomorrow's lesson feel easy.”",
  guided:{q:"Which sentence ANSWERS the other side?",opts:["Everyone agrees with me.","Some say later bedtimes are bad, but rested kids actually learn more in the morning.","That is the end of my essay."],a:1,hint:"Look for “Some say…, but…” — it names the other side, then answers it.",why:"It names what the other side thinks, then gives a reason against it. Strong opinion writers argue fairly like this."},
  model:"Paragraph 1 — my opinion and why it matters. Paragraph 2 — two reasons, each with a detail. Paragraph 3 — the other side, my answer, and my opinion said again.",
  starters:["Some may say …, but …","This matters because …","In the end, …"]}
],
  vocab: [
 [[{w:"collar",m:"a band worn around an animal's neck"},{w:"poster",m:"a big sign with words or pictures on it"}],[{w:"fort",m:"a cozy hideout built from things at home"},{w:"flashlight",m:"a small light you carry in your hand"}],[{w:"windowsill",m:"the flat ledge at the bottom of a window"},{w:"measure",m:"to find out how big or tall something is"}],[{w:"proud",m:"feeling happy about something you did well"},{w:"teammate",m:"a person on the same team as you"}]],
 [[{w:"growled",m:"made a low, rumbling sound"},{w:"sniffed",m:"breathed in through the nose to smell something"}],[{w:"powdery",m:"soft and fine, like powder"},{w:"scooped",m:"picked up with a curved movement, like a spoon"}],[{w:"squeaky",m:"making a high, short sound"},{w:"flapped",m:"moved up and down quickly, like wings"}],[{w:"handful",m:"as much as one hand can hold"},{w:"amazing",m:"surprising and wonderful"}]],
 [[{w:"loyal",m:"always staying true to someone"},{w:"companion",m:"a friend who spends time with you"}],[{w:"cozy",m:"warm, soft, and comfortable"},{w:"suggest",m:"to offer an idea for someone to try"}],[{w:"floated",m:"rested on top of the water without sinking"},{w:"brave",m:"not letting fear stop you"}],[{w:"nectar",m:"the sweet liquid inside flowers"},{w:"pollen",m:"tiny yellow powder flowers make, which helps new plants grow"}]],
 [[{w:"crown",m:"a special hat worn by kings and queens — here, a paper one!"},{w:"treasure hunt",m:"a game where you follow clues to find hidden things"}],[{w:"oxygen",m:"the part of the air that people and animals need to breathe"},{w:"neighborhood",m:"the area around where you live"}],[{w:"flickered",m:"blinked on and off unsteadily"},{w:"memory",m:"something you remember from the past"}],[{w:"clever",m:"smart in a creative way"},{w:"materials",m:"the stuff things are made from"}]],
 [[{w:"however",m:"a word that means “but” — it shows a different idea is coming"},{w:"practice",m:"doing something again and again to get better at it"}],[{w:"crisp",m:"cool and fresh (for air)"},{w:"costume",m:"clothes worn to look like someone or something else"}],[{w:"argue",m:"to give reasons for different opinions"},{w:"curl up",m:"to tuck yourself into a small, cozy ball"}],[{w:"adventure",m:"an exciting journey or experience"},{w:"stronger",m:"having more power or skill than before"}]],
 [[{w:"trunk",m:"an elephant's long nose, used like a hand"},{w:"recognize",m:"to know someone or something when you see them again"}],[{w:"include",m:"to let someone join in"},{w:"secret",m:"something not many people know"}],[{w:"moat",m:"a ring of water dug around a castle"},{w:"shore",m:"the land right at the edge of the water"}],[{w:"borrow",m:"to take something and give it back later"},{w:"host",m:"to hold an event for guests"}]],
 [[{w:"stormy",m:"with strong wind, rain, or thunder"},{w:"gently",m:"in a soft, careful way"}],[{w:"whispered",m:"spoke in a very quiet voice"},{w:"exactly",m:"precisely — just the right thing, no different"}],[{w:"fluttery",m:"a nervous, wobbly feeling, like butterflies in your stomach"},{w:"finish line",m:"the line that marks the end of a race"}],[{w:"advice",m:"an idea someone gives you to help you decide what to do"},{w:"friendship",m:"the caring connection between friends"}]],
 [[{w:"weigh",m:"here it means to think carefully about both sides"},{w:"affect",m:"to change or influence something"}],[{w:"adaptation",m:"a special feature that helps a creature survive"},{w:"expedition",m:"a journey made to explore or discover"}],[{w:"mood",m:"the feeling a piece of writing gives the reader"},{w:"rhyme",m:"words that end with the same sound, like cat/hat"}],[{w:"release",m:"to let something go out"},{w:"depend",m:"to need something or someone in order to live or work"}]]
],
  placement: {
 passage:"<p>Lila found a tiny striped seed on the sidewalk on her way home from school. She tucked it into her pocket and showed it to her grandpa. \u201CThat looks like a sunflower seed,\u201D he said. \u201CLet\u2019s plant it and see.\u201D Lila filled a small pot with soil, poked a hole with her finger, and dropped the seed in. She watered it every morning before school.</p><p>For six days, nothing happened. On the seventh morning, a tiny green sprout curled out of the soil. Lila grinned and ran to tell Grandpa. By summer, the plant was taller than Lila, and a big yellow flower smiled at the sun. Lila learned that good things can take time to grow.</p>",
 qs:[
  {q:"What is this story mostly about?",opts:["A seed growing into a tall sunflower","How to build a garden fence","A trip to the flower shop"],a:0},
  {q:"Where did Lila find the seed?",opts:["In a flower shop","Under her pillow","On the sidewalk on her way home from school"],a:2},
  {q:"What did Lila do right after she planted the seed?",opts:["She watered it every morning before school","She picked the big yellow flower","She gave the pot to a friend"],a:0},
  {q:"How did Lila most likely feel when she saw the tiny green sprout?",opts:["Bored","Excited and proud","Angry"],a:1}
 ],
 prompt:"Write 2–3 sentences about a plant, animal, or garden you would like to grow or care for. What is it, and why did you pick it?"
}
};
