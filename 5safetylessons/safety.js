// Interactive parts of 5safetylessons/index.html (Hindi) and 5safetylessons/en/index.html (English).
// Text is written as T('Hindi','English'). Nothing on the page is sent anywhere.
{
const HI=document.documentElement.lang==='hi',T=(hi,en)=>HI?hi:en,$=i=>document.getElementById(i);
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN'),num=i=>Math.min(1e11,Math.max(0,+$(i).value||0));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// a row of buttons where one is chosen
const pick=(id,opts,start,fn)=>{const b=opts.map((t,i)=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.onclick=()=>set(i);$(id).append(e);return e});
const set=i=>{b.forEach((e,j)=>e.setAttribute('aria-pressed',i===j));fn(i)};set(start)};
const say=(el,ok,head,text)=>{el.className=ok?'ok':'bad';el.innerHTML=`<b>${head}</b>${text}`};

// Today's five jobs
{const K='mjd-safety-2026',box=[...document.querySelectorAll('[data-t]')];let on=[];try{on=JSON.parse(localStorage.getItem(K))||[]}catch{}
const show=()=>{const n=box.filter(b=>b.checked).length;$('done').textContent=n===5?T('शाबाश! पाँचों काम हो गए।','All five done. Well done!'):T(`5 में से ${n} काम हुए`,`${n} of 5 done`)};
box.forEach((b,i)=>{b.checked=!!on[i];b.onchange=()=>{try{localStorage.setItem(K,JSON.stringify(box.map(x=>x.checked)))}catch{}show()}});show();
$('share').onclick=async()=>{const url=document.querySelector('link[rel=canonical]').href,text=T('2026 के 5 सबक, आज के 5 काम। ख़ुद आज़माकर देखिए:','5 lessons from 2026, 5 jobs for today. Try it yourself:');
if(navigator.share){try{await navigator.share({title:document.title,text,url})}catch{}}else open('https://wa.me/?text='+encodeURIComponent(text+' '+url),'_blank','noopener')}}

// Lesson 1: locks. [stolen password, fake website], each [stopped?, heading, text]
{const R=[
[[0,T('दरवाज़ा खुल गया','The door is open'),T('चोर के पास पासवर्ड है, और रोकने वाला कुछ नहीं।','The thief has the password, and nothing else stands in the way.')],
[0,T('दरवाज़ा खुल गया','The door is open'),T('आपने पासवर्ड ख़ुद नक़ली वेबसाइट पर लिख दिया।','You typed the password into the fake site yourself.')]],
[[1,T('दूसरे ताले पर रुक गया','Stopped at the second lock'),T('पासवर्ड मिल गया, पर आपका फ़ोन चोर के पास नहीं है।',"The thief has the password but not your phone.")],
[0,T('यहाँ अब भी ख़तरा है','Still at risk'),T('नक़ली वेबसाइट आपसे OTP भी माँग सकती है। वह लिख दिया, तो दूसरा ताला भी खुल गया।','The fake site can ask for your one-time code as well. Type it in, and the second lock opens too.')]],
[[1,T('चुराने को कुछ मिला ही नहीं','Nothing to steal'),T('Passkey में वेबसाइट के पास कोई पासवर्ड नहीं होता। अकाउंट में पुराना पासवर्ड भी चालू हो, तो उसे लंबा और अलग रखिए।','With a passkey, the website holds no password. If your account also keeps an old password, make it long and unique.')],
[1,T('नक़ली वेबसाइट पर चाबी लगी ही नहीं',"The key doesn't fit the fake site"),T('Passkey सिर्फ़ असली वेबसाइट पर चलती है, इसलिए यहाँ सबसे मज़बूत यही है।','A passkey works only on the real website, which makes it the strongest choice here.')]]];
let g=0,a=0;const draw=()=>{const[ok,h,t]=R[g][a];say($('lockout'),ok,h,t);
const lock=(y,open)=>`<g transform="translate(128 ${y})"><path d="M5 0v-8a9 9 0 0 1 18 0${open?'':'v8'}" fill="none" stroke="${open?'#b3122b':'#1d1d1f'}" stroke-width="5"/><rect width="28" height="22" rx="5" fill="${open?'#b3122b':'#1d1d1f'}"/></g>`;
const locks=g===2?`<circle cx="140" cy="95" r="22" fill="#1d1d1f"/><path d="M130 100a10 10 0 0 1 20 0M134 104a6 6 0 0 1 12 0M127 92a15 15 0 0 1 26 0" fill="none" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>`:lock(g?66:86,1)+(g?lock(118,!ok):'');
$('door').innerHTML=`<rect x="50" y="8" width="126" height="176" rx="6" fill="#000" opacity=".45"/><path d="M20 184h180" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g class="leaf"><rect x="54" y="12" width="118" height="172" rx="4" fill="#ffd23f"/>${locks}</g>`;
const leaf=$('door').querySelector('.leaf');if(!ok)requestAnimationFrame(()=>requestAnimationFrame(()=>leaf.style.transform='scaleX(.45) skewY(-9deg)'))};
pick('guard',[T('सिर्फ़ पासवर्ड','Password only'),T('पासवर्ड + दूसरा ताला (MFA)','Password + second lock (MFA)'),'Passkey'],0,i=>{g=i;draw()});
pick('attack',[T('चोरी का पासवर्ड लगाता है','Uses a stolen password'),T('नक़ली वेबसाइट बनाता है','Sets up a fake website')],0,i=>{a=i;draw()})}

