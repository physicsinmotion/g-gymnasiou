/* Νέα δομή: 4 κόσμοι, Εξερεύνηση, Εξάσκηση, Εγώ. Κάθε κεφάλαιο: Θεωρία → Τεστ → Αποστολή. */
(function(){
/* ---------- δεδομένα ---------- */
const CH={
 bol:{n:"Φορτίο και νόμος του Coulomb",lv:"bol",pk:"bol"},
 okk:{n:"Ρεύμα και τάση",lv:"okk",pk:"okk"},
 krou:{n:"Νόμος του Ωμ και κυκλώματα",lv:"krou",pk:"krou"},
 aer:{n:"Ισχύς, ενέργεια και μαγνήτες",lv:"aer",pk:"aer"},
 thm:{n:"Ταλαντώσεις",lv:"thm",pk:"thm"},
 fld:{n:"Κύματα και ήχος",lv:"fld",pk:"fld"},
 lg1:{n:"Διάδοση του φωτός",lv:"lgt",pk:"lgt:dd",sub:"dd"},
 lg2:{n:"Ανάκλαση",lv:"lgt",pk:"lgt:an",sub:"an"},
 lg3:{n:"Διάθλαση και χρώμα",lv:"lgt",pk:"lgt:di",sub:"di"}};
const W4=[
 {id:"village",n:"Χωριό",ac:"το Χωριό",d:"Φορτίο και Coulomb",ch:["bol"],s:"Το χωριό έμεινε στο σκοτάδι. Τελείωσε το κεφάλαιο και άναψέ το.",open:()=>cityOpen(),to:null},
 {id:"city",n:"Πόλη",ac:"την Πόλη",d:"Ρεύμα, Ωμ, ενέργεια",ch:["okk","krou","aer"],s:"Η πόλη έμεινε στο σκοτάδι. Κάθε κεφάλαιο που τελειώνεις ανάβει έναν δρόμο.",open:()=>cityOpen(),to:null},
 {id:"space",n:"Διάστημα",ac:"το Διάστημα",d:"Ταλαντώσεις, κύματα",ch:["thm","fld"],s:"Οι δορυφόροι δεν στέλνουν σήμα. Κάθε κεφάλαιο ξυπνά ένα κομμάτι του σταθμού.",open:()=>cityOpen("space"),to:"iss"},
 {id:"light",n:"Πόλη του Φωτός",ac:"την Πόλη του Φωτός",d:"Ανάκλαση, διάθλαση",ch:["lg1","lg2","lg3"],s:"Οι φάροι έσβησαν. Κάθε κεφάλαιο που τελειώνεις ανάβει έναν.",open:()=>cityOpen("light"),to:"light"}];
const XP4=[
 {id:"moon",n:"Σελήνη",w:0},{id:"mars",n:"Άρης",w:1},{id:"jup",n:"Ευρώπη",w:2},{id:"sat",n:"Τιτάνας",w:3}];
const TH={
 bol:[["Δύο είδη φορτίου",["Θετικό (+) και αρνητικό (−). Μονάδα: 1 C (κουλόμπ).","Τα ομώνυμα απωθούνται, τα ετερώνυμα έλκονται."]],
  ["Μέσα στο άτομο",["Στον πυρήνα είναι τα πρωτόνια (+) και τα νετρόνια (ουδέτερα). Γύρω κινούνται τα ηλεκτρόνια (−).","Μετακινούνται μόνο ηλεκτρόνια. Όποιο σώμα χάνει ηλεκτρόνια φορτίζεται θετικά, όποιο παίρνει φορτίζεται αρνητικά."]],
  ["Διατήρηση του φορτίου",["Το φορτίο δεν χάνεται. Απλώς μοιράζεται αλλιώς στα σώματα.","Με τριβή τα δύο σώματα παίρνουν αντίθετα φορτία. Με επαφή παίρνουν ομώνυμα."]],
  ["Νόμος του Coulomb",["$F=k\\,\\frac{|q_1\\cdot q_2|}{r^2}$","Διπλάσιο φορτίο σημαίνει διπλάσια δύναμη. Διπλάσια απόσταση σημαίνει δύναμη 4 φορές μικρότερη."]]],
 okk:[["Τι είναι το ρεύμα",["Φορτισμένα σωματίδια που κινούνται όλα προς την ίδια κατεύθυνση. Στα μέταλλα είναι τα ελεύθερα ηλεκτρόνια.","Συμβατική φορά: από το + προς το − της μπαταρίας. Τα ηλεκτρόνια πάνε ανάποδα."]],
  ["Ένταση",["$I=\\frac{q}{t}$","Μονάδα: 1 A = 1 C/s. Ο χρόνος μπαίνει πάντα σε δευτερόλεπτα."]],
  ["Τάση",["$V=\\frac{E}{q}$","Δείχνει πόση ενέργεια παίρνει κάθε 1 C από την πηγή. Μονάδα: 1 V = 1 J/C."]],
  ["Κύκλωμα και όργανα",["Ρεύμα περνά μόνο όταν το κύκλωμα είναι κλειστό.","Το αμπερόμετρο μπαίνει σε σειρά, το βολτόμετρο παράλληλα."]]],
 krou:[["Αντίσταση",["$R=\\frac{V}{I}$","Μονάδα: 1 Ω (ωμ). Μεγάλη αντίσταση σημαίνει ότι το ρεύμα περνά πιο δύσκολα."]],
  ["Νόμος του Ωμ",["$I=\\frac{V}{R}$","Σε μεταλλικό αγωγό με σταθερή θερμοκρασία: διπλάσια τάση, διπλάσιο ρεύμα."]],
  ["Αντιστάτες σε σειρά",["Ίδιο ρεύμα σε όλους. Οι τάσεις προστίθενται.","$R_{ολ}=R_1+R_2$"]],
  ["Αντιστάτες παράλληλα",["Ίδια τάση σε όλους. Τα ρεύματα προστίθενται.","$\\frac{1}{R_{ολ}}=\\frac{1}{R_1}+\\frac{1}{R_2}$","Η ολική αντίσταση βγαίνει μικρότερη και από τη μικρότερη."]]],
 aer:[["Ισχύς",["$P=V\\cdot I$","Δείχνει πόσο γρήγορα καταναλώνει ενέργεια μια συσκευή. Μονάδα: 1 W = 1 J/s."]],
  ["Ενέργεια",["$E=P\\cdot t$","Στον λογαριασμό του ρεύματος: ισχύς σε kW επί χρόνο σε ώρες δίνει kWh."]],
  ["Θερμότητα από το ρεύμα",["Κάθε αγωγός με αντίσταση ζεσταίνεται όταν περνά ρεύμα: $Q=I^2\\cdot R\\cdot t$","Η ασφάλεια κόβει το ρεύμα πριν ζεσταθούν πολύ τα καλώδια."]],
  ["Μαγνήτες και ρεύμα",["Οι ομώνυμοι πόλοι απωθούνται, οι ετερώνυμοι έλκονται.","Το ρεύμα δημιουργεί μαγνητικό πεδίο. Έτσι δουλεύει ο ηλεκτρομαγνήτης."]]],
 thm:[["Τι είναι ταλάντωση",["Μια κίνηση που επαναλαμβάνεται γύρω από μια θέση ισορροπίας, όπως η κούνια.","Πλάτος: η μεγαλύτερη απόσταση από τη θέση ισορροπίας."]],
  ["Περίοδος και συχνότητα",["$T=\\frac{t}{N}$ και $f=\\frac{N}{t}$","$f=\\frac{1}{T}$","Η περίοδος μετριέται σε s, η συχνότητα σε Hz."]],
  ["Εκκρεμές",["Μακρύτερο νήμα σημαίνει μεγαλύτερη περίοδο.","Η μάζα δεν παίζει ρόλο. Στη Σελήνη, με μικρότερη βαρύτητα, το ίδιο εκκρεμές πάει πιο αργά."]],
  ["Ενέργεια",["Στα άκρα είναι όλη δυναμική, στη θέση ισορροπίας η κινητική είναι μέγιστη.","Χωρίς τριβές το άθροισμά τους μένει σταθερό. Με τριβές το πλάτος μικραίνει σιγά σιγά."]]],
 fld:[["Τι μεταφέρει ένα κύμα",["Μεταφέρει ενέργεια, όχι ύλη.","Εγκάρσιο: τα σημεία κινούνται κάθετα στη διάδοση. Διάμηκες: κινούνται στην ίδια διεύθυνση με τη διάδοση."]],
  ["Εξίσωση του κύματος",["$u=\\lambda\\cdot f$","λ είναι το μήκος κύματος σε m, f η συχνότητα σε Hz. Η ταχύτητα εξαρτάται από το υλικό."]],
  ["Ήχος",["Είναι διάμηκες κύμα και χρειάζεται υλικό για να διαδοθεί. Στο κενό δεν ακούγεται τίποτα.","Στον αέρα πάει με περίπου 340 m/s. Ακούμε από 20 Hz έως 20.000 Hz."]],
  ["Πώς ακούγεται",["Μεγάλη συχνότητα: οξύς ήχος. Μικρή συχνότητα: βαρύς.","Μεγάλο πλάτος: δυνατός ήχος. Στην ηχώ ο ήχος κάνει τη διαδρομή δύο φορές."]]],
 lg1:[["Πώς ταξιδεύει το φως",["Σε ευθεία γραμμή, όσο μένει στο ίδιο υλικό.","Στο κενό πάει με περίπου 300.000 km/s. Τίποτα δεν πάει πιο γρήγορα."]],
  ["Σκιά",["Γίνεται όταν ένα αδιαφανές σώμα κόβει το φως.","Όσο πιο κοντά στην πηγή είναι το σώμα, τόσο μεγαλύτερη η σκιά του."]],
  ["Απόσταση και χρόνος",["$s=u\\cdot t$","Το φως του Ήλιου φτάνει στη Γη σε περίπου 8 λεπτά."]]],
 lg2:[["Νόμος της ανάκλασης",["Γωνία πρόσπτωσης = γωνία ανάκλασης.","Οι γωνίες μετριούνται από την κάθετη στον καθρέφτη, όχι από τον καθρέφτη."]],
  ["Δύο είδη ανάκλασης",["Κατοπτρική: σε λεία επιφάνεια, οι ακτίνες φεύγουν παράλληλα.","Διάχυση: σε τραχιά επιφάνεια, οι ακτίνες σκορπίζουν. Γι' αυτό βλέπουμε τα γύρω μας από παντού."]],
  ["Επίπεδος καθρέφτης",["Το είδωλο έχει ίδιο μέγεθος και φαίνεται όσο πίσω από τον καθρέφτη είσαι εσύ μπροστά."]]],
 lg3:[["Τι είναι διάθλαση",["Το φως αλλάζει κατεύθυνση όταν μπαίνει πλάγια σε άλλο υλικό, γιατί αλλάζει η ταχύτητά του."]],
  ["Προς τα πού στρίβει",["Από αέρα σε νερό ή γυαλί: πάει πιο αργά και πλησιάζει την κάθετη.","Από νερό σε αέρα: απομακρύνεται από την κάθετη."]],
  ["Πρίσμα και χρώματα",["Το λευκό φως είναι ανάμειξη χρωμάτων. Το πρίσμα τα χωρίζει, γιατί το καθένα στρίβει διαφορετικά."]],
  ["Χρώμα των σωμάτων",["Ένα σώμα έχει το χρώμα που ανακλά. Το κόκκινο μήλο ανακλά το κόκκινο και απορροφά τα άλλα."]]]};
/* Τυπολόγιο μέσα στα τεστ: ίδια πηγή με τη θεωρία */
try{Object.keys(FORM).forEach(k=>delete FORM[k]);["bol","okk","krou","aer","thm","fld"].forEach(k=>FORM[k]=TH[k]);FORM.lgt=TH.lg1.concat(TH.lg2,TH.lg3)}catch(e){}

/* ---------- κατάσταση ---------- */
const cityS=()=>st.get("city:"+P.code,null)||{},lit=()=>cityS().lit||{};
const starsOf=c=>{const p=prog(),a=p[CH[c].pk],b=CH[c].sub?p[CH[c].lv]:null;return Math.max(a?a.stars||0:0,b?b.stars||0:0)};
const houses=c=>{const l=lit();return[0,1,2].filter(i=>l[c+i]).length};
const gl3=()=>!!(window.RB3&&RB3.ok);
const thDone=c=>!!st.get("th4:"+P.code,{})[c]||starsOf(c)>0;
const chDone=c=>starsOf(c)>=2&&(houses(c)>=2||!gl3());
const wDone=w=>w.ch.every(chDone);
const DEV=()=>!!(window.CITYX&&CITYX.dev);
const teach=id=>!id||!window.CITYX||CITYX.to(id);
const wOpen=i=>teach(W4[i].to)&&(i===0||wDone(W4[i-1]));
const curW=()=>{for(let i=0;i<W4.length;i++)if(!wDone(W4[i]))return i;return -1};
const curC=w=>w.ch.find(c=>!chDone(c));
const step=c=>starsOf(c)>=2?(chDone(c)?"done":"mis"):thDone(c)?"test":"th";
window.w4Planet=id=>{try{if(!P)return false;const x=XP4.find(z=>z.id===id);return x?wDone(W4[x.w]):id==="bh"?W4.every(wDone):false}catch(e){return false}};

/* ---------- εικονίδια ---------- */
const I={
 ok:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 10 18 20 6"/></svg>',
 play:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" fill="#b6ff5a"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>',
 back:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 s1:'<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="#b6ff5a"/><path d="M8 14.500l4 4 8-9" fill="none" stroke="#12331a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 s2:'<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="#2a0b1a"/><path d="M11 8.500v11l9-5.500z" fill="#b6ff5a"/></svg>',
 s3:'<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="none" stroke="#9bc7bf" stroke-width="2"/><rect x="9" y="13" width="10" height="7" rx="2" fill="#9bc7bf"/><path d="M11 13v-2a3 3 0 0 1 6 0v2" fill="none" stroke="#9bc7bf" stroke-width="2"/></svg>',
 s4:'<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="none" stroke="#9bc7bf" stroke-width="2"/></svg>',
 hm:'<path d="M3 11.500 12 4l9 7.500"/><path d="M5.500 10v10h13V10"/>',
 ex:'<circle cx="12" cy="12" r="5.500"/><path d="M6.800 14.200C3.500 16.200 1.700 18 2.300 19c.9 1.500 6.600-.6 12.200-4.200S23.400 7 22.500 5.600c-.6-1-3-.6-6.300.8"/>',
 pr:'<path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3"/><path d="M7.500 15h9"/>',
 pf:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M2.500 12v3M21.500 12v3"/>'};
const css=`span.stars{position:static!important;background:none!important;animation:none!important;opacity:1!important}body.w4b{background:#062b2a}body.w4b #bg{display:none}
.w4{display:flex;flex-direction:column;gap:20px;color:#e2fbf5}
.w4 h1{margin:0;font-size:25px;line-height:1.2;font-weight:800;color:#e2fbf5}.w4 h2{margin:0;font-size:19px;line-height:1.25;font-weight:800}.w4 p{margin:0;font-size:16px;line-height:1.45;color:#b9ddd6}
.w4 button{font-family:inherit;color:inherit;text-align:left;cursor:pointer;border:0}
.w4 button:focus-visible,.gb4:focus-visible{outline:3px solid #fff;outline-offset:3px}
.w4t{display:flex;align-items:center;justify-content:space-between;gap:12px}.w4t h1{min-width:0;overflow-wrap:anywhere}
.w4x{display:flex;align-items:center;gap:6px;flex:none;font-size:16px;font-weight:700;color:#ff8fc4}
.w4go{background:#ff5ca8;color:#2a0b1a;border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:14px}.w4go small{display:block;font-size:15px;font-weight:600;margin-bottom:4px}.w4go h2{font-size:22px;color:#2a0b1a}
.w4 .w4b1{display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;width:100%;border-radius:15px;background:#2a0b1a;color:#fff;font-size:18px;font-weight:800}
.w4l{display:flex;flex-direction:column;gap:10px}.w4h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.w4h span{font-size:14px;color:#9bc7bf;flex:none}
.w4 .w4w{position:relative;display:block;width:100%;height:94px;padding:0;border-radius:18px;overflow:hidden;background:#0e403c}
.w4w img{position:absolute;right:0;top:0;width:52%;height:100%;object-fit:cover}.w4w.on img{filter:brightness(1.3)}
.w4w div{position:absolute;left:0;top:0;width:60%;height:100%;padding-left:16px;background:#0e403c;clip-path:polygon(0 0,100% 0,88% 100%,0 100%);display:flex;flex-direction:column;justify-content:center;gap:3px}
.w4w b{font-size:18px;line-height:1.2;font-weight:800;padding-right:22px}.w4w span{font-size:14px;line-height:1.3;color:#b9ddd6;padding-right:24px}.w4w i{font-style:normal;display:flex;align-items:center;gap:5px;font-size:14px;line-height:1.3;font-weight:700;color:#b6ff5a;padding-right:26px}
.w4w.cur{box-shadow:0 0 0 3px #b6ff5a}.w4w.dk,.w4w.dk div{background:#0a3532}.w4w.dk img{filter:grayscale(.8) brightness(.45)}.w4w.dk b{color:#c3e2dc}.w4w.dk span,.w4w.dk i{color:#9bc7bf}.w4w.dk i{font-weight:600}
.w4im{position:relative;margin:-18px -18px 0;aspect-ratio:16/9;max-height:300px;overflow:hidden}.w4im img{display:block;width:100%;height:100%;object-fit:cover}
.w4 .w4bk{position:absolute;left:14px;top:14px;width:46px;height:46px;border-radius:50%;background:#041f1e;display:grid;place-items:center;padding:0}
.w4 .w4bk.in{position:static;flex:none}
.w4 .w4c{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:66px;border-radius:18px;background:#0e403c;padding:10px 16px;font-size:17px;font-weight:700}.w4c span{display:flex;align-items:center;gap:6px;flex:none;font-size:14px;color:#b6ff5a}
.w4c.dk{background:#0a3532!important;color:#c3e2dc}.w4c.dk span{color:#9bc7bf;font-weight:600}
.w4k{border-radius:22px;background:#0e403c;box-shadow:0 0 0 3px #b6ff5a;padding:18px 16px 16px;display:flex;flex-direction:column;gap:14px}.w4k h2{font-size:20px}
.w4s{display:flex;flex-direction:column;gap:8px}.w4 .w4s button{display:flex;align-items:center;gap:12px;min-height:58px;width:100%;border-radius:14px;padding:8px 14px;background:#0a3532;color:#c3e2dc;font-size:16px;font-weight:700}
.w4s svg{flex:none}.w4s em{font-style:normal;margin-left:auto;font-size:14px;font-weight:400;color:#9bc7bf;flex:none}.w4s small{display:block;font-size:14px;font-weight:600}
.w4 .w4s .ok{background:#155750;color:#e2fbf5}.w4s .ok em{color:#b9ddd6}.w4 .w4s .nx{background:#ff5ca8;color:#2a0b1a;min-height:70px;font-size:18px;font-weight:800}.w4s .nx em{color:#2a0b1a;font-weight:600}
.w4 .w4a{background:none;color:#b9ddd6;font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:4px;padding:12px 4px;min-height:44px;align-self:flex-start}
.w4g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.w4 .w4p{border-radius:18px;overflow:hidden;background:#0a3532;padding:0;display:flex;flex-direction:column}.w4p img{display:block;width:100%;height:118px;object-fit:cover;filter:brightness(.5)}.w4p div{padding:12px 14px 14px}.w4p b{display:block;font-size:18px;color:#c3e2dc}.w4p span{font-size:14px;line-height:1.35;color:#9bc7bf}
.w4p.on{background:#0e403c!important;box-shadow:0 0 0 3px #b6ff5a}.w4p.on img{filter:none}.w4p.on b{color:#e2fbf5}.w4p.on span{color:#b6ff5a;font-weight:700}.w4p.bh{grid-column:1/-1}.w4p.bh img{height:150px;object-position:50% 12%;filter:none}
.w4 .w4r{display:flex;align-items:center;gap:14px;width:100%;min-height:72px;border-radius:18px;background:#0e403c;padding:12px 16px}.w4r svg{flex:none;color:#b6ff5a}.w4r b{display:block;font-size:17px}.w4r small{display:block;font-size:14px;line-height:1.35;color:#b9ddd6}
.w4q{border-radius:18px;background:#0e403c;padding:16px}.w4q h2{font-size:18px;color:#b6ff5a;margin-bottom:8px}.w4q p{color:#e2fbf5;margin:0 0 8px;font-size:17px;line-height:1.5}.w4q p:last-child{margin:0}.w4q .f{font-size:22px;padding:4px 0}
.gb4{all:unset;box-sizing:border-box;cursor:pointer;position:relative;flex:1;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:600;color:#b9ddd6;-webkit-tap-highlight-color:transparent}
.gb4.on{color:#b6ff5a;font-weight:700}.gb4 .frb{position:absolute;top:0;right:22%}
#gbar.b4{left:0;right:0;width:100%;max-width:none;transform:none;bottom:0;margin:0;border:0;border-radius:0;box-shadow:none;background:#041f1e;padding:8px max(12px,calc(50% - 280px)) calc(10px + env(safe-area-inset-bottom,0px));gap:4px}#gbar.b4:before,#gbar.b4:after{display:none}
body:has(#tour) #gbar.b4{opacity:1;visibility:visible}
@media(max-width:359px){.gb4{font-size:12px}.tro .btn{padding:10px 12px!important;white-space:nowrap}.tro .ex{white-space:nowrap}}
@media(min-width:700px){.w4g{grid-template-columns:repeat(4,minmax(0,1fr))}.w4im{margin:0;border-radius:22px;aspect-ratio:auto;height:240px}}
@media(prefers-reduced-motion:no-preference){.w4 button{transition:transform .12s}.w4 button:active{transform:scale(.98)}}`;
const se=document.createElement("style");se.textContent=css;document.head.appendChild(se);
const page=(bar,html)=>{setBg("bol");document.body.classList.add("w4b");$.innerHTML=(bar?`<i data-bar="${bar}" style="display:none"></i>`:"")+`<div class="w4">${html}</div>`;window.scrollTo(0,0)};
const on=(s,f)=>$.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
const svg=k=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k}</svg>`;

/* ---------- αρχική ---------- */
window.W4RET=null;
window.home4=function(){
 if(window.W4RET){const w=window.W4RET;window.W4RET=null;return worldPage(w)}
 const ci=curW(),pr=prog(),nb=totXP()===0&&!dget().last&&!Object.keys(pr).length,w=ci>=0?W4[ci]:null,c=w?curC(w):null,sp=c?step(c):"",sk=dailyAlive(dget());
 const T=nb?["Πρώτη φορά εδώ;","Κάνε το πρώτο σου τεστ σε 1 λεπτό","Ξεκίνα"]:
  w?[`${w.n}, κεφάλαιο ${w.ch.indexOf(c)+1} από ${w.ch.length}`,CH[c].n+({th:": διάβασε πρώτα τη θεωρία",test:starsOf(c)?": πάρε 2 αστέρια στο τεστ":": το τεστ σε περιμένει",mis:": ώρα για την αποστολή"})[sp],"Συνέχισε"]:["Άναψες και τους 4 κόσμους","Πάμε για την τελική δοκιμασία","Συνέχισε"];
 const locked=w&&!teach(w.to);
 page("hm",`<div class="w4t"><h1>Γεια, ${esc(voc(P.name))}!</h1><div class="w4x">${I.bolt}<span>${totXP()} XP</span></div></div>
 <div id="hero" hidden></div>${instCard()}<button class="w4r" id="rj" style="display:none">${svg(I.ex)}<div><b>Άνοιξε αγώνας στην τάξη</b><small>Μπες με τον κωδικό του καθηγητή</small></div></button>
 <div class="w4go"><div><small>${T[0]}</small><h2>${locked?esc(w.n)+": θα ανοίξει από τον καθηγητή σου":esc(T[1])}</h2></div><button class="w4b1" id="w4go">${I.play}<span>${locked?"Κάνε εξάσκηση":T[2]}</span></button></div>
 <div><div class="w4h"><h2>Άναψε και τους 4 κόσμους</h2><span>${W4.filter(wDone).length} από 4</span></div><div class="w4l">${W4.map((z,i)=>{const d=wDone(z),cur=i===ci,op=wOpen(i),n=z.ch.filter(chDone).length;
  return `<button class="w4w ${d?"on":cur?"cur":op?"":"dk"}" data-w="${z.id}"><img src="w4/${z.id}.webp" alt=""><div><b>${z.n}</b><span>${z.d}</span><i>${d?I.ok+"Φωτισμένο":cur&&teach(z.to)?`Είσαι εδώ: ${n} από ${z.ch.length}`:!teach(z.to)?"Θα ανοίξει σύντομα":"Μετά "+W4[i-1].ac}</i></div></button>`}).join("")}</div></div>`);
 $$("w4go").onclick=()=>nb?firstTest():locked?practice4():w?go(w,c,sp):explore();
 on("[data-w]",b=>{const i=W4.findIndex(z=>z.id===b.dataset.w);if(!wOpen(i)&&!DEV())return cityToast2(teach(W4[i].to)?`Τελείωσε πρώτα ${W4[i-1].ac}`:"Θα το ανοίξει ο καθηγητής σου");worldPage(W4[i].id)});
 pushTouch();instBind();setTimeout(()=>{rjCheck();const r=$$("rj");if(r)r.onclick=()=>raceJoinScreen()},60);
 try{frLoad();frBadge();setTimeout(()=>{if(P)frSync().then(frBadge)},800);frPend()}catch(e){}
 const wl=()=>{if(P&&!st.get("tour:"+P.code,0)&&!st.get("ob2:"+P.code,0)&&(!nb||st.get("ftd:"+P.code,0)))obStart()};
 if((isIos()&&!isStd()&&!st.get("ios:seen",0))||location.hash==="#ios")showIosHint(0,wl);else wl();
};
const cityToast2=t=>{const o=$$("w4ts");if(o)o.remove();const d=document.createElement("div");d.id="w4ts";d.setAttribute("role","status");d.textContent=t;d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:60;background:#e2fbf5;color:#062b2a;font-weight:700;font-size:16px;padding:12px 18px;border-radius:14px;max-width:88vw;text-align:center";document.body.appendChild(d);setTimeout(()=>d.remove(),2400)};
/* ---------- κόσμος ---------- */
function go(w,c,sp){if(sp==="th")return theory(w,c);if(sp==="mis"||sp==="done")return mission4(w,c);test(w,c)}
function test(w,c){const h=CH[c],L=LEVELS.find(l=>l.id===h.lv);window.W4RET=w.id;if(!h.sub)return start({...L,ch:L.id},null);start({...L,title:"Φως · "+h.n,qs:L.qs.filter(q=>q.sub===h.sub),pk:h.pk,sub:h.sub,numId:h.pk.replace(":","_"),ch:L.id},null)}
let CITYW=null,CITYC=null;
function mission4(w,c){if(!gl3()){cityToast2("Η συσκευή σου δεν υποστηρίζει 3D");return}CITYW=w.id;CITYC=c;window.__spawnW=c;w.open()}
window.onCityClose=()=>{window.__spawnW=null;const w=CITYW;CITYW=null;if(!w)return;setTimeout(()=>{if(!document.getElementById("cityv")){if(w==="ex")explore();else worldPage(w,CITYC&&!chDone(CITYC)?CITYC:null)}else CITYW=w},0)};
function worldPage(id,openC){const wi=W4.findIndex(z=>z.id===id),w=W4[wi],cur=openC||curC(w);
 page("hm",`<div class="w4im"><img src="w4/${w.id}.webp" alt=""${wDone(w)?' style="filter:brightness(1.3)"':""}><button class="w4bk" id="w4bk" aria-label="Πίσω στην αρχική">${I.back}</button></div>
 <div class="w4l" style="gap:6px"><h1 style="font-size:28px">${w.n}</h1><p>${wDone(w)?"Τα κατάφερες, όλα έχουν φως! Μπορείς να ξαναπαίξεις ό,τι θέλεις.":w.s}</p></div>
 <div class="w4l" style="gap:12px">${w.ch.map((c,i)=>{const d=chDone(c),nm=(w.ch.length>1?i+1+". ":"")+CH[c].n;
  if(c!==cur){const op=i===0||chDone(w.ch[i-1])||d;return `<button class="w4c ${op?"":"dk"}" data-c="${c}" data-op="${op?1:0}">${nm}<span>${d?I.ok+"Άναψε":op?"Άνοιξε":"Μετά το "+i}</span></button>`}
  const s=step(c),sr=starsOf(c),h=houses(c),b=(k,ic,cl,t,sub,em)=>`<button data-s="${k}" class="${cl}">${ic}<div>${t}${sub?`<small>${sub}</small>`:""}</div>${em?`<em>${em}</em>`:""}</button>`;
  return `<div class="w4k"><h2>${nm}</h2><div class="w4s">${b("th",s==="th"?I.s2:I.s1,s==="th"?"nx":"ok","Θεωρία",s==="th"?"Τα βασικά, με λίγα λόγια":"","2 λεπτά")}
   ${b("test",sr>=2?I.s1:s==="test"?I.s2:I.s4,sr>=2?"ok":s==="test"?"nx":"","Τεστ",s==="test"?(sr?"Θέλεις 2 αστέρια για να προχωρήσεις":"Ξεκινά εύκολα, μετά ζορίζει"):"",sr?"★".repeat(sr)+"☆".repeat(3-sr):"")}
   ${b("mis",d?I.s1:s==="mis"?I.s2:I.s3,d?"ok":s==="mis"?"nx":"","Αποστολή με τον Βολτ",s==="mis"?"Άναψε τουλάχιστον 2 σπίτια":"",h+"/3 σπίτια")}</div>
   ${typeof SUBS!=="undefined"&&SUBS[CH[c].lv]?`<button class="w4a" data-k="${c}">Εξάσκηση ανά θέμα</button>`:""}</div>`}).join("")}</div>`);
 $$("w4bk").onclick=()=>{window.W4RET=null;home()};
 on("[data-c]",b=>{if(b.dataset.op==="0"&&!DEV())return cityToast2("Τελείωσε πρώτα το προηγούμενο κεφάλαιο");worldPage(id,b.dataset.c)});
 on("[data-k]",b=>{window.W4RET=id;kinMenu(CH[b.dataset.k].lv)});
 on("[data-s]",b=>{const k=b.dataset.s;if(k==="mis"&&starsOf(cur)<2&&!DEV())return cityToast2("Πάρε πρώτα 2 αστέρια στο τεστ");go(w,cur,k)});
}
window.w4World=worldPage;
function theory(w,c){page("",`<div class="w4t" style="justify-content:flex-start"><button class="w4bk in" id="w4bk" aria-label="Πίσω">${I.back}</button><h1>${CH[c].n}</h1></div>
 <div class="w4l" style="gap:12px">${TH[c].map(g=>`<div class="w4q"><h2>${g[0]}</h2>${g[1].map(x=>`<p${/^\$[^$]*\$$/.test(x)?' class="f"':""}>${fm(x)}</p>`).join("")}</div>`).join("")}</div>
 <button class="w4b1" id="w4tt" style="background:#ff5ca8;color:#2a0b1a">Το κατάλαβα, πάμε στο τεστ</button>`);
 $$("w4bk").onclick=()=>worldPage(w.id,c);$$("w4tt").onclick=()=>{const t=st.get("th4:"+P.code,{});t[c]=1;st.set("th4:"+P.code,t);test(w,c)}}
/* ---------- εξερεύνηση ---------- */
function explore(){window.W4RET=null;const all=W4.every(wDone);
 page("ex",`<div class="w4l" style="gap:6px"><h1 style="font-size:28px">Εξερεύνηση</h1><p>Εδώ δεν υπάρχει μάθημα. Κάθε κόσμος που φωτίζεις σου ανοίγει έναν προορισμό.</p></div>
 <div class="w4g">${XP4.map(x=>{const o=wDone(W4[x.w])&&teach(x.id);return `<button class="w4p${o?" on":""}" data-x="${x.id}"><img src="w4/${x.id}.webp" alt=""><div><b>${x.n}</b><span>${o?"Πάμε βόλτα":"Φώτισε "+W4[x.w].ac}</span></div></button>`}).join("")}
 <button class="w4p bh${all?" on":""}" data-x="bh"><img src="w4/bh.webp" alt=""><div><b>Μαύρη τρύπα: η τελική δοκιμασία</b><span>${all?"Είσαι έτοιμος. Πάμε!":"Επανάληψη σε όλη την ύλη, στο τέλος"}</span></div></button></div>`);
 on("[data-x]",b=>{const id=b.dataset.x,x=XP4.find(z=>z.id===id);if(!(w4Planet(id)&&teach(id))&&!DEV())return cityToast2(x?"Φώτισε πρώτα "+W4[x.w].ac:"Φώτισε πρώτα και τους 4 κόσμους");if(!gl3())return cityToast2("Η συσκευή σου δεν υποστηρίζει 3D");CITYW="ex";cityOpen(id)})}
/* ---------- εξάσκηση ---------- */
function practice4(){window.W4RET=null;const x=dget(),mc=mlist().length,sk=dailyAlive(x),nq=nqFind();
 const R=(id,ic,t,s)=>`<button class="w4r" id="${id}">${svg(ic)}<div><b>${t}</b><small>${s}</small></div></button>`;
 page("pr",`<h1 style="font-size:28px">Εξάσκηση</h1><div class="w4l">
 ${nq?R("x0",'<path d="M12 5v14M5 12h14"/>',nq.k===1?"1 νέα ερώτηση":nq.k+" νέες ερωτήσεις",esc(nq.l.title)):""}
 ${R("x1",'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 2-10z"/>',"Γύρος της ημέρας",(x.last===ymd()?"Τον έκανες σήμερα. ":"")+(sk?`Σερί: ${sk} ${sk===1?"μέρα":"μέρες"}`:"10 ερωτήσεις για να ξεκινήσεις σερί"))}
 ${R("x2",'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',"Λάθη μου",mc?mc+(mc===1?" ερώτηση για επανάληψη":" ερωτήσεις για επανάληψη"):"Κανένα λάθος στη λίστα")}
 ${R("x3",'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 1 5 4 5M16 6h4c0 3-1 5-4 5M12 13v4M8 20h8"/>',"Challenge του μήνα","10 ερωτήσεις με χρόνο, κατάταξη με ψευδώνυμο")}
 ${R("x4",I.pr,"Εργαστήριο του Βολτ","Χτίσε κυκλώματα και κάνε πειράματα")}
 ${R("x5",'<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',"Αρχηγοί και κάρτες","Νίκησε τους αρχηγούς και κέρδισε βοηθούς")}
 ${R("x6",'<path d="M5 4h11l3 3v13H5zM8 10h8M8 14h8"/>',"Τυπολόγιο","Οι τύποι και τα βασικά από όλα τα κεφάλαια")}</div>
 <div><div class="w4h"><h2>Διάλεξε θέμα</h2></div><div class="w4l">${LEVELS.map(l=>`<button class="w4c" data-l="${l.id}">${esc(SUBT[l.id]||l.title)}<span>${l.qs.length} ερωτήσεις</span></button>`).join("")}</div></div>`);
 if($$("x0"))$$("x0").onclick=()=>{const p=nq.l.qs.slice(nq.seen).filter(q=>!q.num);nqMark(nq.l.id,nq.l.qs.length);if(!p.length)return practice4();start(nq.l,p);S.retry=false};
 $$("x1").onclick=()=>dailyRound();$$("x2").onclick=()=>mc?practice():cityToast2("Δεν έχεις λάθη στη λίστα. Μπράβο!");$$("x3").onclick=()=>chOpen()?chalScreen():chalSoon();$$("x4").onclick=()=>labOpen();$$("x5").onclick=()=>quest();$$("x6").onclick=()=>formulaSheet("all");
 on("[data-l]",b=>kinMenu(b.dataset.l))}
/* ---------- κάτω μπάρα ---------- */
const MAP={hm:"hm",ex:"ex",pr:"pr",pf:"pf",qm:"pr",lg:"pf",fr:"pf"},FN={hm:()=>{window.W4RET=null;home()},ex:explore,pr:practice4,pf:()=>{window.W4RET=null;profile()}},OR=["hm","ex","pr","pf"];
gbarSync=function(){const bar=$$("gbar");if(!bar)return;const m=P&&$.querySelector("[data-bar]"),r=m?m.getAttribute("data-bar"):null,k=r?MAP[r]||"hm":null;GBAR.k=k;
 bar.style.display=k?"flex":"none";document.body.classList.toggle("hb",!!k);
 if(k)$.querySelectorAll(".top .ex").forEach(b=>{if(/Αρχική/.test(b.textContent)){b.style.display="";b.textContent=k==="pr"?"‹ Εξάσκηση":k==="pf"?"‹ Εγώ":"‹ Αρχική";if(r==="pf"&&/^Το προφίλ/.test(($.querySelector("h1")||{}).textContent||""))b.style.display="none";b.onclick=()=>FN[k]()}});
 bar.querySelectorAll(".gb4").forEach(b=>{const o=b.dataset.k===k;b.classList.toggle("on",o);if(o)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})};
function bar4(){const n=$$("gbar");if(!n)return;n.classList.add("b4");n.classList.remove("hint");GBAR.t=1;
 n.innerHTML=[["hm","Αρχική"],["ex","Εξερεύνηση"],["pr","Εξάσκηση"],["pf","Εγώ"]].map(([k,t])=>`<button class="gb4" data-k="${k}" id="${k==="pf"?"pf":"b4"+k}">${svg(I[k])}<span>${t}</span>${k==="pf"?'<b id="frb" class="frb"></b>':""}</button>`).join("");
 n.querySelectorAll(".gb4").forEach(b=>b.onclick=()=>{const c=GBAR.k,k=b.dataset.k,d=OR.indexOf(k)>=OR.indexOf(c)?1:-1;buzz(8);FN[k]();if(k!==c)gbarSlide(d)});
 try{new MutationObserver(gbarSync).observe($,{childList:true})}catch(e){}gbarSync()}
bar4();
/* ---------- Εγώ: λίγκα, φίλοι, ρυθμίσεις εφαρμογής ---------- */
const _pf=profile;
profile=function(){_pf.apply(this,arguments);const h=[...$.querySelectorAll(".pgh")][1];if(!h)return;const n=typeof FR!=="undefined"&&FR.d?FR.d.incoming.length:0;
 h.insertAdjacentHTML("beforebegin",`<button class="chb" id="e1" style="background:#0e403c;box-shadow:none"><span>🏆</span><div><b>Λίγκα και μετάλλια</b><small>Η θέση σου αυτή την εβδομάδα</small></div></button><button class="chb" id="e2" style="background:#0e403c;box-shadow:none"><span>🤝</span><div><b>Φίλοι${n?" ("+n+")":""}</b><small>Κοινό σερί με τους φίλους σου</small></div></button>`);
 $.insertAdjacentHTML("beforeend",`<button class="prow" id="e3"><span>💬</span><div><b>Ήχοι, μοίρασμα, πρόταση ή πρόβλημα</b><small>Και αξιολόγηση της εφαρμογής</small></div></button>`);
 $$("e1").onclick=()=>leagueScreen();$$("e2").onclick=()=>friendsScreen();$$("e3").onclick=moreSheet};
if(P&&$.querySelector("[data-bar],.tgrid")&&$.querySelector("#hero"))home();
})();
