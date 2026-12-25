// Animated UPI flowchart and fee calculator, for upi/index.html (Hindi) and upi/en/index.html (English).
// Text is written as T('Hindi','English'). The same companies appear in both flows on purpose.
{
const HI=document.documentElement.lang==='hi',T=(hi,en)=>HI?hi:en,$=i=>document.getElementById(i);
const N={ // column, row, name, role
payer:[0,0,T('आप','You'),T('भेजने वाले','Payer')],papp:[0,1,'Google Pay',T('आपका ऐप','Your app')],ppsp:[0,2,'Axis Bank',T('ऐप का बैंक',"App's bank")],rem:[0,3,'SBI',T('आपका बैंक','Your bank')],
npci:[1,2,'NPCI',T('स्विच','Switch')],rbi:[1,4,'RBI',T('हिसाब','Settlement')],
payee:[2,0,T('दुकान','Shop'),T('पाने वाली','Payee')],eapp:[2,1,'PhonePe',T('दुकान का ऐप',"Shop's app")],epsp:[2,2,'Yes Bank',T('ऐप का बैंक',"App's bank")],ben:[2,3,'HDFC Bank',T('दुकान का बैंक',"Shop's bank")]};
const L=[['payer','papp'],['papp','ppsp'],['ppsp','npci'],['npci','epsp'],['eapp','epsp'],['payee','eapp'],['npci','rem'],['npci','ben'],['npci','rbi'],['rbi','rem'],['rbi','ben']];
// step: paths, label on the arrow, title, explanation, 'd' debited / 'c' credited
const mid=[
[['npci>rem'],T('₹500 काटो','Debit ₹500'),T('NPCI आपके बैंक से ₹500 काटने को कहता है','NPCI asks your bank to debit ₹500'),T('साथ में आपका लॉक किया हुआ PIN जाता है। उसे सिर्फ़ आपका बैंक, यहाँ SBI, जाँच सकता है।','Your encrypted PIN goes with the request. Only your bank, here SBI, can check it.')],
[['rem>npci'],T('₹500 कट गए','₹500 debited'),T('आपका बैंक PIN जाँचकर ₹500 काटता है','Your bank checks the PIN and debits ₹500'),T('बैंक बैलेंस और लिमिट भी देखता है। PIN ग़लत हो या बैलेंस कम हो, तो पेमेंट यहीं रुक जाता है और पैसा नहीं कटता।','It also checks your balance and limits. A wrong PIN or low balance ends the payment here, with nothing debited.'),'d'],
[['npci>ben'],T('₹500 जोड़ो','Credit ₹500'),T('NPCI दुकान के बैंक से ₹500 जोड़ने को कहता है',"NPCI asks the shop's bank to credit ₹500"),T('यह तभी होता है जब आपके बैंक से पैसा कट चुका हो।','This is sent only after the debit has succeeded.')],
[['ben>npci'],T('₹500 जुड़ गए','₹500 credited'),T('दुकान का बैंक ₹500 जोड़ देता है',"The shop's bank credits ₹500"),T('दुकान यह पैसा अभी इस्तेमाल कर सकती है, जबकि बैंकों का आपसी हिसाब बाद में होता है। पैसा न जुड़ पाए, तो कटा हुआ पैसा लौटाया जाता है।',"The shop can use the money now, before the banks have settled with each other. If the credit fails, the debit is reversed."),'c']];
const end=[
[['npci>rbi'],T('किसे कितना देना है','Who owes what'),T('बाद में: NPCI जोड़ता है कि किस बैंक को कितना देना है','Later: NPCI works out what each bank owes'),T('हर पेमेंट का अलग हिसाब नहीं होता। दिन में दस बार सबका जोड़-घटाव होता है।','Payments are not settled one by one. They are netted across all banks in ten cycles a day.')],
[['rbi>rem','rbi>ben'],T('बैंकों का हिसाब','Banks settle'),T('RBI में बैंकों का हिसाब होता है','RBI settles between the banks'),T('कुल रक़म RBI में बैंकों के खातों के बीच जाती है। ग्राहक को इसमें कुछ नहीं दिखता।',"The net amounts move between the banks' accounts at RBI. Customers see nothing at this stage.")]];
const F={push:[
[['payer>papp'],T('QR स्कैन, ₹500','Scan QR, ₹500'),T('आप दुकान का QR स्कैन करते हैं',"You scan the shop's QR code"),T('Google Pay आपको दुकान का रजिस्टर्ड नाम दिखाता है। पैसे भेजने से पहले नाम ज़रूर देखिए।',"Google Pay shows you the shop's registered name. Check it before you pay.")],
[['payer>papp'],'UPI PIN',T('आप अपना UPI PIN डालते हैं','You enter your UPI PIN'),T('ऐप के अंदर NPCI का सॉफ़्टवेयर PIN को लॉक कर देता है। Google Pay इसे नहीं पढ़ सकता।',"NPCI's software inside the app encrypts the PIN. Google Pay can't read it.")],
[['papp>ppsp'],T('पेमेंट + लॉक PIN','Payment + locked PIN'),T('ऐप पेमेंट अपने पार्टनर बैंक को देता है','The app passes the payment to its partner bank'),T('ऐप सीधे UPI से नहीं जुड़ सकते। आपकी UPI ID you@okaxis को Axis Bank चलाता है।',"Apps can't connect to UPI on their own. Your UPI ID, you@okaxis, is run by Axis Bank.")],
[['ppsp>npci'],T('₹500 भेजो','Pay ₹500'),T('Axis Bank पेमेंट NPCI को भेजता है','Axis Bank sends the payment to NPCI'),T('यही पुश है: शुरुआत आपकी तरफ़ से हुई, और मंज़ूरी साथ में है।','This is the push: the instruction starts on your side, already approved.')],
[['npci>epsp'],T('कौन सा खाता?','Which account?'),T('NPCI पूछता है कि पैसा किस खाते में जाए','NPCI asks where the money should go'),T('दुकान की UPI ID shop@ybl है। @ybl Yes Bank का हैंडल है, इसलिए NPCI उसी से पूछता है।',"The shop's UPI ID is shop@ybl. @ybl is a Yes Bank handle, so NPCI asks Yes Bank.")],
[['epsp>npci'],T('HDFC Bank में','At HDFC Bank'),T('Yes Bank खाते की जानकारी देता है','Yes Bank returns the account details'),T('अब UPI ID एक असली बैंक खाते से जुड़ गई। वह खाता नंबर आपको नहीं दिखता।','The UPI ID is now matched to a real bank account. You never see that account number.')],
...mid,
[['npci>ppsp'],T('पेमेंट हो गया','Payment done'),T('NPCI Axis Bank को नतीजा बताता है','NPCI sends the result to Axis Bank'),T('यह चौथे क़दम में भेजे गए पेमेंट का जवाब है।','This answers the payment Axis Bank sent in step 4.')],
[['ppsp>papp>payer'],T('पेमेंट सफल','Payment successful'),T('आपको “पेमेंट सफल” दिखता है','You see “Payment successful”'),T('जवाब आने में देर हो, तो ऐप “पेंडिंग” दिखाता है और बाद में दोबारा जाँचता है।','If the result is slow to arrive, the app shows “pending” and checks again.')],
[['npci>epsp'],T('पैसा आ गया','Money is in'),T('NPCI दुकान की तरफ़ भी ख़बर भेजता है',"NPCI tells the shop's side too"),T('Yes Bank को बताया जाता है कि shop@ybl को पैसा मिल गया।','Yes Bank is told that shop@ybl has been paid.')],
[['epsp>eapp>payee'],T('₹500 मिल गए','₹500 received'),T('दुकान को पता चलता है कि ₹500 आ गए','The shop hears that ₹500 has arrived'),T('PhonePe का स्पीकर बोलता है, या ऐप में मैसेज आता है।','The PhonePe speaker announces it, or an alert appears in the app.')],
...end],
pull:[
[['payee>eapp'],T('₹500 माँगो','Request ₹500'),T('दुकान ₹500 माँगती है','The shop asks for ₹500'),T('आप दुकान के चेकआउट पर अपनी UPI ID you@okaxis देते हैं।',"You type your UPI ID, you@okaxis, at the shop's checkout.")],
[['eapp>epsp'],T('कलेक्ट रिक्वेस्ट','Collect request'),T('PhonePe रिक्वेस्ट Yes Bank को देता है','PhonePe passes the request to Yes Bank'),T('ऑनलाइन दुकानें अक्सर बीच में एक पेमेंट कंपनी के ज़रिए जुड़ती हैं।','Online shops usually connect through a payment company in between.')],
[['epsp>npci'],T('₹500 मँगवाओ','Collect ₹500'),T('Yes Bank रिक्वेस्ट NPCI को भेजता है','Yes Bank sends the request to NPCI'),T('यही पुल है: शुरुआत दुकान की तरफ़ से हुई, और आपने अभी हाँ नहीं कहा है।',"This is the pull: it starts on the shop's side, and you haven't agreed to anything yet.")],
[['npci>ppsp'],T('मंज़ूर है?','Approve?'),T('NPCI आपकी मंज़ूरी माँगता है','NPCI asks for your approval'),T('@okaxis Axis Bank का हैंडल है, इसलिए सवाल Axis Bank के पास जाता है।','@okaxis is an Axis Bank handle, so the question goes to Axis Bank.')],
[['ppsp>papp>payer'],T('₹500 मंज़ूर करें?','Approve ₹500?'),T('Google Pay आपको रिक्वेस्ट दिखाता है','Google Pay shows you the request'),T('आप मंज़ूर कर सकते हैं, मना कर सकते हैं, या उसे एक्सपायर होने दे सकते हैं। मंज़ूरी के बिना पैसा नहीं कटता।','You can approve it, decline it or let it expire. No money moves without your approval.')],
[['payer>papp'],'UPI PIN',T('मंज़ूरी के लिए आप UPI PIN डालते हैं','You approve with your UPI PIN'),T('PIN डालने का मतलब है कि पैसा आपके खाते से जाएगा। पैसे पाने के लिए PIN कभी नहीं चाहिए।','Entering the PIN means money leaves your account. You never need a PIN to receive money.')],
[['papp>ppsp'],T('मंज़ूरी + लॉक PIN','Approval + locked PIN'),T('ऐप आपकी मंज़ूरी Axis Bank को देता है','The app passes your approval to Axis Bank'),T('PIN यहाँ भी NPCI के सॉफ़्टवेयर से लॉक होता है।',"The PIN is encrypted by NPCI's software here too.")],
[['ppsp>npci'],T('मंज़ूर है','Approved'),T('Axis Bank मंज़ूरी NPCI को भेजता है','Axis Bank returns the approval to NPCI'),T('साथ में यह भी कि आपका खाता SBI में है। यहाँ से सब कुछ पुश जैसा है।','It also says that your account is at SBI. From here, everything works like a push.')],
...mid,
[['npci>epsp'],T('पेमेंट हो गया','Payment done'),T('NPCI Yes Bank को नतीजा बताता है','NPCI sends the result to Yes Bank'),T('रिक्वेस्ट Yes Bank ने भेजी थी, इसलिए मुख्य जवाब उसी को मिलता है।','Yes Bank sent the request, so it gets the main reply.')],
[['epsp>eapp>payee'],T('₹500 मिल गए','₹500 received'),T('दुकान को पता चलता है कि ₹500 आ गए','The shop hears that ₹500 has arrived'),T('अब दुकान आपका ऑर्डर पक्का कर सकती है।','It can now confirm your order.')],
[['npci>ppsp'],T('पैसा पहुँच गया','Money delivered'),T('NPCI Axis Bank को भी बताता है','NPCI tells Axis Bank too'),T('ताकि आपका ऐप भी सही जानकारी दिखाए।','So that your app shows the right status.')],
[['ppsp>papp>payer'],T('पेमेंट सफल','Payment successful'),T('आपको दिखता है कि पेमेंट हो गया','You see that the request was paid'),T('यह बाक़ी पेमेंट की तरह आपकी हिस्ट्री में भी दिखता है।','It appears in your history like any other payment.')],
...end]};

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,svg=$('fig');
let mode='push',cur=0,t=0,fast=1,playing=!calm,last=0,G;
const hops=p=>p.split('>').slice(1).map((b,i)=>[p.split('>')[i],b]);
const same=(l,[a,b])=>(l[0]==a&&l[1]==b)||(l[0]==b&&l[1]==a);
function geo(){const W=svg.clientWidth,s=W<620,sw=s?Math.min(116,W*.325):W<800?136:178,cw=s?Math.min(82,W*.23):W<800?104:140,row=s?76:130;
 const g={W,s,h:54};for(const k in N){const[c,r]=N[k],w=c==1?cw:sw;g[k]={w,x:c==0?2+w/2:c==1?W/2:W-2-w/2,y:30+r*row}}return g}
function pts(a,b){const[p,q]=L.find(l=>same(l,[a,b])),A=G[p],B=G[q],h=G.h/2;let r;
 if(p=='npci'&&(q=='rem'||q=='ben')){const d=q=='rem'?-1:1,x=A.x+d*A.w/4;r=[[x,A.y+h],[x,B.y],[B.x-d*B.w/2,B.y]]}
 else if(p=='rbi'){const d=q=='rem'?-1:1;r=[[A.x+d*A.w/2,A.y],[B.x,A.y],[B.x,B.y+h]]}
 else if(A.x==B.x)r=[[A.x,A.y+h],[B.x,B.y-h]];else r=[[A.x+A.w/2,A.y],[B.x-B.w/2,B.y]];
 return a==p?r:r.reverse()}
const D=p=>'M'+p.map(q=>q.join()).join('L');
function anchor(l){const a=G[l[0]],b=G[l[1]]; // where an arrow's label goes: x, y, alignment, vertical?
 if(l[0]=='rbi'){const d=l[1]=='rem'?1:-1;return[(b.x+a.x-d*a.w/2)/2,a.y,'middle',0]}
 if(a.x==b.x)return[a.x,l[1]=='rbi'?a.y+175:(a.y+b.y)/2,a.x>G.W/2+5?'end':'start',1];
 if(l[0]=='npci'&&l[1]!='epsp'){const d=l[1]=='rem'?1:-1;return[(b.x+d*b.w/2+a.x-d*a.w/4)/2,b.y,'middle',0]}
 return[(a.x+a.w/2+b.x-b.w/2)/2,a.y,'middle',0]}
function draw(){G=geo();const S=F[mode],st=S[cur],act=st[0].flatMap(hops),done=S.slice(0,cur).flatMap(s=>s[0].flatMap(hops));
 const H=(G.s?366:590)+'px';if(svg.style.height!=H)svg.style.height=H;
 let o='<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffd23f"/></marker></defs>';
 for(const l of L)o+=`<path d="${D(pts(...l))}" fill="none" stroke="${done.some(d=>same(l,d))?'#fff':'rgba(255,255,255,.28)'}" stroke-width="2"/>`;
 for(const a of act)o+=`<path d="${D(pts(...a))}" fill="none" stroke="#ffd23f" stroke-width="4" marker-end="url(#ah)"/>`;
 if(!G.s)for(const a of st[0].length>1?act.filter(a=>a[0]=='rbi').slice(0,1):[act[0]]){const[x,y,al,v]=anchor(L.find(l=>same(l,a)));
  o+=`<text x="${v?x+(al=='start'?14:-14):x}" y="${v?y+5:y-14}" text-anchor="${al}" font-weight="700" style="fill:#ffd23f;font-size:15px">${st[1]}</text>`}
 const deb=S.findIndex(s=>s[4]=='d'),cre=S.findIndex(s=>s[4]=='c'),on=new Set(act.flat());
 for(const k in N){const n=N[k],g=G[k],c=k=='npci',tag=k=='rem'&&cur>=deb?'−₹500':k=='ben'&&cur>=cre?'+₹500':'';
  o+=`<rect x="${g.x-g.w/2}" y="${g.y-27}" width="${g.w}" height="54" rx="12" fill="${c?'#fff':'#15306d'}" stroke="${on.has(k)?'#ffd23f':'rgba(255,255,255,.28)'}" stroke-width="${on.has(k)?4:2}"/><text x="${g.x}" y="${g.y-3}" text-anchor="middle" font-weight="700" style="fill:${c?'#0a1f4e':'#fff'};font-size:${G.s?15:17}px">${n[2]}</text><text x="${g.x}" y="${g.y+17}" text-anchor="middle" style="fill:${c?'#0a1f4e':'#fff'};font-size:${G.s?12.5:13.5}px">${n[3]}</text>`;
  if(tag)o+=`<text x="${k=='rem'?g.x+10:g.x-10}" y="${g.y-35}" text-anchor="${k=='rem'?'start':'end'}" font-weight="700" style="font-size:16px">${tag}</text>`}
 st[0].forEach((p,i)=>{o+=`<path id="r${i}" d="${D(hops(p).flatMap(a=>pts(...a)))}" fill="none"/><g id="k${i}"><circle r="13" fill="#ffd23f" stroke="#0a1f4e" stroke-width="2"/><text text-anchor="middle" y="5" font-weight="700" style="fill:#1d1d1f">${cur+1}</text></g>`});
 svg.innerHTML=o;tok()}
function tok(){const u=calm?.5:Math.min(1,t/1300),e=u*u*(3-2*u);F[mode][cur][0].forEach((p,i)=>{const r=$('r'+i),q=r.getPointAtLength(r.getTotalLength()*e);$('k'+i).setAttribute('transform',`translate(${q.x} ${q.y})`)})}
function show(){const S=F[mode],s=S[cur];
 $('cap').setAttribute('aria-live',playing?'off':'polite');
 $('cap').innerHTML=`<span>${T(`क़दम ${cur+1} / ${S.length}`,`Step ${cur+1} of ${S.length}`)}: ${s[1]}</span><b>${s[2]}</b><p>${s[3]}</p>`;
 $('play').textContent=playing?T('रोकिए','Pause'):cur==S.length-1?T('फिर से','Replay'):T('चलाइए','Play');$('prev').disabled=!cur;$('next').disabled=cur==S.length-1;
 document.querySelectorAll('#list button').forEach((b,i)=>i==cur?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));draw()}
