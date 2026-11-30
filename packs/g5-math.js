/* ============================================================
   CONTENT PACK: g5-math  (Grade 5 · Math)
   Pure lesson data for the Lessons engine (index.html).
   - levels:    8 levels; each level generates its 10-problem sets
   - teach:     one Learn First teaching pack per level
   - placement: the 12 math placement-check questions (Levels 1-3 bands)
   Data shapes are exactly what the engine has always consumed.
   Word problems use the same {name} / {she} / {her} tokens as the
   g3 pack — the engine replaces them at display time with a name
   (and matching pronouns) from the rotation pool.
   ============================================================ */
window.PACK_G5_MATH = {
  id: "g5-math",
  subject: "math",
  levels: [
 {title:"Place Value & Decimals",sub:"Numbers to millions · decimals to thousandths",gen:function(r){
   var qs=[],i,t;
   function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",");}
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var len=ri(r,6,7),digs=[],k;
       digs.push(ri(r,1,9));for(k=1;k<len;k++)digs.push(ri(r,0,9));
       var pos=ri(r,0,len-1),shown="",j;
       for(j=0;j<len;j++){if(j>0&&(len-j)%3===0)shown+=",";
         shown+=(j===pos?"<u>"+digs[j]+"</u>":digs[j]);}
       var val=digs[pos]*Math.pow(10,len-1-pos);
       qs.push(qNum("In the number "+shown+", what is the value of the underlined digit?",val));}
     else if(t===1){var whole=ri(r,14,96),dd=[],seen={};
       while(dd.length<3){var cand=ri(r,0,9);if(!seen[cand]){seen[cand]=true;dd.push(cand);}}
       if(dd[0]===0)dd[0]=ri(r,1,9);
       var p2=ri(r,0,2),target=dd[p2],guard=0;
       while(String(whole).indexOf(String(target))>-1&&guard<40){whole=ri(r,14,96);guard++;}
       var numStr=whole+"."+dd.join("");
       var valStr="0.";for(var z=0;z<p2;z++)valStr+="0";valStr+=target;
       qs.push(qNum("In the number "+numStr+", what is the value of the digit "+target+"?",parseFloat(valStr)));}
     else if(t===2){var a=ri(r,105,9899),b=ri(r,105,9899);if(b===a)b+=7;
       qs.push(qNum("Which decimal is bigger? Type the number: 1) "+(a/100).toFixed(2)+" &nbsp; 2) "+(b/100).toFixed(2),a>b?"1":"2"));}
     else if(t===3){var kind=ri(r,0,2);
       if(kind===0){var n1=ri(r,105,9899);qs.push(qNum("Round "+(n1/100).toFixed(2)+" to the nearest tenth.",Math.floor((n1+5)/10)/10));}
       else if(kind===1){var n2=ri(r,1005,98999);qs.push(qNum("Round "+(n2/1000).toFixed(3)+" to the nearest hundredth.",Math.floor((n2+5)/10)/100));}
       else{var n3=ri(r,15,989);qs.push(qNum("Round "+(n3/10).toFixed(1)+" to the nearest whole number.",Math.floor((n3+5)/10)));}}
     else if(i===4){var d6=[],m; d6.push(ri(r,1,9));for(m=1;m<6;m++)d6.push(ri(r,0,9));
       var parts=[],num=0;
       for(m=0;m<6;m++){var place=Math.pow(10,5-m);num+=d6[m]*place;if(d6[m]>0)parts.push(fmt(d6[m]*place));}
       qs.push(qNum("What number is "+parts.join(" + ")+"?",num));}
     else{var s1=ri(r,105,989),s2=ri(r,105,989);if(s2===s1)s2+=3;
       qs.push(qNum("{name} biked "+(s1/100).toFixed(2)+" miles on Saturday and "+(s2/100).toFixed(2)+" miles on Sunday. On which day did {she} bike farther? Type 1 for Saturday or 2 for Sunday.",s1>s2?"1":"2"));}
   }return qs;}},
 {title:"Big Multiplication & Division",sub:"2-digit × 3-digit · long division & remainders",gen:function(r){
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var a=ri(r,112,989),b=ri(r,12,99);qs.push(qNum(a+" × "+b+" = ?",a*b));}
     else if(t===1){var per=ri(r,105,480),boxes=ri(r,12,48);qs.push(qNum("{name} is packing "+boxes+" boxes with "+per+" crayons in each box. How many crayons is that in all?",per*boxes));}
     else if(t===2){var d=ri(r,12,48),an=ri(r,13,97);qs.push(qNum((d*an)+" ÷ "+d+" = ?",an));}
     else if(t===3){var d2=ri(r,13,39),an2=ri(r,12,64),rem=ri(r,1,d2-1);qs.push(qNum((d2*an2+rem)+" ÷ "+d2+" has what remainder?",rem));}
     else if(i===4){var total=ri(r,180,460),cap=ri(r,18,36);qs.push(qNum("{name}'s whole grade is going on a field trip. "+total+" students are going, and each bus holds "+cap+" students. How many buses are needed so every student can ride?",Math.ceil(total/cap)));}
     else{var tot2=ri(r,150,420),per2=ri(r,12,30);while(tot2%per2===0)tot2++;
       qs.push(qNum("{name} has "+tot2+" trading cards. {She} puts them into packs of "+per2+". How many cards are left over after {she} makes full packs?",tot2%per2));}
   }return qs;}},
 {title:"Add & Subtract Fractions",sub:"Unlike denominators · mixed numbers",gen:function(r){
   var pairs=[[2,3],[2,5],[3,4],[4,5],[3,5],[5,6],[3,8],[4,10],[6,8],[3,10],[4,6],[5,8]];
   function gcd(a,b){while(b){var t=a%b;a=b;b=t;}return a;}
   function simp(n,d){var g=gcd(n,d);return [n/g,d/g];}
   function fs(n,d){var s=simp(n,d);return s[0]+"/"+s[1];}
   function lcm(a,b){return a*b/gcd(a,b);}
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var pr=pick(r,pairs),d1=pr[0],d2=pr[1],L=lcm(d1,d2),n1=1,n2=1,sn=0,tries=0;
       do{n1=ri(r,1,d1-1);n2=ri(r,1,d2-1);sn=n1*(L/d1)+n2*(L/d2);tries++;}while(sn%L===0&&tries<25);
       if(sn%L===0){n1=1;n2=1;sn=(L/d1)+(L/d2);}
       qs.push({q:n1+"/"+d1+" + "+n2+"/"+d2+" = ? (Type it like 5/6)",a:fs(sn,L)});}
     else if(t===1){var pr2=pick(r,pairs),e1=pr2[0],e2=pr2[1],L2=lcm(e1,e2);
       var m1=ri(r,1,e1-1),m2=ri(r,1,e2-1);
       if(m1*e2<m2*e1){var td=e1;e1=e2;e2=td;var tn=m1;m1=m2;m2=tn;}
       if(m1*e2===m2*e1){m1=e1-1;m2=1;if(m1*e2<m2*e1){var td2=e1;e1=e2;e2=td2;var tn2=m1;m1=m2;m2=tn2;}}
       var dn=m1*(L2/e1)-m2*(L2/e2);
       qs.push({q:m1+"/"+e1+" − "+m2+"/"+e2+" = ? (Type it like 5/6)",a:fs(dn,L2)});}
     else if(t===2){var pr3=pick(r,pairs),f1=pr3[0],f2=pr3[1],L3=lcm(f1,f2);
       var w1=ri(r,1,5),w2=ri(r,1,5),o1=1,o2=1,N=0,rem3=0,tries3=0;
       do{o1=ri(r,1,f1-1);o2=ri(r,1,f2-1);N=(w1+w2)*L3+o1*(L3/f1)+o2*(L3/f2);rem3=N%L3;tries3++;}while(rem3===0&&tries3<25);
       if(rem3===0){o1=1;o2=1;N=(w1+w2)*L3+(L3/f1)+(L3/f2);rem3=N%L3;}
       var whole3=Math.floor(N/L3),rs3=simp(rem3,L3);
       qs.push({q:w1+" "+o1+"/"+f1+" + "+w2+" "+o2+"/"+f2+" = ? (Type your answer as a mixed number like 4 1/4)",a:whole3+" "+rs3[0]+"/"+rs3[1]});}
     else if(t===3){var pr4=pick(r,pairs),g1=pr4[0],g2=pr4[1],L4=lcm(g1,g2);
       var v1=ri(r,3,7),v2=ri(r,1,2),p1=1,p2=1,N4=0,whole4=0,rem4=0,tries4=0;
       do{v2=ri(r,1,v1-1);p1=ri(r,1,g1-1);p2=ri(r,1,g2-1);
         N4=v1*L4+p1*(L4/g1)-(v2*L4+p2*(L4/g2));whole4=Math.floor(N4/L4);rem4=N4%L4;tries4++;
       }while((whole4<1||rem4===0)&&tries4<25);
       if(whole4<1||rem4===0){v1=4;v2=1;p1=g1-1;p2=1;N4=v1*L4+p1*(L4/g1)-(v2*L4+p2*(L4/g2));whole4=Math.floor(N4/L4);rem4=N4%L4;}
       var rs4=simp(rem4,L4);
       qs.push({q:v1+" "+p1+"/"+g1+" − "+v2+" "+p2+"/"+g2+" = ? (Type your answer as a mixed number like 4 1/4)",a:whole4+" "+rs4[0]+"/"+rs4[1]});}
     else if(i===4){var pr5=pick(r,pairs),h1=pr5[0],h2=pr5[1],L5=lcm(h1,h2);
       var q1=ri(r,1,h1-1),q2=ri(r,1,h2-1),sn5=q1*(L5/h1)+q2*(L5/h2);
       qs.push({q:"{name} needs "+q1+"/"+h1+" cup of flour for muffins and "+q2+"/"+h2+" cup of flour for pancakes. How many cups of flour does {she} need in all? (Type it like 5/6)",a:fs(sn5,L5)});}
     else{var pr6=pick(r,pairs),k1=pr6[0],k2=pr6[1],L6=lcm(k1,k2);
       var u1=ri(r,1,k1-1),u2=ri(r,1,k2-1);
       if(u1*k2<u2*k1){var tk=k1;k1=k2;k2=tk;var tu=u1;u1=u2;u2=tu;}
       if(u1*k2===u2*k1){u1=k1-1;u2=1;if(u1*k2<u2*k1){var tk2=k1;k1=k2;k2=tk2;var tu2=u1;u1=u2;u2=tu2;}}
       var dn6=u1*(L6/k1)-u2*(L6/k2);
       qs.push({q:"{name} had "+u1+"/"+k1+" meters of ribbon. {She} used "+u2+"/"+k2+" meters to wrap a gift. How much ribbon is left? (Type it like 5/6)",a:fs(dn6,L6)});}
   }return qs;}},
 {title:"Multiply & Divide Fractions",sub:"Fraction × fraction · unit-fraction division",gen:function(r){
   function gcd(a,b){while(b){var t=a%b;a=b;b=t;}return a;}
   function simp(n,d){var g=gcd(n,d);return [n/g,d/g];}
   function fs(n,d){var s=simp(n,d);return s[0]+"/"+s[1];}
   var dens=[3,4,5,6,8],qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var d=pick(r,dens),n=ri(r,1,d-1),w=ri(r,2,9),tries=0;
       while((n*w)%d===0&&tries<25){n=ri(r,1,d-1);w=ri(r,2,9);tries++;}
       if((n*w)%d===0){n=1;w=2;}
       qs.push({q:n+"/"+d+" × "+w+" = ? (Type it like 5/6)",a:fs(n*w,d)});}
     else if(t===1){var d1=pick(r,dens),d2=pick(r,dens),n1=ri(r,1,d1-1),n2=ri(r,1,d2-1);
       qs.push({q:n1+"/"+d1+" × "+n2+"/"+d2+" = ? (Type it like 5/6)",a:fs(n1*n2,d1*d2)});}
     else if(t===2){var d3=pick(r,[2,3,4,5,6,8]),w2=ri(r,2,8);
       if(i===2)qs.push({q:"1/"+d3+" ÷ "+w2+" = ? (Type it like 1/8)",a:fs(1,d3*w2)});
       else qs.push(qNum(w2+" ÷ 1/"+d3+" = ?",w2*d3));}
     else if(t===3){
       if(i===3){var d4=pick(r,dens),d5=pick(r,dens),n4=ri(r,1,d4-1),n5=ri(r,1,d5-1);
         qs.push({q:"{name} has "+n4+"/"+d4+" of a liter of juice. {She} drinks "+n5+"/"+d5+" of the juice. What fraction of a liter did {she} drink? (Type it like 5/6)",a:fs(n4*n5,d4*d5)});}
       else{var d6=pick(r,dens),d7=pick(r,dens),n6=ri(r,1,d6-1),n7=ri(r,1,d7-1);
         qs.push(qNum("A garden bed is "+n6+"/"+d6+" meters long and "+n7+"/"+d7+" meters wide. What is its area? (Type it like 3/8)",fs(n6*n7,d6*d7),"sq m"));}}
     else if(i===4){var d8=pick(r,dens),n8=ri(r,1,d8-1),w3=ri(r,2,8);
       qs.push({q:n8+"/"+d8+" ÷ "+w3+" = ? (Type it like 3/8)",a:fs(n8,d8*w3)});}
     else{var d9=pick(r,[2,3,4,6]),w4=ri(r,2,6);
       qs.push(qNum("{name} has "+w4+" cups of rice. Each serving is 1/"+d9+" of a cup. How many servings can {she} make?",w4*d9));}
   }return qs;}},
 {title:"Decimal Operations",sub:"Add, subtract, multiply & divide decimals",gen:function(r){
   function fd(v){var s=(Math.round(v*100)/100).toFixed(2);return s.replace(/\.?0+$/,"");}
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var A=ri(r,125,9899),B=ri(r,115,8999);qs.push(qNum(fd(A/100)+" + "+fd(B/100)+" = ?",(A+B)/100));}
     else if(t===1){var A2=ri(r,500,9899),B2=ri(r,105,A2-50);qs.push(qNum(fd(A2/100)+" − "+fd(B2/100)+" = ?",(A2-B2)/100));}
     else if(t===2){
       if(i===2){var A3=ri(r,115,2999),w=ri(r,3,9);qs.push(qNum(fd(A3/100)+" × "+w+" = ?",(A3*w)/100));}
       else{var ai=ri(r,11,99),bi=ri(r,12,95);qs.push(qNum(fd(ai/10)+" × "+fd(bi/10)+" = ?",(ai*bi)/100));}}
     else if(t===3){
       if(i===3){var C=ri(r,105,999),w2=ri(r,2,9);qs.push(qNum(fd((C*w2)/100)+" ÷ "+w2+" = ?",C/100));}
       else{var pr=pick(r,[[7,2,3.5],[9,2,4.5],[3,4,0.75],[5,4,1.25],[7,5,1.4],[9,5,1.8],[3,2,1.5],[11,4,2.75],[13,5,2.6],[15,4,3.75],[1,4,0.25],[5,2,2.5]]);
         qs.push(qNum(pr[0]+" ÷ "+pr[1]+" = ? Write your answer as a decimal.",pr[2]));}}
     else if(i===4){var Ai=ri(r,150,950),Bi=ri(r,125,875);
       qs.push(qNum("{name} buys a notebook for $"+(Ai/100).toFixed(2)+" and a water bottle for $"+(Bi/100).toFixed(2)+". {She} pays with a $20 bill. How much change does {she} get?",(2000-Ai-Bi)/100,"$"));}
     else{var P=ri(r,125,495),w3=ri(r,3,8);
       qs.push(qNum("{name} buys "+w3+" packs of markers at $"+(P/100).toFixed(2)+" each. How much does {she} spend in all?",(P*w3)/100,"$"));}
   }return qs;}},
 {title:"Order of Operations",sub:"Parentheses · writing & evaluating expressions",gen:function(r){
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){
       if(i===0){var a=ri(r,4,29),b=ri(r,3,28),c=ri(r,2,9);qs.push(qNum("("+a+" + "+b+") × "+c+" = ?",(a+b)*c));}
       else{var a2=ri(r,2,9),b2=ri(r,9,29),c2=ri(r,2,b2-2);qs.push(qNum(a2+" × ("+b2+" − "+c2+") = ?",a2*(b2-c2)));}}
     else if(t===1){
       if(i===1){var a3=ri(r,5,60),b3=ri(r,3,12),c3=ri(r,2,9);qs.push(qNum(a3+" + "+b3+" × "+c3+" = ?",a3+b3*c3));}
       else{var a4=ri(r,3,12),b4=ri(r,3,12),c4=ri(r,2,a4*b4-2);qs.push(qNum(a4+" × "+b4+" − "+c4+" = ?",a4*b4-c4));}}
     else if(t===2){
       if(i===2){var c5=ri(r,2,9),qq=ri(r,3,12),b5=ri(r,3,30),a5=c5*qq+b5;qs.push(qNum("("+a5+" − "+b5+") ÷ "+c5+" = ?",qq));}
       else{var c6=ri(r,2,9),q6=ri(r,2,12),b6=c6*q6,a6=ri(r,4,50);qs.push(qNum(a6+" + "+b6+" ÷ "+c6+" = ?",a6+q6));}}
     else if(t===3){var kind=ri(r,0,2);
       if(kind===0){var k=ri(r,2,9),x=ri(r,3,20),y=ri(r,2,20);qs.push(qNum("What is the value of "+k+" times the sum of "+x+" and "+y+"?",k*(x+y)));}
       else if(kind===1){var k2=ri(r,2,15),x2=ri(r,3,12),y2=ri(r,2,12);qs.push(qNum("What is "+k2+" more than the product of "+x2+" and "+y2+"?",x2*y2+k2));}
       else{var x3=ri(r,3,12),y3=ri(r,3,12),k3=ri(r,2,x3*y3-2);qs.push(qNum("What is the difference between the product of "+x3+" and "+y3+" and "+k3+"?",x3*y3-k3));}}
     else if(i===4){var a7=ri(r,3,9),b7=ri(r,4,12),c7=ri(r,2,a7*b7-2);
       qs.push(qNum("{name} buys "+a7+" packs of pens with "+b7+" pens in each pack. Then {she} gives "+c7+" pens to friends. How many pens does {she} have left?",a7*b7-c7));}
     else{var a8=ri(r,3,12),b8=ri(r,3,9),c8=ri(r,5,40);
       qs.push(qNum("{name} earns "+a8+" points in each of "+b8+" games and then gets "+c8+" bonus points. How many points does {she} have in all?",a8*b8+c8));}
   }return qs;}},
 {title:"Volume & Measurement",sub:"Rectangular prisms · metric & customary conversions",gen:function(r){
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var l=ri(r,3,12),w=ri(r,2,9),h=ri(r,2,8);qs.push(qNum("A rectangular prism is "+l+" cm long, "+w+" cm wide, and "+h+" cm tall. What is its volume?",l*w*h,"cubic cm"));}
     else if(t===1){var l2=ri(r,6,16),w2=ri(r,4,10),h2=ri(r,3,9);qs.push(qNum("{name}'s storage box is "+l2+" inches long, "+w2+" inches wide, and "+h2+" inches tall. What is the volume of the box?",l2*w2*h2,"cubic inches"));}
     else if(t===2){var l3=ri(r,2,9),w3=ri(r,2,9),h3=ri(r,2,9);qs.push(qNum("A box has a volume of "+(l3*w3*h3)+" cubic feet. It is "+l3+" feet long and "+w3+" feet wide. How tall is the box?",h3,"feet"));}
     else if(t===3){var kind=ri(r,0,5);
       if(kind===0){var v=ri(r,2,15);qs.push(qNum(v+" kilometers = ? meters",v*1000,"meters"));}
       else if(kind===1){var v2=ri(r,2,12);qs.push(qNum(v2+" meters = ? centimeters",v2*100,"centimeters"));}
       else if(kind===2){var v3=ri(r,2,11);qs.push(qNum(v3+" kilograms = ? grams",v3*1000,"grams"));}
       else if(kind===3){var v4=ri(r,2,9);qs.push(qNum(v4+" liters = ? milliliters",v4*1000,"milliliters"));}
       else if(kind===4){var v5=ri(r,2,9)*100;qs.push(qNum(v5+" centimeters = ? meters",v5/100,"meters"));}
       else{var v6=ri(r,2,8)*1000;qs.push(qNum(v6+" milliliters = ? liters",v6/1000,"liters"));}}
     else{var kind2=ri(r,0,4);
       if(kind2===0){var u=ri(r,2,9);qs.push(qNum(u+" feet = ? inches",u*12,"inches"));}
       else if(kind2===1){var u2=ri(r,2,12);qs.push(qNum(u2+" yards = ? feet",u2*3,"feet"));}
       else if(kind2===2){var u3=ri(r,2,10);qs.push(qNum(u3+" pounds = ? ounces",u3*16,"ounces"));}
       else if(kind2===3){var u4=ri(r,2,8);qs.push(qNum(u4+" gallons = ? quarts",u4*4,"quarts"));}
       else{var u5=ri(r,2,9);qs.push(qNum(u5+" quarts = ? pints",u5*2,"pints"));}}
   }return qs;}},
 {title:"Coordinates & Shapes",sub:"Coordinate plane · patterns · classifying 2-D shapes",gen:function(r){
   var bank=[
     {q:"Which shape always has 4 equal sides and 4 right angles? Type the number: 1) square &nbsp; 2) trapezoid &nbsp; 3) rectangle",a:"1"},
     {q:"A triangle with all 3 sides the same length is called… Type the number: 1) scalene &nbsp; 2) equilateral &nbsp; 3) isosceles",a:"2"},
     {q:"A triangle with no sides the same length is called… Type the number: 1) equilateral &nbsp; 2) isosceles &nbsp; 3) scalene",a:"3"},
     {q:"Which quadrilateral has 2 pairs of parallel sides? Type the number: 1) trapezoid &nbsp; 2) kite &nbsp; 3) parallelogram",a:"3"}
   ];
   var qs=[],i,t;
   for(i=0;i<10;i++){t=i%5;
     if(t===0){var x=ri(r,1,9),y=ri(r,1,9);
       if(i===0)qs.push(qNum("A point is plotted at ("+x+", "+y+"). What is its x-coordinate?",x));
       else qs.push(qNum("A point is plotted at ("+x+", "+y+"). What is its y-coordinate?",y));}
     else if(t===1){var x2=ri(r,1,6),y2=ri(r,1,6),dx=ri(r,1,4),dy=ri(r,1,4);
       if(i===1)qs.push(qNum("Start at ("+x2+", "+y2+"). Move "+dx+(dx===1?" unit":" units")+" right and "+dy+(dy===1?" unit":" units")+" up. What is the x-coordinate of the new point?",x2+dx));
       else qs.push(qNum("Start at ("+x2+", "+y2+"). Move "+dx+(dx===1?" unit":" units")+" right and "+dy+(dy===1?" unit":" units")+" up. What is the y-coordinate of the new point?",y2+dy));}
     else if(t===2){
       if(i===2){var s=ri(r,2,15),d=pick(r,[3,4,5,6,10]);qs.push(qNum("What comes next in the pattern "+s+", "+(s+d)+", "+(s+2*d)+", "+(s+3*d)+", ___?",s+4*d));}
       else{var s2=ri(r,1,4),m=pick(r,[2,3]);qs.push(qNum("What comes next in the pattern "+s2+", "+(s2*m)+", "+(s2*m*m)+", ___?",s2*m*m*m));}}
     else if(t===3){var idx=(i===3)?ri(r,0,1):2+ri(r,0,1);qs.push({q:bank[idx].q,a:bank[idx].a});}
     else if(i===4){var gx=ri(r,1,8),gy=ri(r,1,5),gap=ri(r,2,6);
       qs.push(qNum("{name} plots two points on a grid: ("+gx+", "+gy+") and ("+gx+", "+(gy+gap)+"). How many units apart are the two points?",gap));}
     else{var mm=pick(r,[3,4,5,6]),xq=pick(r,[5,6]);
       qs.push(qNum("{name} makes a table of points: when x is 1, y is "+mm+"; when x is 2, y is "+(2*mm)+"; when x is 3, y is "+(3*mm)+". If the pattern continues, what is y when x is "+xq+"?",mm*xq));}
   }return qs;}}
],
  teach: [
 {skill:"Place value to millions & decimals to thousandths",
  learn:"<p>Every digit's <b>place</b> tells its <b>value</b>. To the left of the decimal point the places grow by tens: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands, <b>millions</b>. To the right of the point: <b>tenths</b> (0.1), <b>hundredths</b> (0.01), <b>thousandths</b> (0.001).</p><div class='visual'><div class='pvchart'><div class='cell'><span>Millions</span><b>2</b><small>= 2,000,000</small></div><div class='cell'><span>Hund-Thousands</span><b>4</b><small>= 400,000</small></div><div class='cell'><span>Tenths</span><b>6</b><small>= 0.6</small></div><div class='cell'><span>Thousandths</span><b>9</b><small>= 0.009</small></div></div></div><p>To <b>compare</b> decimals, line up the points and compare place by place from the left. To <b>round</b>, look at the digit just right of the place you are rounding to: <b>5 or more, round up; 4 or less, let it rest</b>.</p>",
  examples:[
   {problem:"In 4,702,815, what is the value of the digit 7?",steps:[["Find the 7 — count places from the right: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands.","The 7 sits in the hundred-thousands place."],["7 hundred-thousands = 7 × 100,000 = 700,000.","A digit's value is the digit times its place."],["Answer: 700,000","Not just 7 — seven hundred thousand!"]]},
   {problem:"Round 6.384 to the nearest hundredth.",steps:[["Find the hundredths place: 6.38|4 — the 8 is in the hundredths place.","The digit after it decides the rounding."],["Look at the next digit: 4. Four or less means let it rest.","So the 8 stays an 8."],["Answer: 6.38","6.384 rounds to 6.38 ✓"]]}],
  guided:{q:"In the number 3,508,246, what is the value of the digit 5?",a:500000,unit:"",hint:"Count from the right: the 5 is in the hundred-thousands place, so its value is 5 × 100,000."}},
 {skill:"Multi-digit multiplication & long division",
  learn:"<p>To multiply big numbers, <b>split the second number into tens and ones</b> and multiply each part — these are called <b>partial products</b>. 124 × 23 is (124 × 20) + (124 × 3).</p><p>For <b>long division</b>, repeat the same four steps: <b>Divide → Multiply → Subtract → Bring down</b>. A <b>remainder</b> is what is left over at the end. In real life, the remainder matters: if 275 students ride buses that hold 24, the leftover students still need a bus — so you <b>round up</b>.</p>",
  examples:[
   {problem:"124 × 23 = ?",steps:[["Split 23 into 20 + 3.","Multiply 124 by each part."],["124 × 3 = 372 and 124 × 20 = 2,480.","These are the two partial products."],["Add them: 372 + 2,480 = 2,852.","Answer: 2,852 ✓"]]},
   {problem:"728 ÷ 26 = ? (long division)",steps:[["Divide: 72 ÷ 26 = 2. Write 2 on top.","Work with the biggest place first."],["Multiply & subtract: 2 × 26 = 52, and 72 − 52 = 20.","Bring down the 8 — now you have 208."],["Divide again: 208 ÷ 26 = 8. Write 8 on top.","26 × 8 = 208 exactly — no remainder."],["Answer: 28","728 ÷ 26 = 28 ✓"]]}],
  guided:{q:"135 × 12 = ?",a:1620,unit:"",hint:"Split the 12: 135 × 10 = 1,350 and 135 × 2 = 270. Now add the two parts."}},
 {skill:"Add & subtract fractions with unlike denominators",
  learn:"<p>You can only add or subtract fractions when the pieces are the <b>same size</b> — the denominators must match. So first find a <b>common denominator</b>: a number both denominators divide into (the least common multiple works best).</p><div class='visual'><div class='fracrow'><span>1/2</span><div class='fracbar'><i class='fill'></i><i></i></div></div><div class='fracrow'><span>2/4</span><div class='fracbar'><i class='fill'></i><i class='fill'></i><i></i><i></i></div></div><p style='margin:6px 0 0'>1/2 is the same amount as 2/4 — renaming a fraction with a new denominator never changes its value.</p></div><p>Then add or subtract the <b>tops only</b>, and <b>simplify</b> at the end. For <b>mixed numbers</b>, work with the whole numbers and the fraction parts — and if the top fraction is too small to subtract, <b>borrow 1 whole</b> (as an equal fraction, like 4/4).</p>",
  examples:[
   {problem:"2/3 + 1/4 = ?",steps:[["Find a common denominator: 3 and 4 both divide into 12.","12 is the least common multiple of 3 and 4."],["Rename: 2/3 = 8/12 and 1/4 = 3/12.","Multiply each top and bottom by the same number."],["Add the tops: 8 + 3 = 11. Keep the bottom: 12.","Answer: 11/12 ✓"]]},
   {problem:"3 1/2 − 1 3/4 = ?",steps:[["Use fourths: 3 1/2 = 3 2/4.","Now both denominators are 4."],["2/4 is too small to subtract 3/4, so borrow 1 whole from the 3: 3 2/4 = 2 6/4.","One whole is 4/4, and 2/4 + 4/4 = 6/4."],["Subtract: 2 6/4 − 1 3/4 = 1 3/4.","Wholes: 2 − 1 = 1. Parts: 6/4 − 3/4 = 3/4."],["Answer: 1 3/4","Borrowing turns an impossible subtraction into an easy one ✓"]]}],
  guided:{q:"1/2 + 1/3 = ? (Type it like 5/6)",a:"5/6",unit:"",hint:"Both 2 and 3 divide into 6. Rename: 1/2 = 3/6 and 1/3 = 2/6. Now add the tops."}},
 {skill:"Multiply & divide fractions",
  learn:"<p>Multiplying fractions is the most direct job in fractions: <b>multiply the tops, multiply the bottoms</b>, then simplify. A whole number is a fraction over 1, so 3/4 × 6 is 3/4 × 6/1.</p><p><b>Dividing</b> asks “how many of these fit in that?” Dividing by a <b>unit fraction</b> (like 1/3) makes more pieces, so the answer grows: 4 ÷ 1/3 = 12, because each whole holds 3 thirds. But a unit fraction <b>divided by</b> a whole gets split further: 1/4 ÷ 2 = 1/8 — half of a quarter.</p>",
  examples:[
   {problem:"2/3 × 3/5 = ?",steps:[["Multiply the tops: 2 × 3 = 6.","Multiply the bottoms: 3 × 5 = 15."],["You get 6/15. Simplify: divide top and bottom by 3.","6 ÷ 3 = 2 and 15 ÷ 3 = 5."],["Answer: 2/5","2/3 × 3/5 = 2/5 ✓"]]},
   {problem:"6 ÷ 1/3 = ?",steps:[["Ask: how many thirds are in 6 wholes?","Each whole is cut into 3 thirds."],["6 wholes × 3 thirds each = 18 thirds.","Dividing by 1/3 is the same as multiplying by 3."],["Answer: 18","6 ÷ 1/3 = 18 ✓"]]}],
  guided:{q:"3/4 × 2/5 = ? (Type it like 3/10)",a:"3/10",unit:"",hint:"Tops: 3 × 2 = 6. Bottoms: 4 × 5 = 20. That gives 6/20 — now simplify by dividing top and bottom by 2."}},
 {skill:"Decimal operations",
  learn:"<p>For <b>adding and subtracting</b> decimals, <b>line up the decimal points</b> and fill empty places with zeros: 6.35 + 2.8 becomes 6.35 + 2.80.</p><p>For <b>multiplying</b>, multiply like whole numbers first, then count the total decimal places in the problem and put that many in the answer: 0.4 × 0.3 → 4 × 3 = 12, with 2 decimal places → 0.12.</p><p>For <b>dividing</b>, keep the decimal point in the answer directly above the point in the number being divided — or think in money: $7.50 ÷ 3 is 750 cents ÷ 3 = 250 cents = $2.50.</p>",
  examples:[
   {problem:"6.35 + 2.8 = ?",steps:[["Line up the points and pad with a zero: 6.35 + 2.80.","The zero keeps every place in its column."],["Add hundredths and tenths: 35 + 80 = 115 hundredths — write 15, carry 1.","Then the ones: 6 + 2 + 1 carried = 9."],["Answer: 9.15","6.35 + 2.8 = 9.15 ✓"]]},
   {problem:"5.2 ÷ 4 = ?",steps:[["Divide like whole numbers: 52 ÷ 4 = 13.","Pretend the point is not there for a moment."],["5.2 has 1 decimal place, so the answer needs 1 too: 1.3.","Or check: 1.3 × 4 = 5.2 ✓."],["Answer: 1.3","5.2 ÷ 4 = 1.3 ✓"]]}],
  guided:{q:"7.45 − 3.6 = ?",a:3.85,unit:"",hint:"Write 3.6 as 3.60 so the points and places line up. Then subtract column by column: 7.45 − 3.60."}},
 {skill:"Order of operations & expressions",
  learn:"<p>An expression is solved in a fixed order so everyone gets the same answer:</p><p><b>1) Parentheses first.</b> <b>2)</b> Then <b>× and ÷</b>, left to right. <b>3)</b> Then <b>+ and −</b>, left to right.</p><p>Words turn into expressions too: “<b>3 more than twice 5</b>” means double the 5 first, then add 3: 2 × 5 + 3 = 13. Watch for the words <b>sum</b> (add inside parentheses), <b>product</b> (multiply), and <b>difference</b> (subtract).</p>",
  examples:[
   {problem:"4 × (5 + 3) = ?",steps:[["Parentheses first: 5 + 3 = 8.","Whatever is inside the parentheses is solved before anything else."],["Now multiply: 4 × 8 = 32.","Answer: 32 ✓"]]},
   {problem:"6 + 2 × 5 = ?",steps:[["No parentheses, so find × or ÷ first: 2 × 5 = 10.","Multiplication beats addition, even though it comes second."],["Now add: 6 + 10 = 16.","Answer: 16 — not 40! Adding first is the classic trap."]]}],
  guided:{q:"(7 − 2) × 4 = ?",a:20,unit:"",hint:"Parentheses first: 7 − 2 = 5. Then multiply 5 × 4."}},
 {skill:"Volume & measurement conversions",
  learn:"<p><b>Volume</b> measures how much space a box takes up — count the unit cubes that fill it. The shortcut: <b>Volume = length × width × height</b>. A box 5 by 3 has a bottom layer of 15 cubes; with 2 layers, that's 30 cubic units.</p><div class='visual'><div class='rectmodel'>Box: 5 long × 3 wide × 2 tall<br>Bottom layer = 5 × 3 = 15 cubes<br>Volume = 15 × 2 = 30 cubic units</div></div><p><b>Conversions</b> to memorize: 1 km = 1,000 m · 1 m = 100 cm · 1 kg = 1,000 g · 1 L = 1,000 mL · 1 foot = 12 inches · 1 yard = 3 feet · 1 pound = 16 ounces · 1 gallon = 4 quarts. Going to a <b>smaller</b> unit, multiply; going to a <b>bigger</b> unit, divide.</p>",
  examples:[
   {problem:"A box is 6 cm long, 4 cm wide, and 3 cm tall. What is its volume?",steps:[["Multiply length × width for one layer: 6 × 4 = 24 cubes.","Each layer is a flat rectangle of cubes."],["Multiply by the height: 24 × 3 = 72.","Three layers of 24 cubes."],["Answer: 72 cubic cm","Volume = length × width × height ✓"]]},
   {problem:"How many inches are in 4 feet?",steps:[["1 foot = 12 inches, and inches are the smaller unit.","Going big → small means multiply."],["4 × 12 = 48.","Answer: 48 inches ✓"]]}],
  guided:{q:"A box is 6 cm long, 2 cm wide, and 3 cm tall. What is its volume?",a:36,unit:"cubic cm",hint:"One layer is 6 × 2 = 12 cubes. There are 3 layers: 12 × 3."}},
 {skill:"Coordinate plane, patterns & shape families",
  learn:"<p>On the <b>coordinate plane</b>, a point is named <b>(x, y)</b>: the first number is how far <b>across</b> (right) from the origin (0, 0), and the second is how far <b>up</b>. Remember: <b>across first, then up</b> — you walk along the hall, then climb the stairs.</p><p>For <b>patterns</b>, look at how each term changes: adding the same number makes an adding pattern; multiplying makes a growing pattern.</p><p>Shapes live in <b>families</b>: a <b>square</b> is a special rectangle (4 right angles, all sides equal); a <b>parallelogram</b> has 2 pairs of parallel sides; triangles are classified by their sides — <b>equilateral</b> (all equal), <b>isosceles</b> (2 equal), <b>scalene</b> (none equal).</p>",
  examples:[
   {problem:"Where is the point (3, 5)?",steps:[["Start at the origin (0, 0).","Every point is measured from there."],["Move across 3 (the x-coordinate), then up 5 (the y-coordinate).","Across first, then up — always in that order."],["The point sits 3 right and 5 up from the origin.","That is the point (3, 5) ✓"]]},
   {problem:"A quadrilateral has 2 pairs of parallel sides and 4 right angles, but its sides are NOT all equal. What is it?",steps:[["2 pairs of parallel sides makes it a parallelogram family member.","4 right angles narrows it to rectangle or square."],["A square needs all sides equal — these are not.","So it cannot be a square."],["Answer: a rectangle","A rectangle with equal sides would graduate to square!"]]}],
  guided:{q:"A point is plotted at (4, 7). What is its y-coordinate?",a:7,unit:"",hint:"The pair is (x, y) — across first, then up. The y-coordinate is the second number."}}
],
  placement: [
 {q:"In the number 6,405,218, what is the value of the digit 4?",a:400000},
 {q:"Round 3.76 to the nearest tenth.",a:3.8},
 {q:"In the number 52.394, what is the value of the digit 9?",a:0.09},
 {q:"Which decimal is bigger? Type the number: 1) 6.08  2) 6.8",a:2},
 {q:"24 × 36 = ?",a:864},
 {q:"672 ÷ 24 = ?",a:28},
 {q:"1/2 + 1/3 = ? (Type it like 5/6)",a:"5/6"},
 {q:"1 2/3 + 2 1/6 = ? (Type your answer as a mixed number like 3 5/6)",a:"3 5/6"},
 {q:"2/3 × 3/4 = ? (Type it like 1/2)",a:"1/2"},
 {q:"4 ÷ 1/3 = ?",a:12},
 {q:"3.2 × 4 = ?",a:12.8},
 {q:"5.47 + 2.86 = ?",a:8.33}
]
};