// Lesson 2: real hashes. The register holds common passwords, cooked without salt.
{const BOOK=['123456','password','qwerty','india123','krishna','cricket','iloveyou','admin@123'],P=['123456','india123','neem-raat-patang-42'];
let p=0,s=0,run=0;const cook=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('');
let ready=Promise.all(BOOK.map(cook)).then(h=>{$('reg').innerHTML=BOOK.map((w,i)=>`<li><span>${w}</span><span>${h[i].slice(0,10)}…</span></li>`).join('');return h}).catch(()=>[]);
const reset=async()=>{const r=++run;$('crackout').className='';$('crackout').textContent=T('बटन दबाइए और देखिए कि मेल मिलता है या नहीं।','Press the button to see whether it finds a match.');const h=await cook((s?'x7Q!':'')+P[p]);if(r!==run)return;$('hash').textContent=h+'…';[...$('reg').children].forEach(e=>e.className='')};
pick('salt',[T('नहीं','No'),T('हाँ, हर ग्राहक का अलग','Yes, different for each customer')],0,i=>{s=i;reset()});
pick('pw',P,0,i=>{p=i;reset()});
$('crack').onclick=async()=>{const r=++run,h=await ready,mine=await cook((s?'x7Q!':'')+P[p]),li=[...$('reg').children];li.forEach(e=>e.className='');$('crackout').className='';$('crackout').textContent=T('चोर मिलान कर रहा है…','The thief is comparing…');
for(let i=0;i<h.length;i++){if(!calm){li[i].className='now';await new Promise(f=>setTimeout(f,220));if(r!==run)return}li[i].className='';
if(h[i]===mine){li[i].className='hit';return say($('crackout'),0,T('मेल मिल गया, पासवर्ड खुल गया','Match found, password cracked'),T(`चोर को पता चल गया कि पासवर्ड ${P[p]} है। पकाना भी नहीं पड़ा।`,`The thief now knows the password is ${P[p]}, without cooking anything.`))}}
if(p<2)say($('crackout'),1,T('रजिस्टर बेकार, पर ख़तरा बाक़ी','The register is useless, but there is still a risk'),T('नमक से खिचड़ी बदल गई। अब चोर को हर खाते के लिए अलग पकानी पड़ेगी। पर इतना आम पासवर्ड वह फिर भी जल्दी पकड़ लेगा।','Salt changed the result, so the thief must cook separately for each account. A password this common will still fall quickly.'));
else say($('crackout'),1,T('कोई मेल नहीं','No match'),T('लंबा और अनोखा पासवर्ड रजिस्टर में नहीं है। नमक हो या न हो, अंदाज़ा लगाना बहुत मुश्किल है।','A long, unusual password is not in the register. With or without salt, it is very hard to guess.'))}}

// Lesson 3: cash and deposit insurance
{const c=()=>$('cash').textContent=rs(3*(num('c1')+num('c2'))+num('c3'));['c1','c2','c3'].forEach(i=>$(i).oninput=c);c();
let n=1;const d=()=>{const t=num('d1'),x=Math.min(t,n*5e5);$('ins').textContent=rs(x);$('insnote').textContent=t>x?T(`${rs(t-x)} बीमे से बाहर है।`,`${rs(t-x)} is not insured.`):T('पूरी रक़म बीमे में है।','The full amount is insured.')};
$('d1').oninput=d;pick('banks',['1','2','3'],0,i=>{n=i+1;d()})}

