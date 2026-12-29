// Interpretations and separate study prompts. Portrait sheets follow author order.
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
,
["रामधारी सिंह ‘दिनकर’","रश्मिरथी","https://egyankosh.ac.in/bitstream/123456789/82807/1/Unit-20.pdf#page=10",[["मनुष्य अपनी पूरी शक्ति लगा दे तो पत्थर जैसी बाधा भी पिघल सकती है।","सबसे कठिन समझे जाने वाले अध्याय का एक सवाल हल करें।"]]],
["नरेन्द्र मोदी","परीक्षा पे चर्चा","https://www.pib.gov.in/PressReleasePage.aspx?PRID=2225377&lang=1&reg=3",[["अपनी होड़ खुद से रखिए। देखिए, पिछली बार से आप कहाँ बेहतर हुए हैं।","अपने दो मॉक टेस्ट में एक ही विषय के अंक मिलाएँ।"]]],
["स्टीव जॉब्स","स्टैनफर्ड दीक्षांत भाषण","https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says",[["आगे देखते हुए हर अनुभव का अर्थ समझ नहीं आता। पीछे मुड़ने पर उनके बीच का रिश्ता दिखता है।","आज के अध्याय को किसी पुराने पाठ से जोड़ें।"]]],
["अल्बर्ट आइंस्टीन","जिज्ञासा पर विचार","https://en.wikiquote.org/wiki/Einstein",[["सवाल पूछते रहो। जिज्ञासा अपने आप में कीमती है।","जिस उत्तर को रट लिया है, उसके पीछे का कारण खोजें।"]]],
["निकोला टेस्ला","मेरे आविष्कार","https://teslauniverse.com/nikola-tesla/articles/my-inventions-i-my-early-life",[["कोई विचार आते ही मैं पहले मन में उसका रूप बनाता हूँ और जाँचता हूँ कि वह चलेगा कैसे।","हल लिखने से पहले सवाल का चित्र मन में बनाएँ।"]]],
["श्री स्वामी निश्चलानंद सरस्वती जी","आईआईटी धनबाद में संवाद","https://www.livehindustan.com/jharkhand/dhanbad/story-swami-nishchalanand-saraswati-addresses-iit-ism-students-on-vedic-mathematics-and-self-discovery-201758674371990.html",[["अपनी ऊर्जा लक्ष्य की ओर लगाओ। स्वयं संयम रखो और संयमी लोगों की संगति चुनो।","पढ़ाई के अगले आधे घंटे के लिए फोन दूर रख दें।"]]],
["डॉ. ए. पी. जे. अब्दुल कलाम","राष्ट्रपति के प्रेरक विचार","https://www.presidentofindia.gov.in/dr-apj-abdul-kalam/quotes",[["जीवन में उतार-चढ़ाव आते रहेंगे। अपनी सोचने की शक्ति को अपनी सबसे बड़ी पूँजी बनाइए।","एक प्रश्न को दूसरे तरीके से हल करने की कोशिश करें।"]]],
["डॉ. भीमराव आंबेडकर","नागपुर संबोधन, 1942","https://www.mea.gov.in/Images/CPV/Volume17_Part_III.pdf#page=305",[["शिक्षा हासिल करो, संगठित होकर संघर्ष करो। अपने ऊपर विश्वास रखो और आशा बनाए रखो।","किसी साथी के साथ एक कठिन विषय दोहराएँ।"]]],
["महात्मा गांधी","अहिंसा पर विचार","https://www.mkgandhi.org/sfgbook/eleventh.php",[["सच्ची ताकत मन की उस दृढ़ता से आती है जिसे तोड़ा नहीं जा सकता।","आपकी तैयारी जब रुकी थी, तब वापसी कैसे हुई थी? लिखें।"]]],
["मलाला यूसुफ़ज़ई","शिक्षा पर संबोधन","https://en.wikiquote.org/wiki/Malala_Yousafzay",[["एक बच्चे को शिक्षक, किताब और कलम मिलें तो दुनिया बदलने की शुरुआत हो सकती है।","आज सीखी एक बात किसी और को सिखाएँ।"]]],
["नेल्सन मंडेला","लॉन्ग वॉक टू फ़्रीडम","https://en.wikiquote.org/wiki/Nelson_Mandela",[["जिसे हम मंज़िल मानते हैं, वह कभी-कभी एक लंबी और कठिन यात्रा का पहला कदम होता है।","एक लक्ष्य पूरा हुआ है तो अगला छोटा कदम तय करें।"]]],
["मदर टेरेसा","सेवा पर विचार","https://en.wikiquote.org/wiki/Mother_Teresa",[["हमारा योगदान एक बूँद जितना हो सकता है। उसके बिना सागर में भी एक बूँद कम होगी।","कम समय मिला है तो भी एक फ्लैशकार्ड दोहराएँ।"]]],
["मार्टिन लूथर किंग जूनियर","समानता का सपना","https://www.nobelpeaceprize.org/laureates/1964",[["किसी इंसान का मूल्य उसके चरित्र से पहचाना जाए, उसकी त्वचा के रंग से नहीं।","किसी सहपाठी का ऐसा गुण लिखें जिससे आप सीख सकते हैं।"]]],
["मैरी क्यूरी","अपने शब्दों में","https://www.mariecurie.org.uk/about-us/our-history/marie-curie-the-scientist",[["काम में लगे रहने के साथ यह भरोसा भी रखो कि तुम्हारे भीतर कोई खास क्षमता है।","एक विषय चुनें जिसमें अभ्यास से सुधार दिखा हो।"]]],
["सी. वी. रमन","नोबेल व्याख्यान, 1930","https://www.nobelprize.org/uploads/2018/06/raman-lecture.pdf#page=1",[["कुदरत की एक साधारण घटना पर ध्यान देने से ज्ञान की पूरी नई शाखा खुल सकती है।","आसपास की किसी घटना के पीछे का विज्ञान समझाएँ।"]]],
["रिचर्ड फ़ाइनमैन","कार्गो कल्ट साइंस","https://calteches.library.caltech.edu/3043/",[["खुद को धोखा देने से बचना सबसे ज़रूरी है, क्योंकि अपने ही तर्क पर सबसे आसानी से यकीन होता है।","अनुमान से सही हुए सवालों को बिना विकल्प देखे हल करें।"]]],
["बर्ट्रेंड रसेल","आत्मकथा","https://en.wikiquote.org/wiki/The_Autobiography_of_Bertrand_Russell",[["प्रेम की चाह, ज्ञान की खोज और दूसरों के दुख की अनुभूति ने मेरे जीवन को दिशा दी।","अपनी पढ़ाई से किसकी मदद करना चाहते हैं, यह लिखें।"]]],
["दलाई लामा","करुणा और व्यक्ति","https://www.dalailama.com/messages/compassion-and-human-values/compassion",[["दूसरों के सुख की सच्ची चिंता हमारे अपने मन को भी शांति देती है।","किसी परेशान साथी की बात बिना टोके सुनें।"]]],
["आइज़ैक न्यूटन","रॉबर्ट हुक को पत्र","https://en.wikiquote.org/wiki/Isaac_Newton",[["मुझे दूर तक दिखाई दिया क्योंकि मुझसे पहले बहुत से लोगों ने ज्ञान की ऊँचाइयाँ छुई थीं।","एक अच्छे हल में इस्तेमाल हुआ तरीका अपनी कॉपी में लिखें।"]]],
["चार्ल्स डार्विन","आत्मकथा","https://darwin-online.org.uk/converted/pdf/1887_Letters_F1452.1.pdf#page=125",[["कठिन और अनसुलझे प्रश्नों पर देर तक धैर्य रख पाना मेरे काम में बहुत उपयोगी रहा।","अटका हुआ सवाल कल के लिए लिखें और एक संकेत खोजें।"]]],
["गैलीलियो गैलिली","द असेयर","https://en.wikiquote.org/wiki/Galileo_Galilei",[["प्रकृति की किताब पढ़नी है तो गणित की भाषा और उसके चिन्ह समझने होंगे।","एक सूत्र के हर चिन्ह का अर्थ और इकाई लिखें।"]]],
["लियोनार्दो दा विंची","चित्रकला पर विचार","https://en.wikiquote.org/wiki/Leonardo_da_Vinci",[["पहले प्रयास में गलती सभी से होती है। उसे पहचानना सीखेंगे, तभी सुधार पाएँगे।","अपने उत्तर की तुलना हल से करें और पहला गलत कदम घेरें।"]]],
["श्रीनिवास रामानुजन","जी. एच. हार्डी को पत्र","https://en.wikiquote.org/wiki/Srinivasa_Ramanujan",[["विश्वविद्यालय में पढ़ने का अवसर नहीं मिला, पर खाली समय मैंने गणित की खोज में लगाया।","आज के खाली पंद्रह मिनट एक मनपसंद विषय को दें।"]]],
["थॉमस एडिसन","प्रयोगों का अनुभव","https://quoteinvestigator.com/2012/07/31/edison-lot-results/",[["असफल प्रयोग भी नतीजा देते हैं। वे बताते हैं कि कौन-से तरीके काम नहीं करते।","जिस तरीके से याद नहीं रहता, उसकी जगह खुद से प्रश्न पूछें।"]]],
["माइकल फ़ैराडे","प्रयोगशाला के विचार","https://en.wikiquote.org/wiki/Michael_Faraday",[["विचार सपने जैसा लगे तो भी कुछ प्रयोग करके उसे परखो।","अपने अनुमान के पक्ष और विपक्ष में एक-एक उदाहरण ढूँढें।"]]],
["स्टीफ़न हॉकिंग","जिज्ञासा का संदेश","https://www.hawking.org.uk/in-words",[["नज़र उठाकर तारों को देखो और जो दिखाई देता है उसे समझने की जिज्ञासा रखो।","एक ऐसा प्रश्न खोजें जिसका उत्तर अभी नहीं पता।"]]],
["एडा लवलेस","एनालिटिकल इंजन पर टिप्पणियाँ","https://en.wikiquote.org/wiki/Ada_Lovelace",[["संबंधों को ठीक से समझ लें तो गणना के तरीकों को संख्याओं के बाहर भी काम में ला सकते हैं।","दो अलग विषयों में दिखने वाला एक पैटर्न पहचानें।"]]],
["सुकरात","प्लेटो की अपॉलजी","https://en.wikiquote.org/wiki/Socrates",[["अपने जीवन और अपने विश्वासों की जाँच करना भी सार्थक जीवन का हिस्सा है।","पढ़ाई की एक पुरानी आदत जाँचें। क्या उससे सच में लाभ हुआ?"]]],
["प्लेटो","रिपब्लिक, पुस्तक सात","https://scriptura.si/works/plato-republic/23/",[["जबरन रटाई हुई बात मन में देर तक नहीं ठहरती। सीखने में रुचि जगाओ।","एक नीरस तथ्य को किसी कहानी से जोड़कर याद करें।"]]],
["अरस्तू","निकोमैखियन एथिक्स","https://en.wikiquote.org/wiki/Aristotle",[["जिस काम को सीखना है, उसे करने से ही उसकी कुशलता आती है।","सिर्फ हल पढ़ने के बजाय खुद पूरा उत्तर लिखें।"]]],
["कन्फ़्यूशियस","अनलेक्ट्स","https://en.wikiquote.org/wiki/Confucius",[["सीखने के साथ मनन भी ज़रूरी है। पढ़े बिना सोचना और सोचे बिना पढ़ना, दोनों अधूरे हैं।","पिछले पन्ने का निष्कर्ष एक वाक्य में लिखें।"]]],
["लाओत्से","ताओ ते चिंग, 64","https://en.wikiquote.org/wiki/Lao-Tse",[["दूर से दूर की यात्रा भी वहीं से शुरू होती है जहाँ तुम्हारे पैर टिके हैं।","पूरे पाठ्यक्रम से घबराहट हो तो पहला विषय खोलें।"]]],
["गौतम बुद्ध","धम्मपद, गाथा 122","https://nanda.online-dhamma.net/tipitaka/sutta/khuddaka/dhammapada/dhp-contrast-reading/dhp-contrast-reading-en-chap09/",[["जैसे घड़ा बूँद-बूँद भरता है, वैसे ही छोटे अच्छे कर्म जुड़ते हैं।","रोज़ के अभ्यास में आज तीन शब्द और जोड़ें।"]]],
["सेनेका","जीवन की संक्षिप्तता पर","https://en.wikiquote.org/wiki/Lucius_Annaeus_Seneca",[["जीवन का बहुत-सा समय हमारी नज़र के सामने ही व्यर्थ चला जाता है।","पिछले एक घंटे का हिसाब देखकर एक भटकाव कम करें।"]]],
["एपिक्टेटस","एनकिरिडियन, 1","https://en.wikiquote.org/wiki/Epictetus",[["पहचानो कि कौन-सी बात तुम्हारे हाथ में है और कौन-सी तुम्हारे बस से बाहर।","कटऑफ की चिंता छोड़कर आज के अभ्यास की संख्या तय करें।"]]],
["सिसरो","डी ओराटोरे","https://attalus.org/cicero/deoratore1B.html",[["नियमित लिखने से विचारों में क्रम आता है और बोलने की कला भी निखरती है।","दो मिनट बोलने से पहले चार मुख्य बिंदु लिखें।"]]],
["विलियम शेक्सपियर","मेज़र फ़ॉर मेज़र","https://shakespeare.mit.edu/measure/measure.1.4.html",[["कभी-कभी संदेह हमें कोशिश से पहले रोक देता है और हाथ आ सकने वाला अवसर भी छूट जाता है।","कठिन लग रहे प्रश्न का पहला चरण लिखें।"]]],
["जॉन मिल्टन","पैराडाइज़ लॉस्ट","https://en.wikiquote.org/wiki/John_Milton",[["मन की अपनी दुनिया है। उसका नज़रिया एक ही परिस्थिति का अनुभव बदल सकता है।","कम अंक में छिपा सुधार का एक अवसर ढूँढें।"]]],
["राल्फ़ वाल्डो इमर्सन","सेल्फ़-रिलायंस","https://en.wikiquote.org/wiki/Ralph_Waldo_Emerson",[["अपने विवेक पर भरोसा रखो। अपनी समझ की आवाज़ पहचानना सीखो।","उत्तर देखते ही राय बदलने से पहले अपना तर्क जाँचें।"]]],
["हेनरी डेविड थोरो","वॉल्डन","https://www.walden.org/quotation-category/life/",[["अपने सपनों की दिशा में विश्वास के साथ चलने पर अनपेक्षित रास्ते खुलते हैं।","अपने लक्ष्य से जुड़ा एक काम आज ही करें।"]]],
["मार्क ट्वेन","पुडनहेड विल्सन","https://www.gutenberg.org/files/102/102-h/102-h.htm",[["पुरानी आदत को एक झटके में बाहर नहीं फेंक सकते। उसे सीढ़ी-दर-सीढ़ी उतारना पड़ता है।","स्क्रीन पर बिताए समय में आज दस मिनट की कमी करें।"]]],
["चार्ल्स डिकेंस","डेविड कॉपरफ़ील्ड","https://www.dickens-online.info/david-copperfield-page116.html",[["काम को टालते रहना चुपचाप हमारा समय चुरा लेता है।","पेंडिंग सूची का सबसे छोटा काम अभी निपटाएँ।"]]],
["लुइसा मे अल्कॉट","लिटिल विमेन","https://www.gutenberg.org/files/514/514-h/514-h.htm",[["तूफ़ान का डर घट रहा है क्योंकि मैं अपनी नाव चलाना सीख रही हूँ।","समय की घबराहट घटाने के लिए पाँच प्रश्न टाइमर लगाकर करें।"]]],
["जेन ऑस्टिन","प्राइड ऐंड प्रेजुडिस","https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",[["उँगलियाँ उतनी कुशल नहीं चलतीं तो पहले देखूँ कि मैंने अभ्यास कितना किया है।","जिस कौशल में कमी लगती है, उसके अभ्यास की तारीखें गिनें।"]]],
["रॉबर्ट लुई स्टीवेंसन","एल डोराडो","https://en.wikiquote.org/wiki/Robert_Louis_Stevenson",[["उम्मीद के साथ चलने का आनंद कई बार मंज़िल तक पहुँचने से भी बड़ा होता है।","आज की पढ़ाई में सबसे दिलचस्प बात कौन-सी लगी?"]]],
["विंस्टन चर्चिल","हैरो का भाषण","https://winstonchurchill.org/resources/quotes/famous-quotations-and-stories/",[["सिर्फ़ मुश्किल देखकर हार मत मानो। अपना निर्णय विवेक और सम्मान के आधार पर लो।","एक असफल प्रयास के बाद रणनीति जाँचें और फिर शुरू करें।"]]],
["जॉन एफ़. केनेडी","राइस विश्वविद्यालय संबोधन","https://www.jfklibrary.org/sites/default/files/2020-04/Why%20Choose%20the%20Moon%20final.pdf#page=6",[["कठिन लक्ष्य हमें अपनी क्षमता और ऊर्जा एक जगह जुटाने के लिए प्रेरित करते हैं।","सबसे चुनौतीपूर्ण विषय को दिन का सबसे अच्छा समय दें।"]]],
["फ़्रैंकलिन डी. रूज़वेल्ट","पहला शपथग्रहण भाषण","https://avalon.law.yale.edu/20th_century/froos1.asp",[["कभी असली रुकावट वह डर होता है जो ज़रूरी कदम उठाने से रोकता है।","जिस बात का डर है उसके लिए एक व्यावहारिक उपाय लिखें।"]]],
["एलेनर रूज़वेल्ट","यू लर्न बाय लिविंग","https://en.wikiquote.org/wiki/Eleanor_Roosevelt",[["हर बार डर का सामना करने पर अपने साहस और क्षमता पर भरोसा बढ़ता है।","जिस विषय का टेस्ट नहीं दे रहे थे, उसके दस सवाल करें।"]]],
["बराक ओबामा","विद्यार्थियों को संबोधन","https://obamawhitehouse.archives.gov/the-press-office/remarks-president-a-national-address-americas-schoolchildren",[["असफलता को अपनी पहचान मत बनने दो। उससे समझो कि अगली बार क्या बदलना है।","गलत उत्तरों को ज्ञान, समय और जल्दबाज़ी में बाँटें।"]]],
["माया एंजेलो","हार और हौसला","https://en.wikiquote.org/wiki/Maya_Angelou",[["कई हारों से गुज़रकर भी हम हार मानने से इनकार कर सकते हैं।","वह मौका याद करें जब मुश्किल के बाद भी आपने वापसी की थी।"]]],
["जे. के. रोलिंग","हार्वर्ड दीक्षांत भाषण","https://news.harvard.edu/gazette/story/2008/06/text-of-j-k-rowling-speech/",[["असफलता के बाद गैरज़रूरी चीज़ें छँट गईं और मैं अपनी सबसे प्रिय चीज़ पर ध्यान दे सकी।","इस हफ़्ते की सूची से एक गैरज़रूरी काम हटाएँ।"]]],
["ओपरा विन्फ़्रे","हार्वर्ड दीक्षांत भाषण","https://news.harvard.edu/gazette/story/2013/05/winfrey-failure-is-just-movement/",[["कभी असफलता हमें ठहरकर दिशा बदलने का संकेत देती है।","बार-बार एक जैसा नतीजा आ रहा है तो अभ्यास का तरीका बदलें।"]]],
["सेरेना विलियम्स","वोग में आत्मकथ्य","https://www.vogue.com/article/serena-williams-retirement-in-her-own-words",[["मैंने अपनी बहन की हार के कारणों को समझा ताकि वैसी ही गलती मैं न दोहराऊँ।","किसी साथी से पूछें कि पिछले टेस्ट ने उसे क्या सिखाया।"]]]
];
// Interleave six new voices with four existing entries per block.
const schedule=[];
for(let block=0;block<9;block++){
 for(let j=0;j<6;j++)schedule.push([9+block*6+j,0]);
 for(let j=0;j<4;j++){
  const k=block*4+j;
  schedule.push([k%9,Math.floor(k/9)])
 }
}
const halfDay=43200000;
// Midnight UTC is 05:30 in India. Shift the boundary by 30 minutes.
const origin=Date.parse('2026-12-29T06:00:00+05:30');
export function thought(now){
 const slot=Math.floor((now-origin)/halfDay);
 const [i,index]=schedule[((slot%schedule.length)+schedule.length)%schedule.length];
 const [author,work,url,entries]=writers[i];
 const [line,task]=entries[index];
 return {slot,i,author,work,url,line,task,next:origin+(slot+1)*halfDay}
}
const sheets=['authors.webp',...Array.from({length:6},(_,j)=>'portraits'+j+'.webp')].map(file=>new URL(file,import.meta.url).href);
const css=`
:host{display:block;order:-2;min-width:0;--gold:#f6cf86;--mint:#94ebdc}
*{box-sizing:border-box}
article{display:grid;grid-template-columns:max(195px,19%) minmax(0,1fr) max(195px,19%);align-items:center;overflow:hidden;border-radius:18px;background:radial-gradient(ellipse at 100% 0,#164450,transparent 54%),linear-gradient(105deg,#04152b 12%,#112846 75%,#0c2639);color:#fff;box-shadow:0 5px 18px #152a4418;border:1px solid #36516a;font-family:system-ui,"Noto Sans Devanagari",sans-serif}
.face{align-self:center;justify-self:center;position:relative;width:min(100%,172px);height:154px}
.face:before{content:"";position:absolute;inset:0;background-image:var(--art);background-size:300% 300%;background-position:var(--pos);aspect-ratio:1;max-height:100%;max-width:100%;margin:auto;mask-image:linear-gradient(90deg,#000 78%,transparent)}
.copy{text-align:center;padding:17px 14px;min-width:0}
.label,.action b{font-size:14px;color:var(--mint);font-weight:650;line-height:1.5}
.label,footer{justify-content:center}.label{display:flex;align-items:center;gap:9px}.label:before,.label:after{content:"";width:24px;height:2px;background:var(--gold)}
p{margin:8px 0 6px;font:600 clamp(22px,1.65vw,32px)/1.48 "Noto Serif Devanagari","Nirmala UI",serif;color:#fffaf0;text-wrap:balance}
footer{display:grid;gap:2px}
strong{color:var(--gold);font-size:16px}a{color:#c6d4e6;font-size:13px;text-underline-offset:4px;text-decoration-color:#ffffff55}
.action{padding:4px clamp(16px,2vw,34px);border-left:1px solid #ffffff36;display:grid;gap:6px;font-size:16px;line-height:1.55;color:#f2fcff}
@media(max-width:930px){
article{grid-template-columns:118px 1fr 118px}.copy{padding:14px 0}.face{height:118px;min-height:0}
.action{grid-column:1/-1;border-left:none;border-top:1px solid #ffffff26;padding:9px 15px;display:block;text-align:center;font-size:14px;background:#06132545}.action b{margin-right:10px}
}
@media(max-width:600px){
article{grid-template-columns:1fr;border-radius:14px}
.face{width:76px;height:76px;margin:10px auto 0;border-radius:50%;overflow:hidden;border:1px solid #f6cf8680}
.face:before{mask-image:none}
.copy{padding:6px 12px 10px}.label,.action b{font-size:12px}.label{gap:6px}.label:before,.label:after{width:13px}
p{font-size:18px;line-height:1.5;margin:5px 0;text-wrap:balance}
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
   const face=get('.face'),art=sheets[Math.floor(q.i/9)];face.style.setProperty('--art','url("'+art+'")');face.style.setProperty('--pos',(q.i%3)*50+'% '+Math.floor((q.i%9)/3)*50+'%');
   face.setAttribute('aria-label',q.author+' का कलात्मक चित्र');
   get('.label').textContent='आज की प्रेरणा';
   get('p').textContent=q.line;get('strong').textContent=q.author;
   get('a').href=q.url;get('a').textContent=q.work+' · भावार्थ ↗';
   get('span').textContent=q.task
  }
  this.timer=setTimeout(this.update,q.next-now+25)
 }
});
