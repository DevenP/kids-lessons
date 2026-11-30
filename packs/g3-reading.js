/* ============================================================
   CONTENT PACK: g3-reading  (Grade 3 · Reading & Writing)
   Pure lesson data for the Lessons engine (index.html).
   - levels:    8 levels x 6 sets (passage, questions, writing prompt)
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
   prompt:"Write 2 complete sentences about a sport or game you like and what makes you feel proud when you play it."},
  {name:"The New Library Book",passage:"<p>Emma picked a new book from the library shelf. The book was about a brave little boat. She read the first page at her desk. Then she read the next page, and the next. When the bell rang, Emma smiled. She could not wait to read more tomorrow.</p>",qs:[
    {q:"Where did Emma get the book?",opts:["From the library shelf","From her teacher's desk","From a friend"],a:0},
    {q:"What was the book about?",opts:["A tall mountain","A funny cat","A brave little boat"],a:2},
    {q:"What did Emma want to do tomorrow?",opts:["Read a different book","Read more of the book","Draw a picture"],a:1},
    {q:"How did Emma feel about the book?",opts:["She loved it and wanted to keep reading","She thought it was boring","She was scared of it"],a:0}],
   prompt:"Write 2 complete sentences about a book you like or a book you want to read. Start each sentence with a capital letter and end it with a period."},
  {name:"Kabir and the Kite",passage:"<p>Kabir got a red kite for his birthday. He took it to the park on a windy day. The kite went up, up, up into the sky. It danced over the trees. Kabir held the string tight and laughed. It was the best birthday gift ever.</p>",qs:[
    {q:"What did Kabir get for his birthday?",opts:["A red kite","A blue ball","A new bike"],a:0},
    {q:"Where did Kabir take the kite?",opts:["To school","To the beach","To the park"],a:2},
    {q:"How did Kabir feel at the park?",opts:["Tired","Happy","Scared"],a:1},
    {q:"Where did the kite fly?",opts:["Over the trees","Into a cave","Under the water"],a:0}],
   prompt:"Write 2 complete sentences about a gift you loved or a windy day you remember. Remember: capital letter first, period last!"}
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
   prompt:"Write 3 sentences about making or eating your favorite food. Use the words first, then, and last to put your sentences in order."},
  {name:"The Sleepy Kitten",passage:"<p>The tiny gray kitten curled up in the sunny corner of the porch. Her soft fur rose and fell as she breathed slowly. A warm breeze ruffled her little ears, but she did not wake. She dreamed of chasing a bright red ball across the green grass.</p>",qs:[
    {q:"What color was the kitten?",opts:["Black","Gray","White"],a:1},
    {q:"Where did the kitten sleep?",opts:["In the sunny corner of the porch","Under the bed","In a box"],a:0},
    {q:"What did the kitten dream of chasing?",opts:["A mouse","A butterfly","A bright red ball"],a:2},
    {q:"Which word tells how the kitten's fur FELT?",opts:["Soft","Gray","Tiny"],a:0}],
   prompt:"Write 3 sentences about a sleepy animal (real or pretend). Use at least 3 describing words that tell how it looks or feels."},
  {name:"Maya's Rain Boots",passage:"<p>Maya pulled on her shiny yellow rain boots and her big purple coat. Outside, fat raindrops splashed into sparkling puddles. She stomped through the deepest puddle on the sidewalk and giggled as the cool water sprayed up. Rainy days were perfect for splashing.</p>",qs:[
    {q:"What color were Maya's rain boots?",opts:["Purple","Yellow","Red"],a:1},
    {q:"What did Maya stomp through?",opts:["The deepest puddle on the sidewalk","A pile of dry leaves","A sand pile"],a:0},
    {q:"How did the water feel?",opts:["Warm","Dry","Cool"],a:2},
    {q:"Which word describes Maya's coat?",opts:["Big","Shiny","Yellow"],a:0}],
   prompt:"Write 3 sentences describing a rainy day. Use words that tell how things look, sound, or feel."}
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
   prompt:"Write a paragraph (4 sentences) about a hardworking animal or insect. Give at least 2 facts that support your topic sentence."},
  {name:"Why Recess Matters",passage:"<p>Recess is an important part of the school day. Running and playing outside gives our bodies strong exercise. Playing games with classmates also teaches us to share, take turns, and solve small problems together. After recess, students return to class with fresh energy and can focus better on their work.</p>",qs:[
    {q:"What is the main idea of this paragraph?",opts:["Recess is an important part of the school day","Games are hard to learn","Students like running"],a:0},
    {q:"Which detail supports the main idea?",opts:["Recess is after lunch","Playing outside gives our bodies strong exercise","Class starts in the morning"],a:1},
    {q:"What happens after recess, according to the paragraph?",opts:["Students go home","Students eat lunch","Students can focus better on their work"],a:2},
    {q:"Which sentence is a DETAIL, not the main idea?",opts:["Recess is an important part of the school day","Playing games teaches us to share and take turns","Recess is a part of the day"],a:1}],
   prompt:"Write a paragraph (4 sentences) about a part of the school day you think is important. Start with a topic sentence, then give details that prove it."},
  {name:"The School Garden",passage:"<p>Our school garden is a busy and colorful place. In the spring, students plant tomato seeds and sunflower seeds in neat rows. Every week, a different class waters the garden and pulls out weeds. By fall, we pick ripe tomatoes and measure sunflowers that tower over our heads. The garden teaches us how food grows.</p>",qs:[
    {q:"What is the topic sentence of this paragraph?",opts:["Our school garden is a busy and colorful place.","Students plant seeds in spring.","Sunflowers tower over our heads."],a:0},
    {q:"Who waters the garden?",opts:["The principal","A different class each week","Only teachers"],a:1},
    {q:"What do students pick by fall?",opts:["Flowers","Apples","Ripe tomatoes"],a:2},
    {q:"Which detail supports the topic sentence?",opts:["Students plant seeds in neat rows in spring","School starts in the fall","Gardens are outdoors"],a:0}],
   prompt:"Write a paragraph (4 sentences) about a garden, park, or outdoor place you know. Start with a topic sentence, then add details that stick to that idea."}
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
   prompt:"Write a paragraph (5 sentences) about an invention you would like to create. Explain the problem it solves and how it works."},
  {name:"The Lemonade Stand",passage:"<p>Setting up our lemonade stand was the most fun project of the summer. First, Noah painted a bright sign that said LEMONADE 25 CENTS in big yellow letters. Then we squeezed two dozen lemons and stirred in just enough sugar. Our neighbor Mrs. Chen bought the very first cup and said it was the best she had ever tasted. By the end of the day, our jar held six dollars and our pitcher was empty!</p>",qs:[
    {q:"Which detail is an EXAMPLE that supports \u201Cmost fun project of the summer\u201D?",opts:["Noah painted a bright sign in big yellow letters","It happened in summer","The stand was outside"],a:0},
    {q:"Who bought the very first cup?",opts:["Noah","Mrs. Chen","A classmate"],a:1},
    {q:"How much money was in the jar at the end of the day?",opts:["Two dollars","Twenty-five cents","Six dollars"],a:2},
    {q:"How do you know the lemonade stand was a success?",opts:["The jar held six dollars and the pitcher was empty","It was a hot day","Noah painted a sign"],a:0}],
   prompt:"Write a paragraph (5 sentences) about a project or sale you ran or helped with (or one you would like to try). Include at least 3 details that show what happened."},
  {name:"A Trip to the Fire Station",passage:"<p>Our visit to the fire station was a day I will never forget. Firefighter Rosa showed us the tall red engine and let us hold the heavy hose. In the kitchen, we saw where the firefighters cook their meals between calls. The best moment came when the alarm bell rang for a drill and everyone slid down the shiny pole in seconds. I left wanting to be a firefighter when I grow up.</p>",qs:[
    {q:"What did Firefighter Rosa let the students hold?",opts:["The heavy hose","A ladder","The alarm bell"],a:0},
    {q:"Which detail helps the reader PICTURE the visit?",opts:["Fire stations are important","Everyone slid down the shiny pole in seconds","The visit was on a weekday"],a:1},
    {q:"How did the writer feel at the end?",opts:["Tired","Ready to leave","Inspired to be a firefighter"],a:2},
    {q:"What is the main idea of the paragraph?",opts:["Fire stations have kitchens","The fire station visit was an unforgettable day","Alarms are loud"],a:1}],
   prompt:"Write a paragraph (5 sentences) about a place you visited on a trip or tour. Use details that help the reader picture what you saw and did."}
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
   prompt:"Write an opinion paragraph (5 sentences) about something kids should do every day. Give 2 reasons why."},
  {name:"Should Every Class Plant a Garden?",passage:"<p>I believe every class should plant a small garden. Gardening teaches science in a way no worksheet can, because students watch real seeds sprout and grow. It also teaches patience and teamwork, since plants need care every single week. Some people worry a garden takes too much class time, but just ten minutes a week is enough. A class garden turns students into scientists and caretakers at the same time.</p>",qs:[
    {q:"What is the writer's opinion?",opts:["Every class should plant a small garden","Gardens are too much work","Science worksheets are best"],a:0},
    {q:"Which is one reason the writer gives?",opts:["Gardens smell nice","Students watch real seeds sprout and grow","Teachers like gardens"],a:1},
    {q:"How does the writer answer the other side?",opts:["By saying gardens are pretty","By ignoring it","By saying ten minutes a week is enough"],a:2},
    {q:"Which words signal that this is an OPINION paragraph?",opts:["I believe","Real seeds","Every week"],a:0}],
   prompt:"Write an opinion paragraph (5 sentences). Pick a side: Should every class plant a garden? State your opinion in sentence 1, give 2 reasons, and end by restating your opinion."},
  {name:"Bikes Are Best",passage:"<p>In my opinion, a bicycle is the best way for kids to get around the neighborhood. Riding a bike is great exercise, and it costs nothing but energy. Bikes never get stuck in traffic, and parking one takes almost no space at all. Cars are faster for long trips, but for short trips to the park or a friend's house, nothing beats a bike.</p>",qs:[
    {q:"What is the writer's opinion?",opts:["A bicycle is the best way for kids to get around the neighborhood","Cars are the best way to travel","Walking is fastest"],a:0},
    {q:"Which reason supports the opinion?",opts:["Bikes come in many colors","Riding a bike is great exercise and costs nothing","Parks are fun"],a:1},
    {q:"When does the writer admit cars are better?",opts:["Never","For short trips","For long trips"],a:2},
    {q:"Which sentence restates the opinion at the end?",opts:["Cars are faster for long trips","Parking a bike takes almost no space","For short trips, nothing beats a bike"],a:2}],
   prompt:"Write an opinion paragraph (5 sentences) about the best way to get somewhere (bike, bus, walking, car\u2026). Give at least 2 reasons for your choice."}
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
   prompt:"Write a 3-paragraph essay about a place that matters to you or your town. Introduce it, give 2 reasons it matters, and finish with a strong closing sentence."},
  {name:"All About Sea Turtles",passage:"<p>Sea turtles are ancient ocean travelers that have swum the seas since the time of the dinosaurs.</p><p>A sea turtle's shell is part of its skeleton, so it can never crawl out of it like a cartoon turtle. Its flippers work like paddles, and some sea turtles migrate thousands of miles across the ocean, returning to the very beach where they hatched to lay their own eggs.</p><p>Sea turtles face dangers they never used to. Plastic bags floating in the water look like jellyfish \u2014 a favorite turtle food \u2014 and turtles can get sick eating them. Many people now protect turtle beaches and keep them dark at night so baby turtles can find the sea.</p><p>From their dinosaur days to their amazing journeys, sea turtles are some of the ocean's greatest travelers.</p>",qs:[
    {q:"What is the FIRST paragraph (introduction) mostly about?",opts:["Sea turtles are ancient ocean travelers","How shells work","Plastic in the ocean"],a:0},
    {q:"Why do sea turtles return to the beach where they hatched?",opts:["To find food","To lay their own eggs","To sleep"],a:1},
    {q:"What does the LAST paragraph do?",opts:["Introduces a new animal","Tells a joke","Wraps up the essay (conclusion)"],a:2},
    {q:"Which paragraph explains a DANGER sea turtles face?",opts:["Paragraph 1","Paragraph 3","Paragraph 4"],a:1}],
   prompt:"Write a short essay of 3 paragraphs about an ocean animal. Paragraph 1: introduce it. Paragraph 2: one amazing fact, explained. Paragraph 3: wrap it up."},
  {name:"Our Trip to the Mountains",passage:"<p>Last October, my family drove to the mountains, and the trip surprised us in the best ways.</p><p>On the first morning, we hiked a trail that climbed past a waterfall and through trees turning red and gold. Eli counted seven different kinds of birds before lunch. At the top, the whole valley spread out below us like a patchwork quilt.</p><p>That night, we stayed in a small cabin and cooked soup on a wood stove. With no city lights nearby, the sky filled with more stars than I had ever seen. I found the Big Dipper and made a wish on a shooting star.</p><p>Roads take us home, but trips like this stay with us. I still keep the smooth gray stone I found by the waterfall on my windowsill.</p>",qs:[
    {q:"What did Eli count before lunch?",opts:["Seven kinds of birds","Seven waterfalls","Seven stars"],a:0},
    {q:"Why were there so many stars visible at the cabin?",opts:["It was a holiday","There were no city lights nearby","The sky was cloudy"],a:1},
    {q:"Where does the writer keep the stone from the trip?",opts:["In a pocket","On a desk","On the windowsill"],a:2},
    {q:"What is the essay's main idea?",opts:["Mountains have waterfalls","The mountain trip surprised the family in the best ways","Cabins have wood stoves"],a:1}],
   prompt:"Write a 3-paragraph essay about a trip or special day. Paragraph 1: where and when. Paragraph 2: what happened. Paragraph 3: how it ended and how you felt."}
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
   prompt:"Write a short story (6+ sentences) where an animal, tree, or object talks to you. What does it say, and what do you do?"},
  {name:"The Clock That Ran Backwards",passage:"<p>Eli's grandfather had an old clock that had not worked in years. One rainy afternoon, Eli wound it carefully \u2014 and the hands began to spin backwards! With every tick, the room seemed to grow younger: the rug's colors brightened, and Grandpa's gray hair darkened at the edges. \u201CStop it before we reach last Tuesday!\u201D Grandpa laughed, but his eyes twinkled. Eli unwound the clock just in time. The hands stopped, the room settled, and Grandpa winked. \u201CSome things,\u201D he said, \u201Care more fun as a mystery.\u201D</p>",qs:[
    {q:"What strange thing happened when Eli wound the clock?",opts:["It rang loudly","Its hands spun backwards","It fell off the wall"],a:1},
    {q:"What changed in the room as the clock ran backwards?",opts:["Nothing changed","The lights flickered","The rug's colors brightened and Grandpa's hair darkened"],a:2},
    {q:"How did Grandpa feel about the clock?",opts:["Amused \u2014 he liked the mystery","Angry","Frightened"],a:0},
    {q:"How does the story end?",opts:["The clock breaks","Eli unwound the clock and Grandpa kept it a mystery","Grandpa throws the clock away"],a:1}],
   prompt:"Write a short story (6+ sentences) about an ordinary object that does something impossible. Give your character a name, a problem or surprise, and an ending."},
  {name:"Ruby and the River Stone",passage:"<p>Ruby collected smooth stones from the riverbank, but she always threw back the plain gray ones. One morning she found a stone with a white stripe that seemed to glow in the sun. She slipped it into her pocket for luck. That afternoon, Ruby's little brother lost his favorite marble in the tall grass, and everyone searched until their knees ached. Ruby held the striped stone, took a slow breath, and looked one more time \u2014 there it was, glinting by the fence! \u201CMaybe the stone is lucky,\u201D she said, \u201Cor maybe it just helps me slow down and look.\u201D Either way, she kept it.</p>",qs:[
    {q:"What did Ruby usually do with plain gray stones?",opts:["Kept them all","Threw them back","Painted them"],a:1},
    {q:"What was lost in the tall grass?",opts:["A shoe","Ruby's stone","Her brother's favorite marble"],a:2},
    {q:"What lesson does Ruby suggest at the end?",opts:["Slowing down and looking carefully helps","Stones are magic","Luck is everything"],a:0},
    {q:"What was Ruby's problem in the story?",opts:["She lost her stone","Her brother lost his marble and everyone searched","The river was too cold"],a:1}],
   prompt:"Write a short story (6+ sentences) about a character who finds something small that turns out to matter. Show the problem, how it is solved, and what the character learns."}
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
   prompt:"Write a 3-paragraph \u201Chow it works\u201D essay explaining a process (how rain forms, how bread is made, how a bicycle works…). Introduce it, explain the steps in order, and end with why it matters."},
  {name:"How the Water Cycle Works",passage:"<p>Every drop of water on Earth is a traveler on an endless journey called the water cycle. The water in your glass today may once have fallen as rain on a dinosaur.</p><p>The journey begins with evaporation. Heat from the sun turns water from oceans, lakes, and puddles into an invisible gas that rises into the air. High above the ground, the gas cools and condenses \u2014 it changes back into tiny liquid droplets that gather into clouds.</p><p>When the droplets grow too heavy, they fall as precipitation: rain, snow, or hail. Some soaks into the ground, some runs into streams and rivers, and nearly all of it eventually reaches the sea, where the sun lifts it skyward again.</p><p>Understanding the water cycle explains everything from tomorrow's weather to why wells run dry. It is the planet's way of recycling its most precious resource, one drop at a time.</p>",qs:[
    {q:"What is evaporation?",opts:["Water falling as rain","Sun heat turning water into an invisible gas that rises","Droplets forming clouds"],a:1},
    {q:"What happens during condensation in the passage?",opts:["The gas cools and changes back into tiny liquid droplets","Water soaks into the ground","The sun heats the ocean"],a:0},
    {q:"What does \u201Cprecipitation\u201D mean in this passage?",opts:["Clouds gathering","Water soaking into soil","Rain, snow, or hail falling from clouds"],a:2},
    {q:"What is the main idea of the whole passage?",opts:["Rain is interesting","The water cycle recycles Earth's water endlessly, one drop at a time","Clouds are made of droplets"],a:1}],
   prompt:"Write a 3-paragraph \u201Chow it works\u201D essay explaining a process (how the water cycle works, how a seed becomes a plant, how echoes happen\u2026). Introduce it, explain the steps in order, and end with why it matters."},
  {name:"Should Every Kid Learn an Instrument?",passage:"<p>Learning a musical instrument is often called a gift, but is it one every child should be required to receive? The question deserves a look at both sides.</p><p>Supporters point to strong evidence. Practicing an instrument trains memory and patience, and studies link music lessons to better focus in school. Playing in a band or orchestra also teaches teamwork \u2014 every part matters, and everyone must listen to everyone else.</p><p>Critics answer that lessons cost money and time that families may not have, and that forcing a child to practice can turn music into a chore they grow to dislike. They argue children should choose their own passions.</p><p>Both sides agree music is valuable. The fairest conclusion may be this: every child should get the chance to try an instrument, but the choice to continue should be theirs.</p>",qs:[
    {q:"Which reason do SUPPORTERS give?",opts:["Lessons cost too much","Music lessons can build memory, patience, and focus","Children dislike practice"],a:1},
    {q:"What is the critics' main worry?",opts:["Instruments are too loud","Bands are too big","Forcing practice can make kids dislike music, and lessons cost money and time"],a:2},
    {q:"What conclusion does the writer reach?",opts:["Every child should get the chance to try, but continuing should be their choice","Every child must take lessons forever","No child should take lessons"],a:0},
    {q:"Which paragraph presents the OTHER side?",opts:["Paragraph 1","Paragraph 2","Paragraph 3"],a:2}],
   prompt:"Write a 3-paragraph opinion essay about something every kid should (or should not) have to do. Paragraph 1: your opinion. Paragraph 2: reasons for both sides. Paragraph 3: your fair conclusion."}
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
 [[{w:"collar",m:"a band worn around an animal's neck"},{w:"poster",m:"a big sign with words or pictures on it"}],[{w:"fort",m:"a cozy hideout built from things at home"},{w:"flashlight",m:"a small light you carry in your hand"}],[{w:"windowsill",m:"the flat ledge at the bottom of a window"},{w:"measure",m:"to find out how big or tall something is"}],[{w:"proud",m:"feeling happy about something you did well"},{w:"teammate",m:"a person on the same team as you"}],[{w:"shelf",m:"a flat board where books are kept"},{w:"brave",m:"not afraid to try something hard"}],[{w:"windy",m:"with lots of moving air"},{w:"tight",m:"held firmly, not loose"}]],
 [[{w:"growled",m:"made a low, rumbling sound"},{w:"sniffed",m:"breathed in through the nose to smell something"}],[{w:"powdery",m:"soft and fine, like powder"},{w:"scooped",m:"picked up with a curved movement, like a spoon"}],[{w:"squeaky",m:"making a high, short sound"},{w:"flapped",m:"moved up and down quickly, like wings"}],[{w:"handful",m:"as much as one hand can hold"},{w:"amazing",m:"surprising and wonderful"}],[{w:"curled",m:"tucked into a round shape"},{w:"ruffled",m:"moved or messed up a little, like by wind"}],[{w:"shiny",m:"bright and reflecting light"},{w:"stomped",m:"stepped down hard with your foot"}]],
 [[{w:"loyal",m:"always staying true to someone"},{w:"companion",m:"a friend who spends time with you"}],[{w:"cozy",m:"warm, soft, and comfortable"},{w:"suggest",m:"to offer an idea for someone to try"}],[{w:"floated",m:"rested on top of the water without sinking"},{w:"brave",m:"not letting fear stop you"}],[{w:"nectar",m:"the sweet liquid inside flowers"},{w:"pollen",m:"tiny yellow powder flowers make, which helps new plants grow"}],[{w:"exercise",m:"moving your body to stay strong and healthy"},{w:"focus",m:"to pay close attention to one thing"}],[{w:"ripe",m:"fully grown and ready to eat"},{w:"tower",m:"here it means to stand very tall over something"}]],
 [[{w:"crown",m:"a special hat worn by kings and queens — here, a paper one!"},{w:"treasure hunt",m:"a game where you follow clues to find hidden things"}],[{w:"oxygen",m:"the part of the air that people and animals need to breathe"},{w:"neighborhood",m:"the area around where you live"}],[{w:"flickered",m:"blinked on and off unsteadily"},{w:"memory",m:"something you remember from the past"}],[{w:"clever",m:"smart in a creative way"},{w:"materials",m:"the stuff things are made from"}],[{w:"squeezed",m:"pressed hard to get juice out"},{w:"pitcher",m:"a tall container used for pouring drinks"}],[{w:"drill",m:"a practice run for a real emergency"},{w:"hose",m:"a long tube that carries water"}]],
 [[{w:"however",m:"a word that means “but” — it shows a different idea is coming"},{w:"practice",m:"doing something again and again to get better at it"}],[{w:"crisp",m:"cool and fresh (for air)"},{w:"costume",m:"clothes worn to look like someone or something else"}],[{w:"argue",m:"to give reasons for different opinions"},{w:"curl up",m:"to tuck yourself into a small, cozy ball"}],[{w:"adventure",m:"an exciting journey or experience"},{w:"stronger",m:"having more power or skill than before"}],[{w:"sprout",m:"to start to grow out of a seed"},{w:"caretaker",m:"a person who looks after something or someone"}],[{w:"energy",m:"the power your body uses to move and work"},{w:"traffic",m:"many cars moving (or stuck) on a road"}]],
 [[{w:"trunk",m:"an elephant's long nose, used like a hand"},{w:"recognize",m:"to know someone or something when you see them again"}],[{w:"include",m:"to let someone join in"},{w:"secret",m:"something not many people know"}],[{w:"moat",m:"a ring of water dug around a castle"},{w:"shore",m:"the land right at the edge of the water"}],[{w:"borrow",m:"to take something and give it back later"},{w:"host",m:"to hold an event for guests"}],[{w:"migrate",m:"to travel a long way to live in a new place for a while"},{w:"hatch",m:"to break out of an egg"}],[{w:"patchwork",m:"made of many different pieces joined together"},{w:"valley",m:"low land between hills or mountains"}]],
 [[{w:"stormy",m:"with strong wind, rain, or thunder"},{w:"gently",m:"in a soft, careful way"}],[{w:"whispered",m:"spoke in a very quiet voice"},{w:"exactly",m:"precisely — just the right thing, no different"}],[{w:"fluttery",m:"a nervous, wobbly feeling, like butterflies in your stomach"},{w:"finish line",m:"the line that marks the end of a race"}],[{w:"advice",m:"an idea someone gives you to help you decide what to do"},{w:"friendship",m:"the caring connection between friends"}],[{w:"wound",m:"here it means turned a key to make a clock run"},{w:"twinkled",m:"sparkled with a happy light"}],[{w:"glinting",m:"flashing with a small, bright light"},{w:"stripe",m:"a long, thin band of a different color"}]],
 [[{w:"weigh",m:"here it means to think carefully about both sides"},{w:"affect",m:"to change or influence something"}],[{w:"adaptation",m:"a special feature that helps a creature survive"},{w:"expedition",m:"a journey made to explore or discover"}],[{w:"mood",m:"the feeling a piece of writing gives the reader"},{w:"rhyme",m:"words that end with the same sound, like cat/hat"}],[{w:"release",m:"to let something go out"},{w:"depend",m:"to need something or someone in order to live or work"}],[{w:"evaporation",m:"when a liquid slowly turns into a gas and rises into the air"},{w:"condense",m:"to change from a gas back into tiny liquid drops"}],[{w:"evidence",m:"facts that show something is true"},{w:"critic",m:"here it means a person who argues against an idea"}]]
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