function go(i){cur=Math.max(0,Math.min(F[mode].length-1,i));t=0;show()}
function setMode(m){mode=m;for(const k of['push','pull'])$('t-'+k).setAttribute('aria-pressed',k==m);
 $('lh').textContent=m=='push'?T(`पुश के सभी ${F[m].length} क़दम पढ़िए`,`Read all ${F[m].length} push steps`):T(`पुल के सभी ${F[m].length} क़दम पढ़िए`,`Read all ${F[m].length} pull steps`);
 $('list').innerHTML=F[m].map((s,i)=>`<li><button type="button" data-i="${i}"><i>${i+1}</i><span>${s[2]}<small>${s[0].map(p=>p.split('>').map(k=>N[k][2]).join(' → ')).join(', ')}</small></span></button></li>`).join('');go(0)}
$('t-push').onclick=()=>setMode('push');$('t-pull').onclick=()=>setMode('pull');
$('prev').onclick=()=>{playing=false;go(cur-1)};$('next').onclick=()=>{playing=false;go(cur+1)};
$('play').onclick=()=>{playing=!playing;if(playing&&cur==F[mode].length-1)go(0);else show()};
$('speed').onclick=()=>{fast=fast==1?2:fast==2?.5:1;$('speed').textContent=T('रफ़्तार ','Speed ')+(fast==.5?'½':fast)+'×'};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;playing=false;go(+b.dataset.i);$('flow').scrollIntoView()};
setMode('push');
const ro=new ResizeObserver(draw);ro.observe(svg);document.fonts?.ready.then(draw);
requestAnimationFrame(function f(now){const d=Math.min(60,now-last);last=now;
 if(playing||t<2000){t+=d*(playing?fast:1);if(!calm)tok();
  if(playing&&t>2900+(F[mode][cur][2].length+F[mode][cur][3].length)*38){if(cur<F[mode].length-1)go(cur+1);else{playing=false;show()}}}
 requestAnimationFrame(f)});

// Proposed fee, as reported in December 2026: 0.4% above ₹2,000, at most ₹300, GST extra. On hold.
const inr=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
function calc(){const a=Math.max(0,+$('amt').value||0),fee=a>2000?Math.min(300,Math.round(a*.4)/100):0,gst=Math.round(fee*18)/100;
 $('fee').textContent=inr(fee);
 $('note').textContent=!fee?T('₹2,000 तक के पेमेंट पर कोई चार्ज नहीं।','No fee on payments up to ₹2,000.'):T(`GST जोड़कर ${inr(fee+gst)}। दुकान को मिलते ${inr(a-fee-gst)}।`,`${inr(fee+gst)} with GST. The shop would keep ${inr(a-fee-gst)}.`)+(fee==300?T(' ₹300 सबसे ज़्यादा चार्ज है।',' ₹300 is the maximum fee.'):'')}
$('amt').oninput=calc;document.querySelectorAll('.q button').forEach(b=>b.onclick=()=>{$('amt').value=b.dataset.v;calc()});calc();
}
