/* ============================================================
   CONTENT PACK: g3-math  (Grade 3 · Math)
   Pure lesson data for the Lessons engine (index.html).
   - levels:    8 levels; each level generates its 10-problem sets
   - teach:     one Learn First teaching pack per level
   - placement: the 12 math placement-check questions (Levels 1-3 bands)
   Data shapes are exactly what the engine has always consumed.
   To add a grade, copy this file, change the pack id + content,
   and register the new pack in the kid config in index.html.
   ============================================================ */
window.PACK_G3_MATH = {
  id: "g3-math",
  subject: "math",
  levels: [
 {title:"Place Value, Add & Subtract",sub:"Numbers to 1,000 · carrying & borrowing",gen:function(r){
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var n=ri(r,112,987);
       var digs=String(n).split(""),pos=ri(r,0,2),shown=digs.map(function(x,k){return k===pos?"<u>"+x+"</u>":x;}).join("");
       var val=parseInt(digs[pos],10)*Math.pow(10,2-pos);
       qs.push(qNum("In the number "+shown+", what is the value of the underlined digit?",val));}
     else if(t===1){var a=ri(r,145,789),b=ri(r,112,398);qs.push(qNum(a+" + "+b+" = ?",a+b));}
     else if(t===2){var a2=ri(r,302,905),b2=ri(r,118,289);qs.push(qNum(a2+" − "+b2+" = ?",a2-b2));}
     else if(t===3){var base=ri(r,21,89)*10,extra=ri(r,1,9),num=base+extra,add=ri(r,15,95);qs.push(qNum("Round "+num+" to the nearest ten. Then add "+add+". What do you get?",Math.round(num/10)*10+add));}
     else{var x=ri(r,230,640),y=ri(r,120,310);qs.push(qNum("{name} has "+x+" stickers. {She} gives "+y+" to {her} friend. How many stickers does {she} have left?",x-y));}
   }return qs;}},
 {title:"Multiplication",sub:"Times tables · 2s through 9s and beyond",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var a,b;
     if(i<7){a=ri(r,2,9);b=ri(r,3,9);}
     else{a=ri(r,11,19);b=ri(r,3,6);}
     qs.push(qNum(a+" × "+b+" = ?",a*b));}return qs;}},
 {title:"Division",sub:"Sharing fairly · division facts",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var b=ri(r,2,9),ans=ri(r,2,9);
     if(i===8){var per=ri(r,4,10),tot=per*6;qs.push(qNum(tot+" cookies are shared equally into 6 boxes. How many cookies are in each box?",per));}
     else if(i===9){var t2=ri(r,30,90);qs.push(qNum("A teacher puts "+t2+" pencils into groups of 10. How many full groups can she make?",Math.floor(t2/10)));}
     else qs.push(qNum((b*ans)+" ÷ "+b+" = ?",ans));}return qs;}},
 {title:"Multi-Digit & Long Division",sub:"Bigger multiplication · long division steps",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var t=i%4;
     if(t===0){var a=ri(r,23,89),b=ri(r,3,9);qs.push(qNum(a+" × "+b+" = ?",a*b));}
     else if(t===1){var d=ri(r,3,9),an=ri(r,12,29);qs.push(qNum((d*an)+" ÷ "+d+" = ?",an));}
     else if(t===2){var a2=ri(r,120,480),b2=ri(r,2,5);qs.push(qNum(a2+" × "+b2+" = ?",a2*b2));}
     else{var d2=ri(r,4,8),an2=ri(r,21,48);qs.push(qNum((d2*an2)+" ÷ "+d2+" = ? (long division)",an2));}
   }return qs;}},
 {title:"Fractions",sub:"Parts of a whole · comparing & adding fractions",gen:function(r){
   var dens=[2,3,4,6,8],qs=[],i;
   function fracStr(n,d){return n+"/"+d;}
   for(i=0;i<10;i++){var t=i%4,d=pick(r,dens);
     if(t===0){var n=ri(r,1,d-1);qs.push({q:"Write the fraction: "+n+" out of "+d+" equal parts are shaded. (Type it like 3/4)",a:fracStr(n,d)});}
     else if(t===1){var d2=pick(r,[4,6,8]),k=ri(r,2,3);qs.push({q:"Which fraction is equal to 1/2? Type the number of your answer: 1) "+fracStr(d2/2,d2)+" &nbsp; 2) "+fracStr(1,d2)+" &nbsp; 3) "+fracStr(d2-1,d2),a:"1"});}
     else if(t===2){var n1=ri(r,1,4),n2=ri(r,1,5-n1>0?5-n1:1);var dd=pick(r,[5,6,8]);qs.push({q:n1+"/"+dd+" + "+n2+"/"+dd+" = ? (Type it like 4/5)",a:fracStr(n1+n2,dd)});}
     else{var dd2=pick(r,[3,4,6]);qs.push({q:"Which is bigger? Type the number: 1) 1/"+dd2+" &nbsp; 2) "+(dd2-1)+"/"+dd2,a:"2"});}
   }return qs;}},
 {title:"Decimals & Money",sub:"Tenths & hundredths · dollars and cents",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var t=i%4;
     if(t===0){var d1=ri(r,1,9),c1=ri(r,10,95),d2=ri(r,1,8),c2=ri(r,10,90);var tot=(d1*100+c1)+(d2*100+c2);qs.push(qNum("{name} buys a book for $"+d1+"."+(c1<10?"0":"")+c1+" and a snack for $"+d2+"."+(c2<10?"0":"")+c2+". How much does {she} spend in all? (Type dollars like 7.45)",Math.round(tot)/100,"$"));}
     else if(t===1){var a=(ri(r,11,89))/10;qs.push(qNum("Write "+a.toFixed(1)+" as a fraction over 10. (Type it like 7/10)",String(Math.round(a*10))+"/10"));}
     else if(t===2){var q1=ri(r,1,7),dime=ri(r,1,9),nick=ri(r,0,4);var cents=q1*25+dime*10+nick*5;qs.push(qNum("{name} has "+q1+" quarters, "+dime+" dimes, and "+nick+" nickels. How many cents does {she} have?",cents,"cents"));}
     else{var big=(ri(r,30,95))/10,small=(ri(r,11,29))/10;qs.push(qNum("Which decimal is bigger? Type the number: 1) "+big.toFixed(1)+" &nbsp; 2) "+small.toFixed(1),big>small?"1":"2"));}
   }return qs;}},
 {title:"Measurement & Geometry",sub:"Perimeter, area, inches & feet · shapes and angles",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var t=i%5;
     if(t===0){var l=ri(r,4,12),w=ri(r,3,9);qs.push(qNum("A rectangle is "+l+" cm long and "+w+" cm wide. What is its perimeter?",2*(l+w),"cm"));}
     else if(t===1){var s=ri(r,3,11);qs.push(qNum("A square garden has sides of "+s+" feet. What is its area?",s*s,"sq ft"));}
     else if(t===2){var f=ri(r,2,7);qs.push(qNum("How many inches are in "+f+" feet?",f*12,"inches"));}
     else if(t===3){qs.push(qNum("How many sides does a hexagon have?",6));}
     else{var l2=ri(r,5,14),w2=ri(r,2,8);qs.push(qNum("A rug is "+l2+" feet long and "+w2+" feet wide. What is its area?",l2*w2,"sq ft"));}
   }return qs;}},
 {title:"4th Grade Bridge",sub:"A sneak peek · multi-step challenges",gen:function(r){
   var qs=[],i;for(i=0;i<10;i++){var t=i%5;
     if(t===0){var a=ri(r,34,98),b=ri(r,4,9),c=ri(r,15,60);qs.push(qNum(a+" × "+b+" − "+c+" = ?",a*b-c));}
     else if(t===1){var d=ri(r,4,9),an=ri(r,15,40),rem=ri(r,1,d-1);qs.push(qNum((d*an+rem)+" ÷ "+d+" has what remainder?",rem));}
     else if(t===2){var n=ri(r,3,9);qs.push(qNum("Write "+n+"/10 as a decimal. (Type it like 0.7)",n/10));}
     else if(t===3){var x=ri(r,120,300),y=ri(r,45,99);qs.push(qNum("A school needs "+x+" chairs. They already have "+y+". Each new box holds 10 chairs. How many full boxes do they still need to order? (Round up!)",Math.ceil((x-y)/10)));}
     else{var p=ri(r,6,12),e=ri(r,3,8);qs.push(qNum(p+" friends each collect "+e+" seashells, then find 5 more together. How many seashells in all?",p*e+5));}
   }return qs;}}
],
  teach: [
 {skill:"Place value, carrying & borrowing",
  learn:"<p>Every digit in a number has a <b>place</b>, and its place tells you its <b>value</b>. Look at <b>3,472</b>:</p><div class='visual'><div class='pvchart'><div class='cell'><span>Thousands</span><b>3</b><small>= 3,000</small></div><div class='cell'><span>Hundreds</span><b>4</b><small>= 400</small></div><div class='cell'><span>Tens</span><b>7</b><small>= 70</small></div><div class='cell'><span>Ones</span><b>2</b><small>= 2</small></div></div></div><p>When you <b>add</b>, line up the ones. If a column makes 10 or more, <b>carry</b> the extra ten to the next column. When you <b>subtract</b> and the top digit is too small, <b>borrow</b> ten from the column next door.</p>",
  examples:[
   {problem:"348 + 275 = ?",steps:[["Ones: 8 + 5 = 13. Write 3, carry 1 ten.","13 ones is really 1 ten and 3 ones."],["Tens: 4 + 7 = 11, plus the carried 1 makes 12. Write 2, carry 1 hundred.","Never forget the little number you carried!"],["Hundreds: 3 + 2 = 5, plus the carried 1 makes 6.","Now every column is finished."],["Answer: 623","348 + 275 = 623 ✓"]]},
   {problem:"In 5,639, what is the value of the digit 6?",steps:[["Find the 6 — it sits in the hundreds place.","From the right: ones, tens, hundreds, thousands."],["6 hundreds = 6 × 100 = 600.","A digit's value is the digit times its place."],["Answer: 600","Not just 6 — six hundred!"]]}],
  guided:{q:"In the number 2,846, what is the value of the digit 8?",a:800,unit:"",hint:"The 8 is in the hundreds place, so its value is 8 × 100."}},
 {skill:"Multiplication is equal groups",
  learn:"<p><b>Multiplication is a fast way to add equal groups.</b> 4 × 6 means 4 groups of 6. Picture it as an array:</p><div class='visual'><p style='font-size:1.15rem;letter-spacing:.35em;color:var(--sun);margin:0;line-height:1.6'>● ● ● ● ● ●<br>● ● ● ● ● ●<br>● ● ● ● ● ●<br>● ● ● ● ● ●</p><p style='margin:6px 0 0'><b>4 rows of 6 dots = 24 dots.</b> You can skip-count them: 6, 12, 18, 24.</p></div><p>Trick for tricky facts: <b>split one number</b>. 7 × 6 is 5 × 6 plus 2 × 6 — that's 30 + 12 = 42!</p>",
  examples:[
   {problem:"6 × 7 = ?",steps:[["Split the 7 into 5 + 2.","Smaller facts are easier to remember."],["6 × 5 = 30 and 6 × 2 = 12.","Use facts you already know well."],["30 + 12 = 42.","Put the two parts back together."],["Answer: 42","6 × 7 = 42 ✓"]]},
   {problem:"13 × 4 = ?",steps:[["Split 13 into 10 + 3.","Teen numbers split into a ten and some ones."],["10 × 4 = 40 and 3 × 4 = 12.","Multiply each part by 4."],["40 + 12 = 52.","Answer: 52 ✓"]]}],
  guided:{q:"7 × 4 = ?",a:28,unit:"",hint:"Skip-count by 4, seven times: 4, 8, 12, 16 … or picture 7 rows of 4 dots."}},
 {skill:"Division is sharing equally",
  learn:"<p><b>Division means sharing into equal groups</b> — and it is multiplication backwards! If you know 6 × 4 = 24, you also know 24 ÷ 6 = 4 and 24 ÷ 4 = 6. They are one <b>fact family</b>.</p><div class='visual'><p style='margin:0'><b>12 cookies shared onto 3 plates:</b><br>🍪🍪🍪🍪 &nbsp;|&nbsp; 🍪🍪🍪🍪 &nbsp;|&nbsp; 🍪🍪🍪🍪<br>Every plate gets <b>4 cookies</b>, so 12 ÷ 3 = 4.</p></div><p>To solve any division, ask: <b>“What times the small number makes the big number?”</b></p>",
  examples:[
   {problem:"56 ÷ 8 = ?",steps:[["Ask: 8 × ? = 56.","Division is multiplication backwards."],["Skip-count by 8: 8, 16, 24, 32, 40, 48, 56 — that's 7 counts.","You landed on 56 at the 7th count."],["Answer: 7","So 56 ÷ 8 = 7 ✓"]]},
   {problem:"42 pencils are shared equally into 6 boxes. How many pencils in each box?",steps:[["“Shared equally into 6 boxes” means 42 ÷ 6.","The word “equally” is your clue to divide."],["6 × 7 = 42, so each box gets 7.","Answer: 7 pencils ✓"]]}],
  guided:{q:"36 ÷ 6 = ?",a:6,unit:"",hint:"Ask yourself: 6 × ? = 36. Skip-count by 6: 6, 12, 18, 24, 30 …"}},
 {skill:"Bigger multiplication & long division",
  learn:"<p>For bigger multiplication, <b>split the big number into tens and ones</b>. 46 × 3 is really (40 × 3) + (6 × 3) = 120 + 18.</p><p>For <b>long division</b>, use the same four steps every single time: <b>Divide → Multiply → Subtract → Bring down</b>. Chant them as you work and you will never get lost!</p>",
  examples:[
   {problem:"46 × 3 = ?",steps:[["Split 46 into 40 + 6.","Tens and ones are easier to multiply."],["40 × 3 = 120 and 6 × 3 = 18.","Multiply each part by 3."],["120 + 18 = 138.","Answer: 138 ✓"]]},
   {problem:"96 ÷ 4 = ? (long division)",steps:[["Divide: 9 tens ÷ 4 = 2 tens. Write 2 on top.","Always start with the biggest place."],["Multiply and subtract: 2 × 4 = 8, and 9 − 8 = 1.","One ten is left over."],["Bring down the 6 ones. Now you have 16.","That leftover ten is 10 ones, plus 6 more = 16."],["Divide again: 16 ÷ 4 = 4. Write 4 on top.","Answer: 24 ✓"]]}],
  guided:{q:"52 × 4 = ?",a:208,unit:"",hint:"Split it: 50 × 4 = 200, and 2 × 4 = 8. Now add the two parts."}},
 {skill:"Fractions are equal parts",
  learn:"<p>A fraction tells about <b>equal parts of a whole</b>. The <b>bottom number (denominator)</b> says how many equal parts there are. The <b>top number (numerator)</b> says how many of those parts you have.</p><div class='visual'><div class='fracrow'><span>3/4</span><div class='fracbar'><i class='fill'></i><i class='fill'></i><i class='fill'></i><i></i></div></div><div class='fracrow'><span>1/2</span><div class='fracbar'><i class='fill'></i><i></i></div></div><p style='margin:6px 0 0'>3 out of 4 equal parts shaded = <b>3/4</b>. And look — 1/2 shades the same amount as 2/4. Fractions can look different but be <b>equal</b>!</p></div><p>Adding fractions with the <b>same denominator</b> is easy: add the tops, keep the bottom the same.</p>",
  examples:[
   {problem:"2/5 + 1/5 = ?",steps:[["Both denominators are 5 — the parts are the same size.","Only add tops when the bottoms match."],["Add the tops: 2 + 1 = 3.","Now you have 3 parts."],["Keep the bottom: 5.","Answer: 3/5 ✓"]]},
   {problem:"Which fraction equals 1/2: 2/4, 1/4, or 3/4?",steps:[["Picture a bar cut into 4 equal parts.","Fourths are smaller pieces than halves."],["Shade 2 of the 4 parts — it fills exactly half the bar.","2/4 covers the same space as 1/2."],["Answer: 2/4","Different look, same amount!"]]}],
  guided:{q:"1/6 + 3/6 = ? (Type it like 4/6)",a:"4/6",unit:"",hint:"The bottom stays 6 — the parts don't change size. Just add the tops: 1 + 3."}},
 {skill:"Decimals & money",
  learn:"<p><b>Decimals are fractions wearing a dot.</b> The first place after the dot is <b>tenths</b> (parts of 10); the next is <b>hundredths</b> (parts of 100). So 0.7 is the same as 7/10, and $3.45 means 3 dollars and 45 cents.</p><div class='visual'><div class='pvchart' style='grid-template-columns:repeat(3,1fr)'><div class='cell'><span>Dollars</span><b>3</b><small>whole dollars</small></div><div class='cell'><span>Tenths</span><b>4</b><small>= 4 dimes</small></div><div class='cell'><span>Hundredths</span><b>5</b><small>= 5 pennies</small></div></div></div><p>When you add money, <b>line up the dots</b> so dollars sit with dollars and cents with cents. Coin values: quarter = 25¢, dime = 10¢, nickel = 5¢.</p>",
  examples:[
   {problem:"$2.35 + $1.40 = ?",steps:[["Line up the decimal points.","Dots under dots keeps every place straight."],["Add the cents: 35 + 40 = 75 cents.","Tenths and hundredths together."],["Add the dollars: 2 + 1 = 3.","Answer: $3.75 ✓"]]},
   {problem:"Write 0.8 as a fraction over 10.",steps:[["The 8 sits in the tenths place.","Tenths means parts of 10."],["So 0.8 = 8/10.","Answer: 8/10 ✓"]]}],
  guided:{q:"{name} has 2 quarters and 3 dimes. How many cents does {she} have?",a:80,unit:"cents",hint:"2 quarters = 25 + 25 = 50¢. 3 dimes = 10 + 10 + 10 = 30¢. Now add 50 + 30."}},
 {skill:"Perimeter, area & measuring",
  learn:"<p><b>Perimeter</b> is the distance <b>around</b> a shape — add up every side, like walking all the way around a fence. <b>Area</b> is the space <b>inside</b> a shape — multiply length × width, like counting the tiles on a floor.</p><div class='visual'><div class='rectmodel'>A rectangle 6 cm long and 4 cm wide<br>Perimeter = 6 + 4 + 6 + 4 = 20 cm<br>Area = 6 × 4 = 24 square cm</div></div><p>Also remember: <b>1 foot = 12 inches</b>, and a <b>hexagon has 6 sides</b> — picture a honeycomb cell!</p>",
  examples:[
   {problem:"A rectangle is 7 cm long and 3 cm wide. What is its perimeter?",steps:[["Add all four sides: 7 + 3 + 7 + 3.","Opposite sides of a rectangle are equal."],["7 + 3 = 10, and the other pair is another 10, so 10 + 10 = 20.","Answer: 20 cm ✓"]]},
   {problem:"A square garden has sides of 5 feet. What is its area?",steps:[["Area of a square = side × side.","Both sides are 5 feet."],["5 × 5 = 25.","Answer: 25 sq ft ✓"]]}],
  guided:{q:"A square has sides of 6 inches. What is its perimeter?",a:24,unit:"inches",hint:"A square has 4 equal sides: 6 + 6 + 6 + 6 — or just do 6 × 4."}},
 {skill:"Multi-step problem solving",
  learn:"<p>Bridge problems take <b>more than one step</b> — that's the only new trick! Use this plan every time:</p><p><b>1) Read</b> the whole problem. <b>2) Ask</b> “What must I find first?” <b>3)</b> Do <b>one step at a time</b> and write each answer down. <b>4) Check</b> — does my final answer make sense?</p><p>Clue words: <b>each</b> usually means multiply, <b>left</b> or <b>still need</b> means subtract, and a <b>remainder</b> is what is left over after sharing as far as it goes.</p>",
  examples:[
   {problem:"34 × 5 − 20 = ?",steps:[["Multiply first: 34 × 5 = 170.","In these problems, × and ÷ happen before −."],["Then subtract: 170 − 20 = 150.","Your first answer feeds the second step."],["Answer: 150 ✓","Two steps — done one at a time."]]},
   {problem:"53 ÷ 6 has what remainder?",steps:[["Find the biggest multiple of 6 below 53: 6 × 8 = 48.","6 × 9 = 54 is too big."],["53 − 48 = 5 left over.","Answer: remainder 5 ✓"]]}],
  guided:{q:"5 friends each collect 6 seashells, then they find 4 more together. How many seashells in all?",a:34,unit:"",hint:"Step 1: 5 × 6 = 30 shells. Step 2: add the 4 extra shells."}}
],
  placement: [
 {q:"In the number 4,372, what is the value of the digit 3?",a:300},
 {q:"348 + 275 = ?",a:623},
 {q:"704 − 268 = ?",a:436},
 {q:"In the number 5,809, what is the value of the digit 5?",a:5000},
 {q:"7 × 6 = ?",a:42},
 {q:"8 × 9 = ?",a:72},
 {q:"34 × 3 = ?",a:102},
 {q:"46 × 4 = ?",a:184},
 {q:"56 ÷ 8 = ?",a:7},
 {q:"72 ÷ 9 = ?",a:8},
 {q:"96 crayons are shared equally into 4 boxes. How many crayons are in each box?",a:24},
 {q:"84 ÷ 6 = ?",a:14}
]
};