// Lesson 4: trust it or not. [channel, message, is it a scam?, why]
{const Q=[
[T('फ़ोन कॉल','Phone call'),T('“सर, आपके बैंक से बोल रहा हूँ। सेवा दोबारा चालू करनी है, OTP बताइए।”','“Sir, I’m calling from your bank. We need to restart your service. Please tell me the OTP.”'),1,T('सेवा चालू करने के लिए बैंक को आपका OTP कभी नहीं चाहिए। फ़ोन काट दीजिए।','A bank never needs your OTP to restart its service. Hang up.')],
[T('ईमेल','Email'),T('“Google हैक हो गया है। 30 मिनट में यहाँ क्लिक करके अपना अकाउंट बचाइए।”','“Google has been hacked. Click here within 30 minutes to save your account.”'),1,T('ख़बर सच्ची है, लिंक झूठा। जल्दी मचाना ठग की पहचान है। अकाउंट देखना हो, तो ऐप ख़ुद खोलिए।','The news is real, the link is not. Rushing you is a scammer’s habit. To check your account, open the app yourself.')],
[T('आपने बैंक का ऐप ख़ुद खोला','You opened your bank’s app yourself'),T('“आज रात 1 से 2 बजे तक सेवा बंद रहेगी।”','“Services will be unavailable from 1 to 2 am tonight.”'),0,T('ऐप आपने ख़ुद खोला, और वह आपसे कुछ माँग भी नहीं रहा।','You opened the app yourself, and it isn’t asking you for anything.')],
['SMS',T('“आपके खाते से ₹49,999 कटे। आपने नहीं किया? तुरंत इस नंबर पर कॉल कीजिए।”','“₹49,999 has left your account. Not you? Call this number at once.”'),1,T('मैसेज में दिए नंबर पर कॉल मत कीजिए। बैंक का ऐप खोलकर देखिए, या कार्ड के पीछे वाला नंबर मिलाइए।','Don’t call the number in the message. Check in your bank’s app, or call the number on your card.')],
['WhatsApp',T('“बैंक बंद है। पैसे पाने के लिए यह QR स्कैन करके UPI PIN डालिए।”','“The bank is down. To receive your money, scan this QR and enter your UPI PIN.”'),1,T('PIN पैसे भेजने के लिए है, पाने के लिए कभी नहीं।','The PIN is for sending money, never for receiving it.')],
[T('आपने ख़ुद फ़ोन किया','You made the call'),T('कार्ड खो गया है। आप कार्ड ऐप में दिखे बैंक के आधिकारिक नंबर पर कॉल करके उसे ब्लॉक करवाते हैं।','You’ve lost your card. You call the official number shown in your bank’s app and have the card blocked.'),0,T('नंबर आपने भरोसेमंद जगह से लिया और फ़ोन आपने किया। फिर भी PIN या पासवर्ड मत बताइए।','You took the number from a trusted place and made the call yourself. Even so, never give your PIN or password.')]];
const box=$('quiz');let i=0,right=0;
const ask=f=>{const[ch,m]=Q[i];box.innerHTML=`<p class="lbl" tabindex="-1">${T(`${i+1} / ${Q.length}`,`${i+1} of ${Q.length}`)}</p><div class="msg"><small>${T('उदाहरण','Example')} · ${ch}</small>${m}</div><div class="q"><button type="button">${T('भरोसा ठीक है','Safe to trust')}</button><button type="button">${T('ठगी है','It’s a scam')}</button></div><div class="ans" aria-live="polite"></div>`;
if(f)box.querySelector('.lbl').focus({preventScroll:true});box.querySelectorAll('.q button').forEach((b,k)=>b.onclick=()=>answer(k,b))};
const answer=(k,b)=>{const ok=k===Q[i][2],an=box.querySelector('.ans');right+=ok;b.setAttribute('aria-pressed',true);box.querySelectorAll('.q button').forEach(x=>x.disabled=true);
an.classList.add(ok?'ok':'bad');an.innerHTML=`<p><b>${ok?T('सही पकड़ा','Right'):Q[i][2]?T('यह ठगी थी','This was a scam'):T('यहाँ भरोसा ठीक था','This one was safe')}</b>${Q[i][3]}</p>`;
const n=document.createElement('button');n.type='button';n.className='btn y';n.textContent=i<Q.length-1?T('अगला','Next'):T('नतीजा देखिए','See result');n.onclick=()=>{++i<Q.length?ask(1):end()};box.append(n);n.focus({preventScroll:true})};
const end=()=>{box.innerHTML=`<p class="big" tabindex="-1">${right} / ${Q.length}</p><p>${right===Q.length?T('आपको फँसाना मुश्किल है। अब यही टेस्ट अपने माता-पिता को दीजिए।','You’d be hard to fool. Now give this test to your parents.'):T('याद रखिए: फ़ोन या मैसेज आया हो, तो रुकिए। ऐप ख़ुद खोलिए, नंबर ख़ुद ढूँढिए।','Remember: if they contacted you, stop. Open the app yourself and find the number yourself.')}</p><button class="btn y" type="button">${T('फिर से','Try again')}</button>`;
box.querySelector('.big').focus({preventScroll:true});box.querySelector('button').onclick=()=>{i=right=0;ask(1)}};ask()}
}
