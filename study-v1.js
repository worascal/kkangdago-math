/*kk-math-digit-fix*/
/*kk-coin-below-grade*/
/*kk-coin-subject-half*/

"use strict";
/* ================= helpers ================= */
function ri(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function gcd(a,b){ return b===0?a:gcd(b,a%b); }
function lcm(a,b){ return a*b/gcd(a,b); }
function fmt(n){ return n.toLocaleString("ko-KR"); }
/* kk-num-part 2026-12-27: 숫자 뒤 조사 (읽는 소리 받침 기준, 로/으로는 ㄹ 받침 예외; 소수는 마지막 자리 기준) */
function kkNumPart(n,withB,withoutB){ var s=String(n).replace(/[^0-9]/g,""); var d=Number(s.charAt(s.length-1)||0); var batchim=[1,1,0,1,0,0,1,1,1,0][d]; if(withB==="으로"&&(d===1||d===7||d===8))return withoutB; return batchim?withB:withoutB; }
function fracStr(n,d){ var g=gcd(Math.abs(n),Math.abs(d)); n/=g; d/=g; return d===1?String(n):n+"/"+d; }
function dec(n){ return Math.round(n*1000)/1000; }

/* problem shape: {label,text,sub,answer,display,hint,kind:'num'|'rem',q,r} */
function P(label,text,answer,display,hint,sub){
  return {label:label,text:text,answer:answer,display:display||String(answer),hint:hint||"",sub:sub||"",kind:"num"};
}
function PR(label,text,q,r,hint){
  return {label:label,text:text,answer:q,display:"몫 "+q+", 나머지 "+r,hint:hint||"",sub:"몫과 나머지를 각각 입력하세요",kind:"rem",q:q,r:r};
}

/* ================= generators per semester ================= */
var LEVELS=[
{ id:"1-1", grade:1, sem:1, color:"#ff6b5e",
  topics:"9까지의 수 · 한 자리 덧셈과 뺄셈",
  example:"4 + 3 = ?",
  guide:"9까지의 수를 세고, 한 자리 수끼리 더하고 빼는 법을 배워요. 손가락으로 세어도 괜찮은 시기예요.",
  gens:[
    function(){ var a=ri(1,8),b=ri(1,9-a); return P("덧셈",a+" + "+b+" = ?",a+b,null,"손가락으로 하나씩 세어봐도 좋아요. "+a+"에서 "+b+"만큼 더 세어보세요."); },
    function(){ var a=ri(2,9),b=ri(1,a-1); return P("뺄셈",a+" − "+b+" = ?",a-b,null,a+"개에서 "+b+"개를 덜어내면 몇 개가 남을까요?"); },
    function(){ var a=ri(1,9); return P("10 만들기","□ + "+a+" = 10",10-a,null,a+"에 몇을 더하면 10이 될까요? 10의 짝꿍을 떠올려보세요."); },
    function(){ var a=ri(3,9); return P("수 세기",a+"보다 1 큰 수는?",a+1,null,"수를 셀 때 "+a+" 다음에 오는 수예요."); },
    function(){ var a=ri(2,9),b=ri(2,9); if(a===b)b=a===9?8:a+1; return P("수 비교",a+kkNumPart(a,"과","와")+" "+b+" 중 더 큰 수는?",Math.max(a,b),null,"수직선에서 오른쪽에 있을수록 큰 수예요."); }
  ]},
{ id:"1-2", grade:1, sem:2, color:"#ff8a3d",
  topics:"100까지의 수 · 받아올림 덧셈과 뺄셈",
  example:"7 + 8 = ?",
  guide:"100까지의 수를 읽고, 10을 만들어 더하는 받아올림과 받아내림을 배워요. 이후 모든 계산의 기초예요.",
  gens:[
    function(){ var a=ri(5,9),b=ri(11-a,9); return P("받아올림 덧셈",a+" + "+b+" = ?",a+b,null,a+"에 "+(10-a)+kkNumPart(10-a,"을","를")+" 더해 먼저 10을 만들고, 남은 "+(b-(10-a))+kkNumPart(b-(10-a),"을","를")+" 더해보세요."); },
    function(){ var a=ri(11,18),b=ri(a-9,9); if(b<2)b=2; return P("받아내림 뺄셈",a+" − "+b+" = ?",a-b,null,a+"에서 먼저 "+(a-10)+kkNumPart(a-10,"을","를")+" 빼 10을 만들고, 남은 만큼 더 빼보세요."); },
    function(){ var a=ri(2,9)*10,b=ri(1,9)*10; if(a+b>100)b=10; return P("몇십 덧셈",a+" + "+b+" = ?",a+b,null,"10이 몇 개인지 세어보세요. "+(a/10)+"개와 "+(b/10)+"개를 합치면요."); },
    function(){ var a=ri(4,9)*10,b=ri(1,a/10-1)*10; return P("몇십 뺄셈",a+" − "+b+" = ?",a-b,null,"10이 "+(a/10)+"개에서 "+(b/10)+"개를 빼는 거예요."); },
    function(){ var a=ri(21,98); return P("100까지의 수",a+"보다 1 큰 수는?",a+1,null,"일의 자리에 1을 더해보세요. 9 다음은 십의 자리가 바뀌어요."); },
    function(){ var t=ri(2,9),o=ri(1,9); return P("자리의 값","10이 "+t+"개, 1이 "+o+"개인 수는?",t*10+o,null,"10이 "+t+"개면 "+(t*10)+", 거기에 "+o+kkNumPart(o,"을","를")+" 더해요."); }
  ]},
{ id:"2-1", grade:2, sem:1, color:"#f5a623",
  topics:"세 자리 수 · 두 자리 덧셈과 뺄셈 · 곱셈 기초",
  example:"47 + 38 = ?",
  guide:"세 자리 수까지 넓어지고, 두 자리 수의 받아올림·받아내림을 본격적으로 연습해요. 곱셈의 뜻도 처음 만나요.",
  gens:[
    function(){ var a=ri(25,89),b=ri(15,89); return P("두 자리 덧셈",a+" + "+b+" = ?",a+b,null,"일의 자리끼리 먼저 더하고, 10이 넘으면 십의 자리로 올려주세요."); },
    function(){ var a=ri(41,99),b=ri(15,a-11); return P("두 자리 뺄셈",a+" − "+b+" = ?",a-b,null,"일의 자리에서 못 빼면 십의 자리에서 10을 빌려오세요."); },
    function(){ var a=ri(2,9)*100,b=ri(1,9)*100; if(a+b>900)b=100; return P("몇백 덧셈",fmt(a)+" + "+fmt(b)+" = ?",a+b,null,"100이 몇 개인지 세어보세요."); },
    function(){ var a=ri(2,5),b=ri(2,9); return P("곱셈 기초",b+"씩 "+a+"묶음은 모두 몇 개?",a*b,null,b+kkNumPart(b,"을","를")+" "+a+"번 더한 것과 같아요. "+Array(a).fill(b).join(" + ")+kkNumPart(b,"을","를")+" 계산해보세요."); },
    function(){ var a=ri(3,9),b=ri(2,5); return P("곱셈 기초",a+" × "+b+" = ?",a*b,null,a+kkNumPart(a,"을","를")+" "+b+"번 더해보세요."); },
    function(){ var h=ri(2,9),t=ri(1,9),o=ri(1,9); return P("세 자리 수","100이 "+h+"개, 10이 "+t+"개, 1이 "+o+"개인 수는?",h*100+t*10+o,null,"백의 자리 "+h+", 십의 자리 "+t+", 일의 자리 "+o+kkNumPart(o,"을","를")+" 차례로 써보세요."); }
  ]},
{ id:"2-2", grade:2, sem:2, color:"#e8b400",
  topics:"구구단 · 네 자리 수 · 시간 계산",
  example:"7 × 8 = ?",
  guide:"구구단을 외우고 네 자리 수까지 다뤄요. 구구단은 3학년 곱셈·나눗셈의 열쇠라 여기서 확실히 익혀두는 게 좋아요.",
  gens:[
    function(){ var a=ri(2,9),b=ri(2,9); return P("구구단",a+" × "+b+" = ?",a*b,null,a+"단을 떠올려보세요. "+a+" × "+(b-1)+"에 "+a+kkNumPart(a,"을","를")+" 더해도 돼요."); },
    function(){ var a=ri(2,9),b=ri(3,9); return P("구구단","□ × "+a+" = "+(a*b),b,null,a+"단에서 "+(a*b)+kkNumPart(a*b,"이","가")+" 되는 곱셈을 찾아보세요."); },
    function(){ var a=ri(12,89)*100,b=ri(11,89)*100; if(a+b>9900)b=1000; return P("네 자리 수 덧셈",fmt(a)+" + "+fmt(b)+" = ?",a+b,null,"100이 몇 개인지 세면 쉬워요."); },
    function(){ var h=ri(2,6); return P("시간 계산",h+"시간은 몇 분?",h*60,null,"1시간은 60분이에요. 60 × "+h+kkNumPart(h,"을","를")+" 계산해보세요."); },
    function(){ var a=ri(3,9)*1000,b=ri(1,a/1000-1)*1000; return P("네 자리 수 뺄셈",fmt(a)+" − "+fmt(b)+" = ?",a-b,null,"1000이 몇 개인지 세어보세요."); },
    function(){ var a=ri(2,9),b=ri(2,9); return P("구구단 활용","사탕이 한 봉지에 "+a+"개씩 "+b+"봉지 있어요. 모두 몇 개?",a*b,null,a+" × "+b+kkNumPart(b,"을","를")+" 계산해보세요."); }
  ]},
{ id:"3-1", grade:3, sem:1, color:"#2ec4a6",
  topics:"세 자리 덧셈과 뺄셈 · 나눗셈 기초 · 분수 기초",
  example:"456 + 278 = ?",
  guide:"세 자리 수 계산으로 커지고, 나눗셈과 분수를 처음 배워요. 구구단을 거꾸로 쓰는 연습이 나눗셈의 시작이에요.",
  gens:[
    function(){ var a=ri(215,789),b=ri(128,789); return P("세 자리 덧셈",fmt(a)+" + "+fmt(b)+" = ?",a+b,null,"일의 자리부터 차례로 더하고, 받아올림을 잊지 마세요."); },
    function(){ var a=ri(421,989),b=ri(135,a-120); return P("세 자리 뺄셈",fmt(a)+" − "+fmt(b)+" = ?",a-b,null,"일의 자리부터 빼고, 못 빼면 윗자리에서 빌려오세요."); },
    function(){ var b=ri(2,9),q=ri(3,9); return P("나눗셈 기초",(b*q)+" ÷ "+b+" = ?",q,null,b+"단 구구단에서 "+(b*q)+kkNumPart(b*q,"이","가")+" 되는 곱셈을 찾아보세요."); },
    function(){ var b=ri(3,9),q=ri(11,Math.floor(99/b)); return P("두 자리 ÷ 한 자리",(b*q)+" ÷ "+b+" = ?",q,null,"십의 자리부터 나누고, 남은 수와 일의 자리를 합쳐 다시 나눠보세요."); },
    function(){ var d=pick([5,7,8,9,10]),a=ri(1,d-2),b=ri(1,d-a-1); return P("분수 기초",a+"/"+d+" + "+b+"/"+d+" = ?", (a+b)/d, fracStr(a+b,d), "분모가 같으면 분자끼리만 더해요. 위에 분자, 아래에 분모를 입력하세요."); },
    function(){ var a=ri(12,49),b=ri(3,9); return P("곱셈 기초",a+" × "+b+" = ?",a*b,null,a+kkNumPart(a,"을","를")+" 십의 자리와 일의 자리로 나눠 각각 "+b+kkNumPart(b,"을","를")+" 곱해보세요."); }
  ]},
{ id:"3-2", grade:3, sem:2, color:"#1a9e6b",
  topics:"곱셈 · 세 자리 ÷ 한 자리 나눗셈 · 분수",
  example:"365 ÷ 5 = ?",
  guide:"두 자리 × 한 자리 곱셈과 세 자리 ÷ 한 자리 나눗셈을 배워요. 나머지가 있는 나눗셈도 여기서 나와요.",
  gens:[
    function(){ var b=ri(3,9),q=ri(102,Math.floor(999/b)); return P("세 자리 ÷ 한 자리",(b*q)+" ÷ "+b+" = ?",q,null,"백의 자리부터 한 자리씩 나눠보세요. 세로셈으로 차근차근요."); },
    function(){ var b=ri(3,9),q=ri(34,98),r=ri(1,b-1); return PR("나머지가 있는 나눗셈",(b*q+r)+" ÷ "+b+" = ?",q,r,b+kkNumPart(b,"으로","로")+" 나눌 수 있는 가장 큰 몫을 찾고, 남은 수가 나머지예요."); },
    function(){ var a=ri(23,89),b=ri(3,9); return P("두 자리 × 한 자리",a+" × "+b+" = ?",a*b,null,"일의 자리부터 곱하고 받아올림을 더해주세요."); },
    function(){ var a=ri(12,49),b=ri(11,29); return P("두 자리 × 두 자리",a+" × "+b+" = ?",a*b,null,b+kkNumPart(b,"을","를")+" "+(Math.floor(b/10)*10)+"과 "+(b%10)+kkNumPart(b%10,"으로","로")+" 나눠 각각 곱한 뒤 더해보세요."); },
    function(){ var d=pick([6,7,8,9,10,12]),a=ri(3,d-1),b=ri(1,a-1); return P("분수 뺄셈",a+"/"+d+" − "+b+"/"+d+" = ?",(a-b)/d,fracStr(a-b,d),"분모는 그대로, 분자끼리만 빼요. 위에 분자, 아래에 분모를 입력하세요."); },
    function(){ var d=pick([4,5,6,8,10]),a=ri(1,d-1); return P("분수와 소수","1을 "+d+kkNumPart(d,"으로","로")+" 똑같이 나눈 것 중 "+a+"개는 얼마일까요? 분수로 나타내세요.",a/d,fracStr(a,d),"전체를 "+d+"조각으로 나눈 중 "+a+"조각이에요. "+a+"/"+d+"처럼 입력하세요."); }
  ]},
{ id:"4-1", grade:4, sem:1, color:"#3a86ff",
  topics:"큰 수 · 곱셈과 나눗셈 심화 · 각도",
  example:"234 × 12 = ?",
  guide:"만·억 단위의 큰 수와 세 자리 × 두 자리 곱셈, 두 자리 수로 나누는 나눗셈을 배워요. 각도의 합도 나와요.",
  gens:[
    function(){ var a=ri(112,489),b=ri(12,49); return P("세 자리 × 두 자리",fmt(a)+" × "+b+" = ?",a*b,null,b+kkNumPart(b,"을","를")+" 십의 자리와 일의 자리로 나눠 곱한 뒤 더해보세요."); },
    function(){ var b=ri(12,39),q=ri(6,29); return P("두 자리 수로 나누기",(b*q)+" ÷ "+b+" = ?",q,null,b+"에 몇을 곱하면 "+(b*q)+kkNumPart(b*q,"이","가")+" 될까요? 어림해서 곱해보는 게 요령이에요."); },
    function(){ var a=ri(3,9); return P("큰 수","10000이 "+a+"개이면 얼마?",a*10000,fmt(a*10000),"10000이 "+a+"개면 "+a+"만이 돼요. 0의 개수를 세어보세요."); },
    function(){ var a=ri(15,89)*1000,b=ri(12,89)*1000; return P("큰 수 덧셈",fmt(a)+" + "+fmt(b)+" = ?",a+b,fmt(a+b),"천의 자리까지 맞춰서 더해보세요."); },
    function(){ var a=ri(25,155); return P("각도","평각 180°에서 "+a+"°를 빼면 몇 도?",180-a,(180-a)+"°","180 − "+a+kkNumPart(a,"을","를")+" 계산해보세요. 답은 숫자만 입력하면 돼요."); },
    function(){ var a=ri(20,70); return P("각도","직각 90°에서 "+a+"°를 빼면 몇 도?",90-a,(90-a)+"°","90 − "+a+kkNumPart(a,"을","를")+" 계산해보세요. 답은 숫자만 입력하면 돼요."); }
  ]},
{ id:"4-2", grade:4, sem:2, color:"#4361ee",
  topics:"분수와 소수의 덧셈과 뺄셈 · 삼각형의 각",
  example:"3.47 + 2.58 = ?",
  guide:"분모가 같은 분수의 덧셈·뺄셈과 소수 두 자리까지의 계산을 배워요. 삼각형 세 각의 합 180°도 중요해요.",
  gens:[
    function(){ var a=dec(ri(105,989)/100),b=dec(ri(105,989)/100); return P("소수 덧셈",a+" + "+b+" = ?",dec(a+b),String(dec(a+b)),"소수점 위치를 맞춰 세로로 놓고 더해보세요."); },
    function(){ var a=dec(ri(405,989)/100),b=dec(ri(105,Math.floor(a*100)-50)/100); return P("소수 뺄셈",a+" − "+b+" = ?",dec(a-b),String(dec(a-b)),"소수점을 맞추고, 빈 자리는 0으로 채워 빼보세요."); },
    function(){ var d=pick([5,6,7,8,9]),a,b,w1=ri(1,3),w2=ri(1,3);
      do{ a=ri(1,d-1); }while(gcd(a,d)>1);
      do{ b=ri(1,d-1); }while(gcd(b,d)>1);
      var n=(w1*d+a)+(w2*d+b),g2=gcd(n,d),nn=n/g2,dd=d/g2;
      var disp=dd===1?String(nn):(Math.floor(nn/dd)+" "+(nn%dd)+"/"+dd);
      return P("대분수 덧셈",w1+" "+a+"/"+d+" + "+w2+" "+b+"/"+d+" = ?",n/d,disp,"자연수끼리, 분수끼리 따로 더해요. 답은 가분수(예: 17/5)로 입력해도 돼요."); },
    function(){ var a=ri(30,80),b=ri(30,150-a); return P("삼각형의 각","삼각형의 두 각이 "+a+"°와 "+b+"°일 때 나머지 한 각은 몇 도?",180-a-b,(180-a-b)+"°","삼각형 세 각의 합은 180°예요."); },
    function(){ var d=pick([6,8,9,10,12]),a=ri(4,d+3),b=ri(1,3); return P("분수 뺄셈",a+"/"+d+" − "+b+"/"+d+" = ?",(a-b)/d,fracStr(a-b,d),"분모는 그대로 두고 분자끼리 빼요."); },
    function(){ var a=dec(ri(15,95)/10),b=ri(2,9); return P("소수와 자연수",a+" × "+b+" = ?",dec(a*b),String(dec(a*b)),"소수점을 빼고 곱한 뒤, 소수점 아래 자리 수만큼 점을 찍어요."); }
  ]},
{ id:"5-1", grade:5, sem:1, color:"#7b5ea7",
  topics:"약수와 배수 · 약분과 통분 · 분수의 덧셈과 뺄셈",
  example:"2/3 + 1/4 = ?",
  guide:"최대공약수·최소공배수를 배우고, 분모가 다른 분수도 통분해서 계산하게 돼요. 중학교 수학의 토대예요.",
  gens:[
    function(){ var g=ri(3,12),a=g*ri(2,5),b=g*ri(2,5); if(a===b)b+=g; var ans=gcd(a,b);
      return P("최대공약수",a+kkNumPart(a,"과","와")+" "+b+"의 최대공약수는?",ans,null,"두 수를 모두 나눌 수 있는 수 중 가장 큰 수예요."); },
    function(){ var a=ri(4,12),b=ri(4,15); if(a===b)b+=2; return P("최소공배수",a+kkNumPart(a,"과","와")+" "+b+"의 최소공배수는?",lcm(a,b),null,a+"의 배수와 "+b+"의 배수 중 가장 먼저 만나는 수예요."); },
    function(){ var d1=pick([3,4,5,6]),d2=pick([4,5,6,8,10]); if(d1===d2)d2+=1;
      var a=ri(1,d1-1),b=ri(1,d2-1),n=a*d2+b*d1,d=d1*d2;
      return P("분수 덧셈",a+"/"+d1+" + "+b+"/"+d2+" = ?",n/d,fracStr(n,d),"분모를 "+lcm(d1,d2)+kkNumPart(lcm(d1,d2),"으로","로")+" 통분한 뒤 분자끼리 더해요. 답은 약분해서 입력하세요."); },
    function(){ var d1=pick([3,4,6]),d2=pick([4,5,8,10]); if(d1===d2)d2+=2;
      var a=ri(2,d1-1),b=1,n=a*d2-b*d1,d=d1*d2; if(n<=0){a=d1-1;n=a*d2-b*d1;}
      return P("분수 뺄셈",a+"/"+d1+" − "+b+"/"+d2+" = ?",n/d,fracStr(n,d),"통분해서 분모를 같게 만든 뒤 분자끼리 빼요."); },
    function(){ var g=ri(2,9),a,b; do{ a=ri(1,8); b=a+ri(1,6); }while(gcd(a,b)>1); return P("약분",(a*g)+"/"+(b*g)+kkNumPart(a*g,"을","를")+" 약분하면?",a/b,fracStr(a,b),"분자와 분모를 공약수 "+g+kkNumPart(g,"으로","로")+" 나눠보세요."); },
    function(){ var w=ri(6,19),h=ri(4,15); return P("직사각형의 넓이","가로 "+w+"cm, 세로 "+h+"cm인 직사각형의 넓이는 몇 cm²?",w*h,(w*h)+"cm²","가로 × 세로를 계산해보세요. 답은 숫자만 입력하면 돼요."); }
  ]},
{ id:"5-2", grade:5, sem:2, color:"#9b4dca",
  topics:"분수와 소수의 곱셈 · 평균 · 직육면체의 부피",
  example:"2.4 × 3 = ?",
  guide:"분수끼리, 소수끼리 곱하는 법과 평균 구하기, 직육면체의 부피를 배워요. 실생활 계산이 많아지는 학기예요.",
  gens:[
    function(){ var a=dec(ri(12,98)/10),b=ri(3,9); return P("소수 곱셈",a+" × "+b+" = ?",dec(a*b),String(dec(a*b)),"소수점을 빼고 곱한 뒤 소수점 아래 한 자리만큼 점을 찍어요."); },
    function(){ var a=dec(ri(2,9)/10),b=dec(ri(2,9)/10); return P("소수 × 소수",a+" × "+b+" = ?",dec(a*b),String(dec(a*b)),"자연수처럼 곱하고, 소수점 아래 자리 수의 합만큼 점을 찍어요."); },
    function(){ var d1=pick([3,4,5,6]),d2=pick([4,5,6,8]),a=ri(1,d1-1),b=ri(1,d2-1);
      return P("분수 곱셈",a+"/"+d1+" × "+b+"/"+d2+" = ?",(a*b)/(d1*d2),fracStr(a*b,d1*d2),"분자는 분자끼리, 분모는 분모끼리 곱하고 약분해요."); },
    function(){ var m,d1,d2,d3,s1,s2,s3;
      do{ m=ri(70,90); d1=ri(-12,12); d2=ri(-12,12); d3=-(d1+d2);
        s1=m+d1; s2=m+d2; s3=m+d3;
      }while(s1<45||s1>100||s2<45||s2>100||s3<45||s3>100);
      return P("평균","시험 점수가 "+s1+"점, "+s2+"점, "+s3+"점이에요. 평균은 몇 점?",m,m+"점","세 점수를 모두 더한 뒤 3으로 나눠보세요."); },
    function(){ var w=ri(3,9),d=ri(3,8),h=ri(2,7); return P("직육면체의 부피","가로 "+w+"cm, 세로 "+d+"cm, 높이 "+h+"cm인 직육면체의 부피는 몇 cm³?",w*d*h,(w*d*h)+"cm³","가로 × 세로 × 높이를 계산해보세요."); },
    function(){ var a=ri(2,9),d=pick([3,4,5,6,8]); return P("분수 × 자연수",a+" × "+(ri(1,d-1))+"/"+d+" = ?",0,null,""); }
  ]},
{ id:"6-1", grade:6, sem:1, color:"#e5488c",
  topics:"분수와 소수의 나눗셈 · 비와 비율 · 백분율",
  example:"3/4 ÷ 1/2 = ?",
  guide:"분수로 나누는 법과 비·비율·백분율을 배워요. 할인율, 비율처럼 실생활에서 가장 많이 쓰는 개념이에요.",
  gens:[
    function(){ var d1=pick([3,4,5,6]),d2=pick([2,3,4,5]),a=ri(1,d1-1),b=ri(1,d2-1);
      return P("분수 나눗셈",a+"/"+d1+" ÷ "+b+"/"+d2+" = ?",(a*d2)/(d1*b),fracStr(a*d2,d1*b),"나누는 분수의 분자와 분모를 뒤집어 곱해요."); },
    function(){ var b=pick([2,3,4,5,6,8]),q=dec(ri(12,98)/10); var a=dec(q*b);
      return P("소수 나눗셈",a+" ÷ "+b+" = ?",q,String(q),"자연수 나눗셈처럼 나누고 소수점 위치를 맞춰주세요."); },
    function(){ var b=pick([0.2,0.3,0.4,0.6,0.8,0.9]),q=ri(3,19); var a=dec(b*q);
      return P("소수로 나누기",a+" ÷ "+b+" = ?",q,null,"두 수에 10을 곱해 자연수 나눗셈으로 바꿔보세요."); },
    function(){ var whole=pick([20,25,40,50,80,100,200]),pct=pick([10,20,25,30,40,50,60,75,80]);
      var part=whole*pct/100;
      return P("백분율",part+kkNumPart(part,"은","는")+" "+whole+"의 몇 %?",pct,pct+"%","비교하는 양 ÷ 기준량 × 100을 계산해보세요. 답은 숫자만 입력하면 돼요."); },
    function(){ var d=pick([4,6,8,10,12,20]); return P("원의 둘레","지름이 "+d+"cm인 원의 둘레는 몇 cm? (원주율 3.14)",dec(d*3.14),dec(d*3.14)+"cm","지름 × 3.14를 계산해보세요."); },
    function(){ var a=ri(2,9),b=ri(2,9); return P("비와 비율","빨간 구슬 "+a+"개와 파란 구슬 "+b+"개의 비를 빨간 구슬 : 파란 구슬로 나타낼 때 전항은?",a,null,"비 a : b에서 앞의 수 a가 전항이에요."); }
  ]},
{ id:"6-2", grade:6, sem:2, color:"#c2337b",
  topics:"분수와 소수의 혼합계산 · 비례식 · 경우의 수",
  example:"3 : 5 = 12 : □",
  guide:"분수와 소수가 섞인 혼합계산, 비례식과 비례배분, 경우의 수를 배워요. 중학교 수학으로 넘어가는 마지막 단계예요.",
  gens:[
    function(){ var a=ri(2,9),b=ri(2,9),k=ri(2,6); if(a===b)b+=1;
      return P("비례식",a+" : "+b+" = "+(a*k)+" : □",b*k,null,"전항이 "+k+"배가 됐으니 후항도 "+k+"배예요."); },
    function(){ var a=dec(ri(12,95)/10),b=ri(2,9),c=ri(2,20); var ans=dec(a*b-c); if(ans<=0)c=1,ans=dec(a*b-1);
      return P("혼합계산",a+" × "+b+" − "+c+" = ?",ans,String(ans),"곱셈을 먼저 계산하고 그다음 뺄셈을 해요."); },
    function(){ var d=pick([2,4,5,10]),a=ri(1,d-1),decPart=pick([0.25,0.5,0.75,1.5,2.5]);
      var ans=dec(a/d+decPart);
      return P("분수와 소수",a+"/"+d+" + "+decPart+" = ?",ans,String(ans),"분수를 소수로 바꿔서 더해보세요. "+a+"/"+d+" = "+dec(a/d)+kkNumPart(dec(a/d),"이에요","예요")+"."); },
    function(){ var a=ri(2,5),b=ri(2,5),unit=ri(2,9); if(a===b)b+=1;
      var total=(a+b)*unit, big=Math.max(a,b)*unit;
      return P("비례배분",total+kkNumPart(total,"을","를")+" "+a+" : "+b+"의 비로 나눌 때 더 큰 쪽은 얼마?",big,null,"전체를 "+(a+b)+"등분한 한 몫은 "+unit+kkNumPart(unit,"이에요","예요")+"."); },
    function(){ var a=ri(3,8),b=ri(3,8);
      return P("경우의 수","상의 "+a+"벌과 하의 "+b+"벌로 만들 수 있는 옷차림은 몇 가지?",a*b,(a*b)+"가지","상의 선택마다 하의 "+b+"가지를 입을 수 있어요. 곱해보세요."); },
    function(){ var r=pick([2,3,5,10]),h=ri(3,10);
      return P("원기둥의 부피","밑면의 반지름이 "+r+"cm, 높이가 "+h+"cm인 원기둥의 부피는 몇 cm³? (원주율 3.14)",dec(r*r*3.14*h),dec(r*r*3.14*h)+"cm³","반지름 × 반지름 × 3.14 × 높이를 계산해보세요."); }
  ]}
];
/* fix 5-2 last generator (needs a captured numerator) */
LEVELS[9].gens[5]=function(){
  var d=pick([3,4,5,6,8]),a=ri(1,d-1),n=ri(2,9);
  return P("분수 × 자연수",n+" × "+a+"/"+d+" = ?",(n*a)/d,fracStr(n*a,d),"자연수와 분자를 곱하고 약분해요.");
};

/* ================= state ================= */
var state={
  level:null, score:0, streak:0, correct:0, total:0,
  timeLimit:60, deadline:0, timerId:null, locked:false,
  current:null, lastText:"", sound:true, bestStreak:0, bestScore:0, bestKey:"", rank:null, rankKey:""
};
var $=function(id){ return document.getElementById(id); };

/* ================= level select ================= */


/* ================= sound ================= */
var audioCtx=null;
function beep(freq,dur,type){
  if(!state.sound) return;
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==="suspended") audioCtx.resume();
    var o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type||"sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(0.12,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
function soundGood(){ beep(880,.14); setTimeout(function(){beep(1318,.2);},110); }
function soundBad(){ beep(220,.25,"triangle"); }
function soundWin(){ [784,988,1175,1568].forEach(function(f,i){ setTimeout(function(){beep(f,.28);},i*140); }); }

/* ================= game flow ================= */
/* 퀴즈 스크롤 잠금: 게임 화면이 열려 있는 동안 배경 스크롤 고정 */
function kkSetScrollLock(on){
  document.documentElement.classList.toggle("kk-scroll-lock",!!on);
  document.body.classList.toggle("kk-scroll-lock",!!on);
  if(on){ var g=$("game"); if(g) g.scrollTop=0; }
}
var kkFromHistory=false;
function startLevel(id,unit){
  if(!kkFromHistory) history.pushState({kkGame:true,level:id,unit:unit?unit.name:""},"","#"+id);
  kkFromHistory=false;
  state.level={...LEVELS.find(l=>l.id===id),topics:unit.name,gens:unit.gens};
  state.timeLimit=state.level.grade<=2?30:60;
  Array.prototype.forEach.call(document.querySelectorAll(".timer-seg button"),function(b){
    b.classList.toggle("sel",parseInt(b.getAttribute("data-sec"),10)===state.timeLimit);
  });
  state.score=0; state.streak=0; state.correct=0; state.total=0; state.bestStreak=0;
  state.bestKey="kk-best-math-"+id+"-"+(unit?unit.name:"");
  try{ state.bestScore=Number(localStorage.getItem(state.bestKey))||0; }catch(e){ state.bestScore=0; }
  $("home").style.display="none";
  $("game").classList.add("on");
  $("levelTitle").innerHTML=state.level.id+" 단계<small>"+state.level.topics+"</small>";
  document.documentElement.style.setProperty("--c",state.level.color);
  $("qLabel").style.background=state.level.color;
  window.scrollTo(0,0);
  kkSetScrollLock(true);
  state.rank=null; state.rankKey=""; kkTop=null; kkTopKey="";
  updateStats();
  syncRank();
  nextProblem();
}

function recordBest(){
  if(state.total>=10&&state.score>state.bestScore){
    state.bestScore=state.score;
    try{ localStorage.setItem(state.bestKey,String(state.bestScore)); }catch(e){}
    maybeSubmitScore();
    return true;
  }
  return false;
}

/* ================= ranking (Supabase, nickname + device id, no login) ================= */
var SB_URL="https://ustqxqhdnwtqioljobyd.supabase.co";
var SB_KEY="sb_publishable_fVwg5dmS-RJJRJQopPrhaw_3BfN6hRn";
var KK_SUBJECT="math";

function kkCookieGet(name){
  var m=document.cookie.match(new RegExp("(?:^|; )"+name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"=([^;]*)"));
  return m?decodeURIComponent(m[1]):"";
}
function kkCookieSet(name,value){
  try{ document.cookie=name+"="+encodeURIComponent(value)+"; Domain=.kkangdago.com; Path=/; Max-Age=31536000; SameSite=Lax"; }catch(e){}
}
function kkStoreGet(key){
  var v=kkCookieGet(key);
  if(v) return v;
  try{ v=localStorage.getItem(key)||""; }catch(e){ v=""; }
  if(v) kkCookieSet(key,v);
  return v;
}
function kkStoreSet(key,value){
  kkCookieSet(key,value);
  try{ localStorage.setItem(key,value); }catch(e){}
}
function kkDeviceId(){
  var id=kkStoreGet("kk-device-id");
  if(!id){ id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():"d"+Date.now()+Math.random().toString(36).slice(2,12);
    kkStoreSet("kk-device-id",id); }
  return id;
}
function kkGrade(){ var g=parseInt(kkStoreGet("kk-grade"),10); return (g>=1&&g<=7)?g:0; }
function kkPractice(){
  return !!(state.level && kkGrade() && kkGrade()!==state.level.grade);
}
function kkNickname(){ return kkStoreGet("kk-nickname"); }
function kkEsc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function kkRankKey(){ return state.level?KK_SUBJECT+"|"+state.level.id+"|"+state.level.topics:""; }
function sbFetch(path,opts){
  opts=opts||{};
  opts.headers=Object.assign({apikey:SB_KEY,Authorization:"Bearer "+SB_KEY,"Content-Type":"application/json"},opts.headers||{});
  return fetch(SB_URL+"/rest/v1/"+path,opts);
}
function sbCount(filter){
  return sbFetch("scores?select=id&"+filter,{headers:{Prefer:"count=exact",Range:"0-0"}})
    .then(function(r){ var cr=r.headers.get("content-range")||""; var n=Number(cr.split("/")[1]); return isNaN(n)?null:n; });
}

/* ---- 닉네임 표시 + 최고점수 + 단원 목록 점수 (2026-12-26, 최고 기준 2026-12-27) ----
   최고점수는 내 학년 기록 기준으로 본다: 자기 학년 단원은 "이 단원 1위",
   다른 학년 단원(연습/도전)은 "내 학년 기록 중 최고". 학년 미설정이면 단원 학년 기준.
   공식 순위(fetchRank)는 자기 학년 단원만이라 그대로 둔다. */
var kkTop=null, kkTopKey="", kkUnitTops={}, kkUnitTopsGen=0;
function kkUnitName(){ return (typeof kkUnit==="function")?kkUnit():(state.level?state.level.topics:""); }
function kkLevelGrade(lv){ return lv?(lv.grade||parseInt(lv.id,10)||0):0; }
function kkTopGradeFor(lv){ var mine=kkGrade(); return mine?mine:kkLevelGrade(lv); }
function kkGradeName(g){ return g===7?"성인":g+"학년"; }
function kkTopLabelFor(lv){
  var mine=kkGrade(), lg=kkLevelGrade(lv);
  return (mine&&lg&&mine!==lg)?kkGradeName(mine)+" 기록 중 최고":"이 단원 1위";
}
function kkUnitTopLabelFor(lv){
  var mine=kkGrade(), lg=kkLevelGrade(lv);
  return (mine&&lg&&mine!==lg)?kkGradeName(mine)+" 최고":"1위";
}
function kkGradeFilterFor(lv){ var g=kkTopGradeFor(lv); return g?"&player_grade=eq."+g:""; }
function kkTopKeyFor(){ return state.level?kkRankKey()+"|g"+kkTopGradeFor(state.level):""; }
function kkTopLine(){
  if(!state.level) return "";
  var label=kkTopLabelFor(state.level);
  if(kkTopKey!==kkTopKeyFor()||kkTop===null)
    return '<div class="rank-line rank-top">👑 '+label+' 불러오는 중…</div>';
  if(kkTop.error) return "";
  if(kkTop.empty) return '<div class="rank-line rank-top">👑 '+label+' 기록 없음</div>';
  return '<div class="rank-line rank-top">👑 '+label+' <b>'+fmt(kkTop.score)+'점</b> ('+kkEsc(kkTop.nickname)+')</div>';
}
function fetchTop(){
  if(!state.level) return Promise.resolve();
  var key=kkTopKeyFor(), levelId=state.level.id, unitName=kkUnitName();
  var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(state.level.id)
    +"&unit=eq."+encodeURIComponent(kkUnitName())+kkGradeFilterFor(state.level);
  return sbFetch("scores?select=nickname,score&"+base+"&order=score.desc,streak.desc,updated_at.asc&limit=1")
    .then(function(r){ return r.ok?r.json():Promise.reject(new Error("top")); })
    .then(function(rows){
      if(kkTopKeyFor()!==key) return;
      kkTop=(rows&&rows[0])?{nickname:rows[0].nickname,score:rows[0].score}:{empty:true};
      kkTopKey=key;
      if(kkTop.empty) delete kkUnitTops[levelId+"|"+unitName];
      else kkUnitTops[levelId+"|"+unitName]={nickname:kkTop.nickname,score:kkTop.score};
      renderBanner();
    })
    .catch(function(){ if(kkTopKeyFor()===key){ kkTop={error:true}; kkTopKey=key; renderBanner(); } });
}
function kkMyBestFor(levelId,unitName){
  var k=(KK_SUBJECT==="math"?"kk-best-math-":"kk-best-"+KK_SUBJECT+"-")+levelId+"-"+unitName;
  try{ return Number(localStorage.getItem(k))||0; }catch(e){ return 0; }
}
function kkPaintUnitRanks(){
  var btns=document.querySelectorAll(".challenge");
  Array.prototype.forEach.call(btns,function(btn){
    try{
      var lv=null, unitName="";
      if(btn.getAttribute("data-term")!==null && typeof stages!=="undefined"){
        var ti=Number(btn.getAttribute("data-term"));
        lv=LEVELS[ti]; unitName=stages[ti][Number(btn.getAttribute("data-unit"))].name;
      }else if(btn.getAttribute("data-level")){
        var lid=btn.getAttribute("data-level");
        lv=LEVELS.filter(function(l){ return l.id===lid; })[0];
        unitName=btn.getAttribute("data-unit")||"";
      }
      if(!lv||!unitName) return;
      var row=btn.closest?btn.closest(".unit"):null;
      var span=row?row.querySelector("span"):null;
      if(!span) return;
      var mine=kkMyBestFor(lv.id,unitName);
      var top=kkUnitTops[lv.id+"|"+unitName];
      var parts=[];
      if(top) parts.push("🥇 "+kkUnitTopLabelFor(lv)+" "+fmt(top.score)+"점 ("+top.nickname+")");
      if(mine>0) parts.push("🏆 내 최고 "+fmt(mine)+"점");
      var em=span.querySelector(".unit-rank");
      if(!parts.length){ if(em) em.remove(); return; }
      if(!em){ em=document.createElement("em"); em.className="unit-rank"; span.appendChild(em); }
      em.textContent=parts.join("\n"); /* kk-unit-two-lines */
    }catch(e){}
  });
}
function kkLoadUnitTops(){
  if(typeof LEVELS==="undefined") return;
  var gen=++kkUnitTopsGen;
  LEVELS.forEach(function(lv){
    var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(lv.id)+kkGradeFilterFor(lv);
    sbFetch("scores?select=unit,nickname,score&"+base+"&order=score.desc,streak.desc&limit=100")
      .then(function(r){ return r.ok?r.json():[]; })
      .then(function(rows){
        if(gen!==kkUnitTopsGen) return;
        (rows||[]).forEach(function(r){
          var k=lv.id+"|"+r.unit;
          if(!kkUnitTops[k]) kkUnitTops[k]={nickname:r.nickname,score:r.score};
        });
        kkPaintUnitRanks();
      }).catch(function(){});
  });
}
(function(){
  var st=document.createElement("style");
  st.textContent=".best-banner{overflow-wrap:break-word;word-break:keep-all}"
    +".best-banner .rank-nick{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;font-size:clamp(15px,4.2vw,18px);line-height:1.3;margin-bottom:1px;overflow-wrap:anywhere}"
    +".best-banner .rank-top{opacity:.92}"
    +".best-banner .rank-btn{white-space:nowrap}"
    +".unit span{flex-wrap:wrap}"
    +".unit .unit-rank{flex-basis:100%;font-style:normal;font-size:12px;font-weight:600;color:#667998;line-height:1.45;white-space:pre-line;word-break:keep-all;overflow-wrap:anywhere}";
  document.head.appendChild(st);
  setTimeout(function(){ kkPaintUnitRanks(); kkLoadUnitTops(); },0);
  ["backBtn","changeBtn"].forEach(function(bid){
    var b=document.getElementById(bid);
    if(b) b.addEventListener("click",function(){ setTimeout(kkPaintUnitRanks,80); });
  });
  window.addEventListener("popstate",function(){ setTimeout(kkPaintUnitRanks,80); });
})();

function renderBanner(){
  var banner=$("bestBanner"); if(!banner) return;
  var best=Math.max(state.bestScore,state.score);
  var line1=best>0?"🏆 내 최고점수 <b>"+fmt(best)+"점</b>":"🏆 내 최고점수 기록 없음";var rankLine="";
  var line2="";
  if(kkPractice()){
    line2=kkGrade()>state.level.grade?"연습 모드예요. 코인은 절반만 쌓이고, 순위는 자기 학년 단원에서만 올라가요":"도전 모드예요. 점수는 같고 코인 보너스가 붙어요. 순위는 자기 학년 단원에서만 올라가요";
  }else if(state.rank && state.rankKey===kkRankKey()){
    rankLine="🎖️ <b>"+state.rank.rank+"위</b> / 전체 "+fmt(Math.max(state.rank.total,state.rank.rank))+"명";
    if(state.rank.nextScore!=null)
      line2="⬆️ "+(state.rank.rank-1)+"위 "+kkEsc(state.rank.nextName)+"("+fmt(state.rank.nextScore)+"점)까지 <b>"+fmt(state.rank.nextScore-state.bestScore+10)+"점</b> 남았어요";
    else if(state.rank.total>1) line2="👑 현재 1등이에요. 기록을 지켜보세요!";
    else line2="👑 이 단원 첫 기록이에요!";
  }else if(!kkNickname()){
    line2='<button type="button" class="rank-btn" onclick="askNickname(true)">닉네임 정하고 내 순위 보기</button>';
  }else if(state.bestScore<=0){
    line2="";
  }else{
    line2="순위 불러오는 중…";
  }
  var nickLine=kkNickname()?'<button type="button" class="kk-nick-btn" onclick="askNickname(true)" aria-label="닉네임 바꾸기" title="닉네임 바꾸기">👤 <b>'+kkEsc(kkNickname())+'</b> 님 <span aria-hidden="true">✏️</span></button>':'<button type="button" class="kk-nick-btn" onclick="askNickname(true)" aria-label="닉네임 정하기" title="닉네임 정하기">👤 닉네임 정하기 <span aria-hidden="true">✏️</span></button>';
  banner.innerHTML='<div class="kk-banner-col kk-banner-left"><span class="rank-main">'+line1+'</span>'+(rankLine?'<span class="rank-rank">'+rankLine+'</span>':"")+((kkTopLine()).replace("이 단원 1위","1위").replace("이 단계 1위","1위").replace(" · 내 기록이에요"," · 내 기록"))+'</div><div class="kk-banner-col kk-banner-right">'+nickLine+(window.kkCoinChipHTML?window.kkCoinChipHTML():"")+'</div>'+(line2&&line2.indexOf("닉네임 정하고")<0?'<div class="rank-line kk-banner-foot">'+line2+"</div>":"");
}
function fetchRank(){
  if(!state.level||state.bestScore<=0||!kkNickname()){ renderBanner(); return Promise.resolve(); }
  var key=kkRankKey();
  var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(state.level.id)+"&unit=eq."+encodeURIComponent(state.level.topics)+"&player_grade=eq."+state.level.grade;
  return Promise.all([
    sbCount(base+"&score=gt."+state.bestScore),
    sbCount(base),
    sbFetch("scores?select=nickname,score&"+base+"&score=gt."+state.bestScore+"&order=score.asc&limit=1")
      .then(function(r){ return r.ok?r.json():[]; })
  ]).then(function(res){
    if(kkRankKey()!==key) return;
    var greater=res[0], total=res[1], next=(res[2]&&res[2][0])||null;
    if(greater==null) return;
    state.rank={rank:greater+1,total:total||0,nextName:next?next.nickname:"",nextScore:next?next.score:null};
    state.rankKey=key;
    renderBanner();
  }).catch(function(){});
}
function submitScore(){
  if(!state.level||state.bestScore<=0||!kkNickname()||!kkGrade()){ renderBanner(); return Promise.resolve(); }
  var row={device_id:kkDeviceId(),nickname:kkNickname(),subject:KK_SUBJECT,
    level:state.level.id,unit:state.level.topics,score:state.bestScore,
    streak:Math.min(state.bestStreak||0,10),player_grade:kkGrade(),updated_at:new Date().toISOString()};
  return sbFetch("scores?on_conflict=device_id,subject,level,unit",{
    method:"POST",
    headers:{Prefer:"resolution=merge-duplicates,return=minimal"},
    body:JSON.stringify(row)
  }).then(function(){ fetchTop(); return fetchRank(); }).catch(function(){});
}
function syncRank(){
  if(!state.level) return;
  fetchTop();
  if(kkNickname()&&state.bestScore>0) submitScore();
  else fetchRank();
}
function maybeSubmitScore(){
  if(!state.level||state.bestScore<=0) return;
  if(kkNickname()){ submitScore(); return; }
  var asked=false;
  try{ asked=sessionStorage.getItem("kk-nick-asked-record")==="1"; }catch(e){}
  if(!asked && $("game").classList.contains("on")) askNickname(false,"record");
  renderBanner();
}
var KK_BAD=["시발","씨발","병신","개새","좆","존나","fuck","shit","bitch"];
function askNickname(manual,context){
  if(document.getElementById("nickModal")) return;
  var wrap=document.createElement("div");
  wrap.id="nickModal"; wrap.className="nick-modal";
  wrap.innerHTML='<div class="nick-card"><div class="nick-title">닉네임을 정해주세요</div><p class="kk-privacy-notice" style="margin:8px 0 12px;color:#555;font-size:14px;line-height:1.5">닉네임·학년·점수는 서버에 저장돼 순위표에 보여요. 실명은 쓰지 마세요. 보호자와 함께 정해주세요. 정하지 않으면 브라우저에만 저장돼요.</p>'+
    '<p>순위에 이 이름이 떠요. 로그인 없이 한 번만 정하면 돼요.</p>'+
    '<input id="nickInput" maxlength="12" autocomplete="off" />'+
    '<div class="nick-grade-label">내 학년</div><div class="nick-grades" id="nickGrades">'+
    [1,2,3,4,5,6].map(function(g){return '<button type="button" data-grade="'+g+'">'+g+'학년</button>';}).join("")+
    '<button type="button" data-grade="7">성인</button></div>'+
    '<div class="nick-err" id="nickErr"></div>'+
    '<div class="nick-btns"><button type="button" id="nickLater">나중에</button>'+
    '<button type="button" id="nickOk" class="nick-ok">시작하기</button></div></div>';
  document.body.appendChild(wrap);
  var input=document.getElementById("nickInput");
  input.value=kkNickname();
  var selGrade=kkGrade();
  var gradeBtns=wrap.querySelectorAll("#nickGrades button");
  function paintGrades(){ gradeBtns.forEach(function(b){ b.classList.toggle("sel",parseInt(b.getAttribute("data-grade"),10)===selGrade); }); }
  gradeBtns.forEach(function(b){ b.onclick=function(){ selGrade=parseInt(b.getAttribute("data-grade"),10); paintGrades(); }; });
  paintGrades();
  setTimeout(function(){ input.focus(); },50);
  function close(){ wrap.remove(); }
  document.getElementById("nickLater").onclick=function(){
    try{ sessionStorage.setItem("kk-nick-asked-"+(context||"manual"),"1"); }catch(e){}
    close(); renderBanner();
  };
  document.getElementById("nickOk").onclick=function(){
    var name=input.value.trim().replace(/\s+/g," ");
    var err=document.getElementById("nickErr");
    if(!name){ err.textContent="이름을 입력해주세요."; return; }
    if(!selGrade){ err.textContent="학년을 골라주세요."; return; }
    var low=name.toLowerCase();
    for(var i=0;i<KK_BAD.length;i++) if(low.indexOf(KK_BAD[i])>=0){ err.textContent="다른 이름으로 정해주세요."; return; }
    err.textContent="이름 확인 중…";
    sbFetch("profiles?select=device_id&nickname=eq."+encodeURIComponent(name))
      .then(function(r){ return r.ok?r.json():[]; })
      .then(function(rows){
        if(rows.length&&rows[0].device_id!==kkDeviceId()){ err.textContent="이미 쓰는 이름이에요. 다른 이름으로 정해주세요."; return null; }
        return sbFetch("profiles?on_conflict=device_id",{method:"POST",
          headers:{Prefer:"resolution=merge-duplicates,return=minimal"},
          body:JSON.stringify({device_id:kkDeviceId(),nickname:name,grade:selGrade,updated_at:new Date().toISOString()})});
      })
      .then(function(r){
        if(!r) return;
        if(r.status===409){ err.textContent="이미 쓰는 이름이에요. 다른 이름으로 정해주세요."; return; }
        kkStoreSet("kk-nickname",name); kkStoreSet("kk-grade",String(selGrade));
        close();
        kkUnitTops={}; kkTop=null; kkTopKey="";
        kkLoadUnitTops(); kkPaintUnitRanks();
        if(state.bestScore>0) submitScore();
        else { if(state.level) fetchTop(); renderBanner(); }
      })
      .catch(function(){ err.textContent="연결이 안 돼요. 잠시 뒤 다시 해주세요."; });
  };
  input.addEventListener("keydown",function(e){ if(e.key==="Enter") document.getElementById("nickOk").click(); });
}

function goHome(fromHistory){
  if(!fromHistory && history.state && history.state.kkGame){ history.back(); return; }
  recordBest();
  stopTimer();
  $("overlay").classList.remove("on");
  $("game").classList.remove("on");
  kkSetScrollLock(false);
  $("home").style.display="";
  window.scrollTo(0,0);
}
function updateStats(){
  $("scoreV").textContent=fmt(state.score);
  renderBanner();
  $("streakV").textContent=state.total;
  $("correctV").textContent=state.correct;
  var dots="";
  for(var i=0;i<10;i++) dots+='<i class="'+(i<state.total?"fill":"")+'"></i>';
  $("streakDots").innerHTML=dots;
}
function nextProblem(){
  var p,tries=0;
  do{ p=pick(state.level.gens)(); tries++; }while(p.text===state.lastText && tries<50);
  state.lastText=p.text;
  state.current=p;
  state.locked=false;
  $("qLabel").textContent=p.label;
  $("qText").textContent=(p.label==="문장제 심화")?p.text.replace(/\. /g,".\n"):p.text;/*kk-math-sentence-lines*/
  $("qText").className="q-text"+(p.text.length>95?" xxlong":p.text.length>55?" xlong":p.text.length>26?" long":"");
  $("qSub").textContent=p.sub||"";
  $("fbMsg").textContent=""; $("fbMsg").className="msg";
  $("fbDetail").innerHTML=""; $("fbAction").innerHTML="";
  $("hintText").textContent=""; state.hintUsed=false; $("hintBtn").style.display="";
  renderAnswerInputs(p);
  startTimer();
  var first=document.querySelector(".ans-input");
  if(first && window.innerWidth>760) first.focus();
}
function renderAnswerInputs(p){
  var row=$("answerRow"), html="";
  if(p.kind==="rem"){
    html='<div class="ans-field"><label for="ansQ">몫</label><input class="ans-input small" id="ansQ" inputmode="none" autocomplete="off" /></div>'+
         '<div class="ans-field"><label for="ansR">나머지</label><input class="ans-input small" id="ansR" inputmode="none" autocomplete="off" /></div>';
  }else{
    html='<div class="ans-field"><label for="ansMain">정답</label><input class="ans-input" id="ansMain" inputmode="none" autocomplete="off" placeholder="?" /></div>';
  }
  html+='<button class="check-btn" id="checkBtn" type="submit">정답 확인</button>';
  row.innerHTML=html;
  Array.prototype.forEach.call(row.querySelectorAll(".ans-input"),function(inp){
    inp.addEventListener("focus",function(){ activeInput=inp; });
  });
  activeInput=row.querySelector(".ans-input");
partKey.disabled=p.kind==="rem";
partKey.textContent="분수";partKey.setAttribute("aria-label","분수 입력");
if(String(p.display).includes("/"))setFraction(true,false);
}

/* ================= timer ================= */
function startTimer(){
  stopTimer();
  var bar=$("timerBar"), fill=$("timerFill"), sec=$("timerSec");
  if(state.timeLimit===0){
    bar.classList.add("off"); bar.classList.remove("low");
    fill.style.width="100%"; sec.textContent="시간제한 없음"; sec.classList.remove("low");
    return;
  }
  bar.classList.remove("off","low"); sec.classList.remove("low");
  state.effLimit=state.timeLimit*((state.current&&state.current.timeMul)||1);
  state.deadline=Date.now()+state.effLimit*1000;
  tick();
  state.timerId=setInterval(tick,100);
  function tick(){
    var remain=Math.max(0,state.deadline-Date.now());
    var s=Math.ceil(remain/1000);
    fill.style.width=(remain/(state.effLimit*1000)*100)+"%";
    sec.textContent=s+"초";
    if(s<=10){ bar.classList.add("low"); sec.classList.add("low"); }
    if(remain<=0){ stopTimer(); onTimeout(); }
  }
}
function stopTimer(){ if(state.timerId){ clearInterval(state.timerId); state.timerId=null; } }
function remainSec(){
  if(state.timeLimit===0) return 0;
  return Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
}

/* ================= answering ================= */
function parseAnswer(str){
  if(str==null) return null;
  str=String(str).trim().replace(/,/g,"").replace(/%$/,"").replace(/°$/,"");
  if(!str) return null;
  var mixed=str.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if(mixed){
    var w=parseInt(mixed[1],10),n=parseInt(mixed[2],10),d=parseInt(mixed[3],10);
    if(d===0) return null;
    return w+(w<0?-1:1)*(n/d);
  }
  var frac=str.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if(frac){
    var den=parseFloat(frac[2]);
    if(den===0) return null;
    return parseFloat(frac[1])/den;
  }
  var num=Number(str);
  return isNaN(num)?null:num;
}
function checkAnswer(){
  if(state.locked||!state.current) return;
  var p=state.current, ok=false;
  if(p.kind==="rem"){
    var qv=parseAnswer($("ansQ").value), rv=parseAnswer($("ansR").value);
    if(qv===null||rv===null){ nudge("몫과 나머지를 모두 입력하세요."); return; }
    ok=(qv===p.q && rv===p.r);
    markInput($("ansQ"),qv===p.q); markInput($("ansR"),rv===p.r);
  }else{
    const d=$("denom"),topValue=$("ansMain").value.trim();
    if(d&&(!topValue||!d.value.trim()||Number(d.value)===0)){nudge("분자와 분모를 채워 주세요. 분모에는 0을 쓸 수 없어요.");return}
    var v=parseAnswer(topValue+(d?"/"+d.value:""));
    if(v===null){ nudge("정답을 입력하세요. 분수는 위에 분자, 아래에 분모를 입력해요."); return; }
    ok=Math.abs(v-p.answer)<0.0011;
    markInput($("ansMain"),ok);if(d)markInput(d,ok);
  }
  state.locked=true;
  stopTimer();
  state.total++;
  if(ok) onCorrect(); else onWrong(false);
}
function markInput(inp,ok){ inp.classList.add(ok?"right":"wrong"); inp.readOnly=true; }
function nudge(msg){
  $("fbMsg").textContent=""; $("fbDetail").textContent=msg;
  var card=$("qCard"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
}
function onCorrect(){
  state.correct++;
  state.streak++;
  if(window.kkCoinEarn)window.kkCoinEarn(1+(state.streak%3===0?2:0)+(state.total>=10&&state.correct>=10?10:0));
  state.bestStreak=Math.max(state.bestStreak,state.streak);
  var ratio=state.timeLimit===0?0:Math.max(0,Math.min(1,(state.deadline-Date.now())/((state.effLimit||state.timeLimit)*1000)));var speedBonus=Math.round(900*ratio*ratio);var streakBonus=(state.streak-1)*10;var gained=100+speedBonus+streakBonus;/*kk-bigscore*/ var extra=state.streak%3===0?" 3연속 보너스 코인!":"";if(state.streak%3===0&&state.streak<10){gained+=50;extra+=" 3연속 보너스 +50점!";}
  var mult=(state.current&&state.current.mult)||1;
  var challenge=!!(kkGrade()&&state.level&&kkGrade()<state.level.grade);
  if(challenge) mult=mult*1.2;
  if(mult!==1){ gained=Math.round(gained*mult); extra+=" "+(challenge?"위 학년 도전 보너스":"심화 문제")+" "+(Math.round(mult*100)/100)+"배 점수"+(challenge?"!":"·코인!");/*kk-coin-advanced*/ }
  if(state.hintUsed){gained=Math.round(gained/2);extra+=" 힌트 사용으로 득점 1/2!";}/*kk-hint-half*/state.score+=gained;
  updateStats();
  soundGood();
  var card=$("qCard"); card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
  var praise=pick(["정답이에요!","맞혔어요!","완벽해요!","그렇죠!","멋져요!"]);
  $("fbMsg").textContent=praise+" +"+gained+"점 (기본 100 + 속도 보너스 "+speedBonus+(streakBonus?" + 연속 "+streakBonus:"")+")"+(state.hintUsed?" · 힌트 득점 1/2":"")+" · 지금 "+state.score+"점";
  $("fbMsg").className="msg good";
  $("fbDetail").innerHTML=state.total>=10?"10문제 완료!":("연속 <b>"+state.streak+"문제</b>째 맞히는 중이에요."+extra);
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  if(state.total>=10){ setTimeout(celebrate,700); }
  else setTimeout(nextProblem,1100);
}
function onWrong(timeout){
  state.streak=0;
  updateStats();
  soundBad();
  var card=$("qCard"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
  $("fbMsg").textContent=(timeout?"시간이 다 됐어요":"아쉬워요")+" L을 가져가~~ 줴줴이야~";
  $("fbMsg").className="msg bad";
  $("fbDetail").innerHTML="정답은 <b>"+state.current.display+"</b>이에요. 지금 <b>"+state.score+"점</b> · "+state.total+" / 10문제예요."+
    (state.current.hint?"<br />"+state.current.hint:"");
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  $("fbAction").innerHTML='<button type="button" class="next-btn" id="nextBtn">'+(state.total>=10?"결과 보기":"다음 문제 →")+'</button>';
  $("nextBtn").addEventListener("click",function(){if(state.total>=10)celebrate();else nextProblem();});
  $("nextBtn").focus();
}
function onTimeout(){
  if(state.locked) return;
  state.locked=true; state.total++;
  Array.prototype.forEach.call(document.querySelectorAll(".ans-input"),function(i){ i.readOnly=true; i.classList.add("wrong"); });
  onWrong(true);
}
function celebrate(){
  soundWin();
  var isBest=recordBest(); updateStats();
  $("celebText").innerHTML=(state.correct>=10?'<span class="meme-big">줴줴이야~</span>':'')+state.level.id+" 단계 10문제 중 <b>"+state.correct+"문제</b> 맞혔어요.<br />점수는 <b>"+state.score+"점</b>"+(isBest?" 최고 기록이에요!":" (최고 "+state.bestScore+"점)이에요.");
  $("overlay").classList.add("on");
  var colors=["#ff6b5e","#ffc93c","#2ec4a6","#3a86ff","#e5488c"];
  for(var i=0;i<60;i++){
    var c=document.createElement("div");
    c.className="confetti";
    c.style.left=(Math.random()*100)+"vw";
    c.style.background=pick(colors);
    c.style.animation="fall "+(2.2+Math.random()*1.8)+"s ease-in "+(Math.random()*0.7)+"s forwards";
    document.body.appendChild(c);
    (function(el){ setTimeout(function(){ el.remove(); },5200); })(c);
  }
}

/* ================= keypad ================= */
var activeInput=null;
function renderKeypad(){
  var keys=["7","8","9","⌫","4","5","6","/","1","2","3",".","0","-","C","↵"];
  $("keypad").innerHTML=keys.map(function(k){
    var fn=["⌫","/",".","-","C","↵"].indexOf(k)>=0;
    return '<button type="button" class="key'+(fn?" fn":"")+'" data-key="'+k+'" aria-label="'+
      (k==="⌫"?"지우기":k==="C"?"모두 지우기":k==="↵"?"정답 제출":k)+'">'+k+'</button>';
  }).join("");
  Array.prototype.forEach.call($("keypad").querySelectorAll(".key"),function(btn){
    btn.addEventListener("click",function(){ pressKey(btn.getAttribute("data-key")); });
  });
}
function pressKey(k){
 if(k==="/"){setFraction(!$("denom"));return}
 if(k==="C"&&$("denom")&&!$("denom").readOnly){$("denom").value="";$("ansMain").value="";$("ansMain").focus();return}
  if(k==="↵"){ checkAnswer(); return; }
  var inp=activeInput&&document.contains(activeInput)?activeInput:document.querySelector(".ans-input");
  if(!inp||inp.readOnly) return;
  if(k==="⌫") inp.value=inp.value.slice(0,-1);
  else if(k==="C") inp.value="";
  else if(inp.value.length<14) inp.value+=k;
  inp.focus({preventScroll:true});
}

/* ================= events ================= */
$("answerForm").addEventListener("submit",function(e){ e.preventDefault(); checkAnswer(); });
$("backBtn").addEventListener("click",goHome);
$("changeBtn").addEventListener("click",goHome);
$("againBtn").addEventListener("click",function(){
  $("overlay").classList.remove("on");
  state.streak=0; state.score=0; state.correct=0; state.total=0; updateStats(); nextProblem();
});
$("hintBtn").addEventListener("click",function(){state.hintUsed=true;
  $("hintText").textContent=state.current&&state.current.hint?state.current.hint:"천천히 한 단계씩 계산해보세요.";
});
$("soundBtn").addEventListener("click",function(){
  state.sound=!state.sound;
  this.textContent=state.sound?"🔊":"🔇";
  if(state.sound) beep(880,.12);
});
Array.prototype.forEach.call(document.querySelectorAll(".timer-seg button"),function(btn){
  btn.addEventListener("click",function(){
    Array.prototype.forEach.call(document.querySelectorAll(".timer-seg button"),function(b){ b.classList.remove("sel"); });
    btn.classList.add("sel");
    state.timeLimit=parseInt(btn.getAttribute("data-sec"),10);
    if(state.current&&!state.locked) startTimer();
  });
});
document.addEventListener("keydown",function(e){
  if(!$("game").classList.contains("on")) return;
  if($("overlay").classList.contains("on")) return;
  var tag=(e.target&&e.target.tagName)||"";
  if(tag==="INPUT") return;
  if(/^[0-9.\/-]$/.test(e.key)) pressKey(e.key);
  else if(e.key==="Backspace") pressKey("⌫");
  else if(e.key==="Enter") checkAnswer();
});


renderKeypad();

const mathMode=document.body.classList.contains("math");
const guides=[["9까지의 수","수의 순서와 크기 비교","한 자리 덧셈","한 자리 뺄셈","10의 짝꿍"],["100까지의 수","받아올림 덧셈","받아내림 뺄셈","몇십의 덧셈과 뺄셈"],["세 자리 수","두 자리 덧셈","두 자리 뺄셈","곱셈의 기초"],["구구단","네 자리 수","시간 계산","곱셈 활용"],["세 자리 덧셈과 뺄셈","나눗셈의 기초","두 자리 ÷ 한 자리","분수의 기초"],["두 자리 × 한 자리, 두 자리 × 두 자리","세 자리 ÷ 한 자리","나머지가 있는 나눗셈","분수의 덧셈과 뺄셈"],["큰 수","세 자리 × 두 자리","두 자리 수로 나누기","각도"],["분수의 덧셈과 뺄셈","소수의 덧셈과 뺄셈","삼각형의 각","소수 × 자연수"],["약수와 배수","최대공약수와 최소공배수","약분과 통분","분수의 덧셈과 뺄셈","다각형의 넓이"],["분수의 곱셈","소수의 곱셈","평균","직육면체의 부피"],["분수의 나눗셈","소수의 나눗셈","비와 비율","백분율","원의 둘레와 넓이"],["분수와 소수의 혼합계산","비례식","비례배분","경우의 수","원기둥의 부피"]];
const groupsByTerm=[
[[3],[4],[0],[1],[2]],[[4,5],[0],[1],[2,3]],
[[5,2],[0],[1],[3,4]],[[0,1],[2,4],[3],[5]],
[[0,1],[2],[3],[4]],[[2,3],[0],[1],[4]],
[[2,3],[0],[1],[4,5]],[[2,4],[0,1],[3],[5]],
[[],[0,1],[4],[2,3],[5]],[[2,5],[0,1],[3],[4]],
[[0],[1,2],[5],[3],[4]],[[1,2],[0],[3],[4],[5]]];

/* ================= 문장제 심화 (저학년 짧게, 고학년 길게, 1.5배 점수) ================= */
var KK_NAMES=["민준","서연","지호","하은","도윤","수아","예준","지아","시우","연우"];
var KK_ITEMS=[["구슬","개"],["스티커","장"],["사탕","개"],["연필","자루"],["카드","장"],["딱지","개"]];
function kkSubj(n){ var c=n.charCodeAt(n.length-1)-0xAC00; return n+((c>=0&&c%28!==0)?"이는":"는"); }
function kkPart(w,withB,withoutB){ var c=w.charCodeAt(w.length-1)-0xAC00; return (c>=0&&c%28!==0)?withB:withoutB; }
function W(text,answer,display,hint,grade){
  var p=P("문장제 심화",text,answer,display,hint);
  p.mult=1.5; p.timeMul=grade<=2?2:1.5;
  return p;
}
var WP=[
[ // 1-1
 function(){ var n=pick(KK_NAMES),it=pick(KK_ITEMS),a=ri(2,6),b=ri(1,9-a);
   return W(kkSubj(n)+" "+it[0]+" "+a+it[1]+kkPart(it[1],"이","가")+" 있어요. "+b+it[1]+kkPart(it[1],"을","를")+" 더 받으면 모두 몇 "+it[1]+"일까요?",a+b,(a+b)+it[1],a+"에 "+b+kkNumPart(b,"을","를")+" 더해요.",1); },
 function(){ var n=pick(KK_NAMES),it=pick(KK_ITEMS),a=ri(4,9),b=ri(1,a-1);
   return W(kkSubj(n)+" "+it[0]+" "+a+it[1]+" 중 "+b+it[1]+kkPart(it[1],"을","를")+" 친구에게 줬어요. 남은 "+it[0]+kkPart(it[0],"은","는")+" 몇 "+it[1]+"일까요?",a-b,(a-b)+it[1],a+"에서 "+b+kkNumPart(b,"을","를")+" 빼요.",1); }
],
[ // 1-2
 function(){ var n=pick(KK_NAMES),it=pick(KK_ITEMS),a=ri(6,9),b=ri(11-a,9);
   return W(kkSubj(n)+" "+it[0]+" "+a+it[1]+kkPart(it[1],"을","를")+" 가지고 있고, 동생은 "+b+it[1]+kkPart(it[1],"을","를")+" 가지고 있어요. 둘을 합치면 몇 "+it[1]+"일까요?",a+b,(a+b)+it[1],"먼저 10을 만들어 더해요.",1); },
 function(){ var n=pick(KK_NAMES),a=ri(12,18),b=ri(3,9);
   return W("교실에 학생이 "+a+"명 있어요. "+b+"명이 운동장으로 나가면 교실에는 몇 명이 남을까요?",a-b,(a-b)+"명",a+"에서 "+b+kkNumPart(b,"을","를")+" 빼요.",1); }
],
[ // 2-1
 function(){ var n=pick(KK_NAMES),it=pick(KK_ITEMS),a=ri(25,68),b=ri(14,29);
   return W(kkSubj(n)+" "+it[0]+" "+a+it[1]+kkPart(it[1],"을","를")+" 모았어요. 오늘 "+b+it[1]+kkPart(it[1],"을","를")+" 더 모으면 모두 몇 "+it[1]+kkPart(it[1],"이","가")+" 될까요?",a+b,(a+b)+it[1],"일의 자리부터 더해요.",2); },
 function(){ var a=ri(3,9),b=ri(3,9);
   return W("한 상자에 사과가 "+a+"개씩 들어 있어요. "+b+"상자에는 사과가 모두 몇 개 들어 있을까요?",a*b,(a*b)+"개",a+kkNumPart(a,"을","를")+" "+b+"번 더한 것과 같아요.",2); }
],
[ // 2-2
 function(){ var n=pick(KK_NAMES),it=pick(KK_ITEMS),a=ri(34,89),b=ri(15,38),c=ri(11,29);
   return W(kkSubj(n)+" "+it[0]+" "+a+it[1]+" 중 "+b+it[1]+kkPart(it[1],"을","를")+" 동생에게 주고, "+c+it[1]+kkPart(it[1],"을","를")+" 새로 샀어요. 지금 "+it[0]+kkPart(it[0],"은","는")+" 몇 "+it[1]+"일까요?",a-b+c,(a-b+c)+it[1],"먼저 빼고, 그다음 더해요.",2); },
 function(){ var a=ri(2,9),b=ri(2,9);
   return W("학생 "+(a*b)+"명이 한 줄에 "+a+"명씩 서면 모두 몇 줄이 될까요?",b,b+"줄",(a*b)+" 안에 "+a+kkNumPart(a,"이","가")+" 몇 번 들어가는지 생각해요.",2); }
],
[ // 3-1
 function(){ var a=ri(3,9),b=ri(12,49);
   return W("한 봉지에 사탕이 "+b+"개씩 들어 있어요. "+a+"봉지를 사면 사탕은 모두 몇 개일까요?",a*b,(a*b)+"개",b+" × "+a+kkNumPart(a,"을","를")+" 계산해요.",3); },
 function(){ var b=ri(3,9),q=ri(6,19);
   return W("귤 "+(b*q)+"개를 한 상자에 "+b+"개씩 담으려고 해요. 상자는 몇 개 필요할까요?",q,q+"개",(b*q)+" ÷ "+b+kkNumPart(b,"을","를")+" 계산해요.",3); },
 function(){ var n=pick(KK_NAMES),a=ri(126,489),b=ri(118,396);
   return W(kkSubj(n)+" 첫날 줄넘기를 "+a+"번, 둘째 날 "+b+"번 했어요. 이틀 동안 모두 몇 번 했을까요?",a+b,(a+b)+"번","일의 자리부터 차례로 더해요.",3); }
],
[ // 3-2
 function(){ var a=ri(12,39),b=ri(12,39);
   return W("한 줄에 의자가 "+a+"개씩 "+b+"줄 놓여 있어요. 의자는 모두 몇 개일까요?",a*b,(a*b)+"개",a+" × "+b+kkNumPart(b,"을","를")+" 계산해요.",3); },
 function(){ var b=ri(3,9),q=ri(24,89);
   return W("책 "+(b*q)+"권을 책꽂이 "+b+"칸에 똑같이 나눠 꽂으면 한 칸에 몇 권씩 꽂을 수 있을까요?",q,q+"권",(b*q)+" ÷ "+b+kkNumPart(b,"을","를")+" 계산해요.",3); },
 function(){ var d=pick([4,5,6,8]),a=ri(1,d-1),b=ri(1,d-a);
   return W("피자 한 판 중 동생이 "+a+"/"+d+kkNumPart(a,"을","를")+" 먹고, 형이 "+b+"/"+d+kkNumPart(b,"을","를")+" 먹었어요. 두 사람이 먹은 양은 전체의 얼마일까요?",(a+b)/d,fracStr(a+b,d),"분모는 그대로, 분자끼리 더해요.",3); }
],
[ // 4-1
 function(){ var a=ri(124,489),b=ri(12,49);
   return W("공장에서 하루에 장난감을 "+a+"개씩 만들어요. "+b+"일 동안 만들면 모두 몇 개가 될까요?",a*b,fmt(a*b)+"개",a+" × "+b+kkNumPart(b,"을","를")+" 계산해요.",4); },
 function(){ var b=ri(12,39),q=ri(12,49);
   return W("연필 "+fmt(b*q)+"자루를 한 상자에 "+b+"자루씩 담으면 상자는 몇 개 필요할까요?",q,q+"개",fmt(b*q)+" ÷ "+b+kkNumPart(b,"을","를")+" 계산해요.",4); },
 function(){ var a=ri(35,85),b=ri(25,75);
   return W("삼각형의 두 각이 "+a+"°와 "+b+"°일 때, 나머지 한 각은 몇 도일까요?",180-a-b,(180-a-b)+"°","삼각형 세 각의 합은 180°예요.",4); }
],
[ // 4-2
 function(){ var d=pick([5,6,8,10]),a=ri(1,d-2),b=ri(1,d-a-1);
   return W("물통에 물이 가득 차 있어요. 오전에 전체의 "+a+"/"+d+kkNumPart(a,"을","를")+" 쓰고 오후에 "+b+"/"+d+kkNumPart(b,"을","를")+" 더 썼다면, 남은 물은 전체의 얼마일까요?",(d-a-b)/d,fracStr(d-a-b,d),"1에서 쓴 양을 차례로 빼요.",4); },
 function(){ var b=dec(ri(12,48)/10),a=dec(b+ri(15,45)/10);
   return W("리본이 "+a+"m 있어요. 선물 포장에 "+b+"m를 쓰면 몇 m가 남을까요?",dec(a-b),dec(a-b)+"m","소수점 위치를 맞춰 빼요.",4); },
 function(){ var a=ri(3,9),b=dec(ri(12,48)/10);
   return W("한 병에 주스가 "+b+"L씩 들어 있어요. "+a+"병에는 주스가 모두 몇 L 들어 있을까요?",dec(a*b),dec(a*b)+"L",b+" × "+a+kkNumPart(a,"을","를")+" 계산해요.",4); }
],
[ // 5-1
 function(){ var d1=pick([3,4,5,6]),d2=pick([4,5,6,8]),a=ri(1,d1-1),b=ri(1,d2-1),n=a*d2+b*d1,d=d1*d2;
   return W("엄마는 밀가루 "+a+"/"+d1+"kg과 설탕 "+b+"/"+d2+"kg을 샀어요. 두 가루의 무게를 합치면 몇 kg일까요?",n/d,fracStr(n,d)+"kg","분모를 통분한 뒤 분자끼리 더해요.",5); },
 function(){ var w=ri(8,24),h=ri(6,18);
   return W("가로 "+w+"m, 세로 "+h+"m인 직사각형 모양 텃밭이 있어요. 이 텃밭의 넓이는 몇 m²일까요?",w*h,(w*h)+"m²","가로 × 세로를 계산해요.",5); },
 function(){ var a=ri(24,72),b=ri(18,60),g=gcd(a,b);
   return W("사과 "+a+"개와 배 "+b+"개를 남김없이 똑같이 나눠 담으려고 해요. 가장 많이 몇 봉지로 나눌 수 있을까요?",g,g+"봉지","두 수의 최대공약수를 구해요.",5); }
],
[ // 5-2
 function(){ var a=dec(ri(15,95)/10),b=ri(3,9);
   return W("자동차가 한 시간에 "+a+"km씩 달려요. 같은 속도로 "+b+"시간 달리면 모두 몇 km를 갈 수 있을까요?",dec(a*b),dec(a*b)+"km",a+" × "+b+kkNumPart(b,"을","를")+" 계산해요.",5); },
 function(){ var m,d1,d2,s1,s2,s3;
   do{ m=ri(72,92); d1=ri(-10,10); d2=ri(-10,10); s1=m+d1; s2=m+d2; s3=m-d1-d2; }while(s1>100||s2>100||s3>100||s3<0);
   return W("세 번의 시험 점수가 "+s1+"점, "+s2+"점, "+s3+"점이에요. 세 시험의 평균은 몇 점일까요?",m,m+"점","세 점수를 모두 더한 뒤 3으로 나눠요.",5); },
 function(){ var w=ri(4,12),d=ri(3,9),h=ri(3,8);
   return W("가로 "+w+"cm, 세로 "+d+"cm, 높이 "+h+"cm인 직육면체 상자에 물을 가득 채우면 몇 cm³가 들어갈까요?",w*d*h,(w*d*h)+"cm³","가로 × 세로 × 높이를 계산해요.",5); }
],
[ // 6-1
 function(){ var price=pick([20000,30000,40000,50000,60000,80000]),pct=pick([10,20,25,30,40,50]);
   return W("정가 "+fmt(price)+"원인 가방을 "+pct+"% 할인해서 사려고 해요. 얼마를 내야 할까요?",price*(100-pct)/100,fmt(price*(100-pct)/100)+"원","할인 금액을 먼저 구해 정가에서 빼요.",6); },
 function(){ var d1=pick([3,4,5,6]),a=ri(1,d1-1),b=ri(2,6);
   return W("주스 "+a+"/"+d1+"L를 "+b+"명이 똑같이 나눠 마시면 한 명은 몇 L를 마실까요?",a/(d1*b),fracStr(a,d1*b)+"L","분수를 자연수로 나누면 분모에 그 수를 곱해요.",6); },
 function(){ var r=pick([3,5,10,15,20]);
   return W("반지름이 "+r+"m인 원 모양 연못이 있어요. 연못의 넓이는 몇 m²일까요? (원주율 3.14)",dec(r*r*3.14),dec(r*r*3.14)+"m²","반지름 × 반지름 × 3.14를 계산해요.",6); }
],
[ // 6-2
 function(){ var a=ri(2,7),b=ri(2,7),unit=ri(3,12); if(a===b)b+=1;
   var total=(a+b)*unit,small=Math.min(a,b)*unit;
   return W("용돈 "+fmt(total*1000)+"원을 형과 동생이 "+a+" : "+b+"의 비로 나눠 가지려고 해요. 더 적게 받는 사람은 얼마를 받을까요?",small*1000,fmt(small*1000)+"원","전체를 "+(a+b)+"등분한 한 몫을 먼저 구해요.",6); },
 function(){ var a=ri(3,8),b=ri(3,8),c=ri(2,6);
   return W("상의 "+a+"벌, 하의 "+b+"벌, 모자 "+c+"개가 있어요. 상의·하의·모자를 하나씩 골라 입는 방법은 모두 몇 가지일까요?",a*b*c,(a*b*c)+"가지","각각의 경우의 수를 모두 곱해요.",6); },
 function(){ var a=dec(ri(25,95)/10),b=ri(3,8),c=ri(2,15),ans=dec(a*b-c); if(ans<=0){c=1;ans=dec(a*b-1);}
   return W("한 상자에 "+a+"kg씩 든 쌀 "+b+"상자에서 "+c+"kg을 덜어냈어요. 남은 쌀은 몇 kg일까요?",ans,ans+"kg","곱셈을 먼저 계산하고 그다음 뺄셈을 해요.",6); }
]
];

function mathUnits(l,i){
 const sets=groupsByTerm[i].map(ids=>ids.map(n=>l.gens[n]));
 if(i===0)sets[0]=[()=>{let n=ri(1,9);return P('9까지의 수','●'.repeat(n)+'\n모두 몇 개일까요?',n,null,'왼쪽부터 한 개씩 세어 보세요.')}],sets[1].push(l.gens[3]);
 if(i===4)sets.push([l.gens[5]]),guides[i].push('곱셈 기초');
 if(i===5){sets[3].push(LEVELS[4].gens[4]);sets.push([l.gens[5]]);guides[i].push('분수로 나타내기')}
 if(i===8){
 sets[0].push(()=>{let n=ri(2,10),k=ri(2,8);return P('약수와 배수',n+'의 '+k+'번째 양의 배수는?',n*k,null,'두 수를 곱해 보세요.')},()=>{let n=ri(4,36),c=0;for(let k=1;k<=n;k++)if(n%k===0)c++;return P('약수와 배수',n+'의 양의 약수는 몇 개일까요?',c,null,'나누어떨어지는 수를 모두 찾아보세요.')});
 sets[2].push(()=>{let n=ri(2,6),k=ri(2,6);return P('통분','1/'+n+'과 1/'+(n*k)+'을 통분하면 1/'+n+' = □/'+(n*k)+'. 빈칸은?',k,null,'분모와 분자에 같은 수를 곱해요.')});
 sets[4].push(()=>{let n=ri(2,8),k=ri(2,10);return P('삼각형의 넓이','밑변 '+(2*n)+'cm, 높이 '+k+'cm인 삼각형의 넓이는 몇 cm²?',n*k,null,'밑변과 높이를 곱한 뒤 2로 나눠요.')})
 }
 if(i===10)sets[4].push(()=>{let r=ri(2,10);return P('원의 넓이','반지름 '+r+'cm인 원의 넓이는 몇 cm²? (원주율 3.14)',dec(r*r*3.14),null,'반지름 × 반지름 × 원주율')});
 guides[i].push('문장제 심화'); sets.push(WP[i]);
 return guides[i].map((name,n)=>({name,gens:sets[n]}))
}

function typeset(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walk.nextNode())if(walk.currentNode.data.includes('/')&&!walk.currentNode.parentElement.closest('.ratio'))nodes.push(walk.currentNode);
 for(const t of nodes){
 const frag=document.createDocumentFragment();let last=0;
 for(const m of t.data.matchAll(/(?:(\d+)\s+)?(\d+|□)\/(\d+|□)/g)){
 frag.append(t.data.slice(last,m.index));
 const wrap=document.createElement('span');wrap.className='mixed';
 if(m[1])wrap.append(m[1]);
 const ratio=document.createElement('span');ratio.className='ratio';ratio.setAttribute('role','math');ratio.setAttribute('aria-label',m[3]+'분의 '+m[2]);
 for(const n of [m[2],m[3]]){const el=document.createElement('span');el.textContent=n;ratio.append(el)}
 wrap.append(ratio);frag.append(wrap);last=m.index+m[0].length
 }
 if(last){frag.append(t.data.slice(last));t.replaceWith(frag)}
 }
}
for(const node of document.querySelectorAll('.lesson,#qCard,#hintText,#fbDetail,#fbMsg,.guide')){
 typeset(node);new MutationObserver(()=>typeset(node)).observe(node,{subtree:true,childList:true,characterData:true})
}
const partKey=document.querySelector('[data-key="/"]');
partKey.textContent='분수';partKey.setAttribute('aria-label','분수 입력');
function setFraction(on,focus=true){
 const a=$('ansMain');if(!a||a.readOnly)return;
 const field=a.closest('.ans-field');
 if(on&&!$('denom')){
 field.classList.add('parts');field.querySelector('label').textContent='분자와 분모';a.placeholder='□';a.setAttribute('aria-label','분자');
 const d=document.createElement('input');d.className='ans-input';d.id='denom';d.placeholder='□';d.autocomplete='off';d.inputMode='none';d.setAttribute('aria-label','분모');d.onfocus=()=>activeInput=d;
 /* kk-frac-labels 2026-12-27: 분자(위)/분모(아래) 라벨을 칸 옆에 항상 표시 */
 const ln=document.createElement('span');ln.className='frac-lab frac-lab-num';ln.textContent='분자';
 const ld=document.createElement('span');ld.className='frac-lab frac-lab-den';ld.textContent='분모';
 field.append(ln,d,ld);partKey.textContent='일반';partKey.setAttribute('aria-label','한 칸 입력으로 전환');
 if(focus)(a.value?d:a).focus({preventScroll:true})
 }else if(!on){
 $('denom')?.remove();field.querySelectorAll('.frac-lab').forEach(el=>el.remove());field.classList.remove('parts');field.querySelector('label').textContent='정답';a.placeholder='?';a.removeAttribute('aria-label');partKey.textContent='분수';partKey.setAttribute('aria-label','분수 입력');if(focus)a.focus({preventScroll:true})
 }
}
document.addEventListener('keydown',e=>{
 const a=$('ansMain'),d=$('denom');if(!a||a.readOnly||!$('game').classList.contains('on'))return;
 if(e.key==='/'||e.key==='ArrowDown'&&d){e.preventDefault();e.stopImmediatePropagation();if(!d)setFraction(true);$('denom').focus()}
 if(d&&e.key==='ArrowUp'){e.preventDefault();a.focus()}
},true);
document.addEventListener('input',e=>{
 if(e.target.id==='ansMain'&&e.target.value.includes('/')){
 const [n,d]=e.target.value.split('/');e.target.value=n;setFraction(true);$('denom').value=d;$('denom').focus()
 }
});

const stages=LEVELS.map((l,i)=>mathUnits(l,i));
let lastChallenge;
document.querySelectorAll('.challenge').forEach(btn=>{
 const level=Number(btn.dataset.term),unit=stages[level][Number(btn.dataset.unit)];
 btn.addEventListener('click',()=>{lastChallenge=btn; startLevel(LEVELS[level].id,unit)});
});
for(const key of ['backBtn','changeBtn'])document.getElementById(key).addEventListener('click',()=>requestAnimationFrame(()=>{
 if(lastChallenge){lastChallenge.focus({preventScroll:true});lastChallenge.scrollIntoView({block:'center',behavior:'instant'})}
}));
const picker=document.querySelector('.trail select');
if(picker)picker.onchange=()=>location.assign('/guide/'+LEVELS[Number(picker.value)].id+'.html');

/* 브라우저 뒤로가기: 포탈로 나가지 않고 학기 선택으로 돌아오기 */
window.addEventListener("popstate",function(e){
  if(e.state && e.state.kkGame){
    if(!$("game").classList.contains("on")){
      var btn=Array.prototype.filter.call(document.querySelectorAll(".challenge"),function(b){
        var lv=LEVELS[Number(b.dataset.term)];
        return lv && lv.id===e.state.level && stages[Number(b.dataset.term)][Number(b.dataset.unit)].name===e.state.unit;
      })[0];
      if(btn){ kkFromHistory=true; btn.click(); }
    }
  }else if($("game").classList.contains("on")){
    goHome(true);
    if(lastChallenge){ lastChallenge.focus({preventScroll:true}); lastChallenge.scrollIntoView({block:"center",behavior:"instant"}); }
  }
});

/* 처음 들어오면 닉네임 받기 (나중에 선택 가능, 기록 세울 때 다시 물어봄) */
(function(){
  if(kkNickname()&&kkGrade()) return;
  var asked=false;
  try{ asked=sessionStorage.getItem("kk-nick-asked-home")==="1"; }catch(e){}
  if(!asked) setTimeout(function(){ if(!$("game").classList.contains("on")) askNickname(false,"home"); },600);
})();

/* kk-bigscore 2026-12-27 */
