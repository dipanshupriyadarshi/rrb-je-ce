// Each author has four Hindi interpretations, paired with separate study prompts.
const writers=[
 ['स्वामी विवेकानंद','ज्ञानयोग · God in Everything','https://ramakrishnavivekananda.info/vivekananda/volume_2/jnana-yoga/god_in_everything.htm',[
  ['हज़ार बार असफल हुए हो, तो एक बार फिर कोशिश करो।','पिछले टेस्ट का एक छूटा हुआ सवाल फिर हल करें।'],
  ['छोटी ठोकरों से घबराकर अपना लक्ष्य मत छोड़ो।','कम अंक वाले विषय से पाँच प्रश्न चुनें।'],
  ['मन को ऊँचे विचारों से भरो। उन्हें बार-बार सुनो और उन पर मनन करो।','पढ़ाई शुरू करने की अपनी वजह एक पंक्ति में लिखें।'],
  ['संघर्ष के बिना जीवन का स्वाद ही क्या होता?','जिस अध्याय से डर लगता है, उसके पहले दो पन्ने पढ़ें।']
 ]],
 ['रवीन्द्रनाथ ठाकुर','गीतांजलि · 35–36','https://www.gutenberg.org/files/7164/7164-h/7164-h.htm',[
  ['मन भय से मुक्त हो और सिर ऊँचा रहे।','अंकों का अनुमान लगाए बिना एक अभ्यास सेट पूरा करें।'],
  ['मेरी कोशिशें पूर्णता की ओर निरंतर बढ़ती रहें।','आज के एक उत्तर को कल से थोड़ा बेहतर बनाएँ।'],
  ['मुझे शक्ति दो कि मैं सुख और दुख दोनों को सहजता से सँभाल सकूँ।','अच्छे और खराब, दोनों टेस्ट की एक-एक सीख लिखें।'],
  ['मेरा मन रोज़ की छोटी चिंताओं से ऊपर उठ सके।','अगले बीस मिनट के लिए एक ही काम चुनें।']
 ]],
 ['अब्राहम लिंकन','इशम रीविस को पत्र · 1855','https://papersofabrahamlincoln.org/documents/D200867',[
  ['सफल होने का तुम्हारा अपना संकल्प किसी भी एक और चीज़ से ज़्यादा मायने रखता है।','आज की पढ़ाई का एक स्पष्ट लक्ष्य तय करें।'],
  ['किताबें लेकर तब तक पढ़ो, जब तक उनकी मुख्य बातें समझ न आ जाएँ।','किताब बंद करके तीन मुख्य बातें अपने शब्दों में लिखें।'],
  ['पढ़ने के लिए बड़े शहर में होना ज़रूरी नहीं। समझने की क्षमता तुम्हारे साथ रहती है।','जो किताब पास है, उसी से एक कठिन विषय शुरू करें।'],
  ['तुमने मन में पक्का निश्चय कर लिया, तो आधे से अधिक काम हो गया।','अगले मॉक टेस्ट की तारीख आज तय करें।']
 ]],
 ['हेलेन केलर','Optimism · 1903','https://www.gutenberg.org/files/31622/31622-h/31622-h.htm',[
  ['कठिनाइयों से जूझना हमें मज़बूत, धैर्यवान और दूसरों का मददगार बनाता है।','एक मुश्किल सवाल का हल किसी साथी को समझाएँ।'],
  ['मुश्किलों से सामना होने पर ही मेरी आशा और गहरी हुई।','पिछली हार के बाद आपने जो बदला, उसे लिखें।'],
  ['अँधेरे का अनुभव होने से ही मैं रोशनी की क़ीमत जानती हूँ।','जिस विषय में पहले दिक्कत थी, उसमें अपनी प्रगति देखें।'],
  ['आशा का एक काम बेहतर भविष्य की कल्पना करना है, दूसरा उसके लिए काम करना।','कल की पहली पढ़ाई के लिए किताब और पेज तय करें।']
 ]],
 ['फ़्रेडरिक डगलस','वेस्ट इंडिया मुक्ति भाषण · 1857','https://libraryweb.org/~digitized/books/Two_Speeches_by_Frederick_Douglass.pdf#page=24',[
  ['जहाँ संघर्ष नहीं, वहाँ प्रगति नहीं।','जिस प्रश्न को बार-बार टाल रहे हैं, उसे दस मिनट दें।'],
  ['बिना ज़मीन जोते फ़सल की उम्मीद कैसे की जा सकती है?','टेस्ट से पहले बुनियादी परिभाषाएँ दोहराएँ।'],
  ['बदलाव की चुनौती कभी मन की होती है, कभी शरीर की, कभी दोनों की।','थकान हो तो थोड़ा आराम करें और फिर छोटा लक्ष्य लें।'],
  ['समुद्र चाहने वाले उसकी लहरों की गूँज से कैसे बच सकते हैं?','अभ्यास में हुई गलती को अपनी नोटबुक में दर्ज करें।']
 ]],
 ['मार्कस ऑरेलियस','मेडिटेशन्स','https://www.gutenberg.org/ebooks/2680',[
  ['जो काम रास्ता रोकता है, वही आगे बढ़ने का रास्ता बन सकता है।','आज अपनी सबसे आम गलती पर पाँच सवाल करें।'],
  ['सुबह उठना मुश्किल लगे तो याद करो कि तुम्हें कौन-सा काम करना है।','फोन देखने से पहले दस मिनट पुराना पाठ दोहराएँ।'],
  ['हर काम पर ऐसा ध्यान दो जैसे अभी तुम्हारे पास बस यही एक काम हो।','एक समय में एक ही सवाल हल करें।'],
  ['मन भटक जाए तो जितनी जल्दी हो सके, अपने काम पर लौट आओ।','जहाँ पढ़ना छोड़ा था, वहीं से एक पन्ना पूरा करें।']
 ]],
 ['कबीर दास','प्रचलित दोहे','https://vedpath.org/en/dohas/kabir-ke-dohe/',[
  ['माली सौ घड़े पानी दे, फिर भी फल अपनी ऋतु में ही आता है।','अपने अंकों की तुलना रोज़ की जगह हफ़्ते भर बाद करें।'],
  ['दूसरों में दोष खोजने निकला तो अपने भीतर झाँकना सीखा।','गलत उत्तर का कारण खुद पहचानें।'],
  ['जो हमारी कमियाँ दिखाए, उसे पास रखना चाहिए।','किसी साथी से अपना एक उत्तर जँचवाएँ।'],
  ['कल पर छोड़ा काम आज कर लो, और आज का काम अभी।','दो मिनट में पहला सवाल शुरू करें।']
 ]],
 ['बेंजामिन फ़्रैंकलिन','The Way to Wealth','https://www.gutenberg.org/ebooks/43855',[
  ['छोटी-छोटी चोटें भी बड़े पेड़ को गिरा देती हैं।','एक बड़े अध्याय को चार छोटे हिस्सों में बाँटें।'],
  ['खोया हुआ समय फिर नहीं मिलता।','दस मिनट निकालकर कल के पाँच फ्लैशकार्ड दोहराएँ।'],
  ['आज का एक काम आने वाले दो कल से अधिक मूल्यवान है।','अधूरी सूची में से एक काम पहले पूरा करें।'],
  ['जीवन से प्रेम है तो समय सँभालो। जीवन इसी से बनता है।','पढ़ाई और आराम, दोनों के लिए समय रखें।']
 ]],
 ['थियोडोर रूज़वेल्ट','Citizenship in a Republic · 1910','https://www.presidency.ucsb.edu/documents/address-the-sorbonne-paris-france-citizenship-republic',[
  ['श्रेय उस व्यक्ति को है जो खुद मैदान में उतरता है।','तैयारी अधूरी लग रही है तो भी एक छोटा टेस्ट दें।'],
  ['गलती और चूक की गुंजाइश हर सच्चे प्रयास में होती है।','हर गलत सवाल के आगे उसका कारण लिखें।'],
  ['यदि हार भी हो, तो कम से कम किसी बड़े काम का साहस करते हुए हो।','आज कठिन स्तर का एक अभ्यास सेट चुनें।'],
  ['दूर खड़े होकर कमी गिनने से बड़ा काम है धूल और पसीने में डटकर कोशिश करना।','दूसरों के स्कोर से पहले अपना पिछला पेपर देखें।']
 ]]
];
const halfDay=43200000;
// Midnight UTC is 05:30 in India. Shift the boundary by 30 minutes.
const origin=Date.parse('2026-12-29T06:00:00+05:30');
export function thought(now){
 const slot=Math.floor((now-origin)/halfDay);
 const n=((slot%36)+36)%36,i=n%writers.length;
 const [author,work,url,entries]=writers[i];
 const [line,task]=entries[Math.floor(n/writers.length)];
 return {slot,i,author,work,url,line,task,period:n%2?'शाम':'सुबह',next:origin+(slot+1)*halfDay}
}
const art=new URL('./authors.webp',import.meta.url).href;
const css=`
:host{display:block;order:-1;min-width:0;--gold:#f6cf86;--mint:#94ebdc}
*{box-sizing:border-box}
article{display:grid;grid-template-columns:clamp(136px,11vw,188px) minmax(0,1fr) minmax(230px,24%);align-items:center;overflow:hidden;border-radius:18px;background:radial-gradient(ellipse at 100% 0,#164450,transparent 54%),linear-gradient(105deg,#04152b 12%,#112846 75%,#0c2639);color:#fff;box-shadow:0 5px 18px #152a4418;border:1px solid #36516a;font-family:system-ui,"Noto Sans Devanagari",sans-serif}
.face{align-self:stretch;position:relative;min-height:142px}
.face:before{content:"";position:absolute;inset:0;background-image:var(--art);background-size:300% 300%;background-position:var(--pos);aspect-ratio:1;max-height:100%;max-width:100%;margin:auto;mask-image:linear-gradient(90deg,#000 78%,transparent)}
.copy{padding:17px 20px;min-width:0}
.label,.action b{font-size:14px;color:var(--mint);font-weight:650;line-height:1.5}
.label{display:flex;align-items:center;gap:9px}.label:before{content:"";width:24px;height:2px;background:var(--gold)}
p{margin:8px 0 6px;font:600 clamp(22px,1.65vw,32px)/1.48 "Noto Serif Devanagari","Nirmala UI",serif;color:#fffaf0;text-wrap:balance}
footer{display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 12px}
strong{color:var(--gold);font-size:16px}a{color:#c6d4e6;font-size:13px;text-underline-offset:4px;text-decoration-color:#ffffff55}
.action{padding:4px clamp(16px,2vw,34px);border-left:1px solid #ffffff36;display:grid;gap:6px;font-size:16px;line-height:1.55;color:#f2fcff}
@media(max-width:930px){
article{grid-template-columns:122px 1fr}.copy{padding:14px}.face{min-height:120px}
.action{grid-column:1/-1;border-left:none;border-top:1px solid #ffffff26;padding:9px 15px;display:block;font-size:14px;background:#06132545}.action b{margin-right:10px}
}
@media(max-width:540px){
article{grid-template-columns:82px minmax(0,1fr);border-radius:14px}
.face{min-height:83px;align-self:start;margin-top:16px}.face:before{border-radius:0 10px 10px 0}
.copy{padding:13px 12px}.label,.action b{font-size:12px}.label{gap:5px}.label:before{width:12px}
p{font-size:18px;line-height:1.55;margin:6px 0;text-wrap:pretty}
strong{font-size:14px}a{font-size:12px}.action{font-size:14px}}
@media print{:host{display:none!important}}`;
if(!customElements.get('pe-inspiration'))customElements.define('pe-inspiration',class extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style><article lang="hi" aria-label="आज की प्रेरणा"><div class="face" role="img"></div><div class="copy"><div class="label"></div><p></p><footer><strong></strong><a target="_blank" rel="noopener noreferrer"></a></footer></div><div class="action"><b>आज का अभ्यास</b><span></span></div></article>';
  this.update=this.update.bind(this)
 }
 connectedCallback(){
  this.update();document.addEventListener('visibilitychange',this.update);window.addEventListener('pageshow',this.update);window.addEventListener('focus',this.update)
 }
 disconnectedCallback(){
  clearTimeout(this.timer);document.removeEventListener('visibilitychange',this.update);window.removeEventListener('pageshow',this.update);window.removeEventListener('focus',this.update)
 }
 update(){
  clearTimeout(this.timer);
  const now=Date.now(),q=thought(now),get=s=>this.shadowRoot.querySelector(s);
  if(this.slot!==q.slot){
   this.slot=q.slot;
   const face=get('.face');face.style.setProperty('--art','url("'+art+'")');face.style.setProperty('--pos',(q.i%3)*50+'% '+Math.floor(q.i/3)*50+'%');
   face.setAttribute('aria-label',q.author+' का कलात्मक चित्र');
   get('.label').textContent='आज की प्रेरणा  ·  '+q.period;
   get('p').textContent=q.line;get('strong').textContent=q.author;
   get('a').href=q.url;get('a').textContent=q.work+' · भावार्थ ↗';
   get('span').textContent=q.task
  }
  this.timer=setTimeout(this.update,q.next-now+25)
 }
});
