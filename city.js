/* Ηλεκτρούπολη: σκοτεινή πόλη που φωτίζεται. Ο Βολτ περπατά (joystick), ανοίγει τον γενικό κάθε σπιτιού και λύνει το κύκλωμα με τα εξαρτήματα του κιτ. */
(function(){
const fx=v=>String(+(+v).toFixed(2)).replace(".",",");
const DIST=[["bol","Κεφ.1 Φορτίο & Coulomb","#ff5ca8",-62,-40],["okk","Κεφ.2 Ρεύμα & τάση","#b6ff5a",0,-40],["krou","Κεφ.2 Ωμ & κυκλώματα","#1fbfa8",62,-40],["aer","Κεφ.3 Ισχύς & ενέργεια","#ff8fc4",-62,40],["thm","Κεφ.4 Ταλαντώσεις","#8be3d4",0,40],["fld","Κεφ.5 Κύματα & ήχος","#e0407f",62,40]];
/* ---------- αποστολές (3 σπίτια ανά κεφάλαιο με κυκλώματα) ---------- */
const BAT=[1.5,3,4.5,6,9,12],RES=[5,6,10,12,15,20,24,30,50,100],FUS=[6,10,16,20,25];
const PZ={
okk:[
 {k:"batt",t:"Σπίτι της Ελένης",story:"Η λάμπα του σαλονιού γράφει 3 V και δεν έχει μπαταρία. Ποια μπαταρία να βάλεις;",lamp:{V:3,I:.3},opts:[1.5,3,6,9],ans:3,why:"Η λάμπα θέλει ακριβώς 3 V. Με 1,5 V θα φέγγει αχνά και με πάνω από 3 V θα καεί."},
 {k:"batt",t:"Σπίτι του Νίκου",story:"Στο υπνοδωμάτιο υπάρχει λάμπα 4,5 V. Διάλεξε μπαταρία.",lamp:{V:4.5,I:.3},opts:[3,4.5,6,12],ans:4.5,why:"Η τάση της πηγής πρέπει να ταιριάζει με την τάση λειτουργίας της λάμπας: 4,5 V."},
 {k:"batt2",t:"Σπίτι της Μαρίας",story:"Δύο ίδιες λάμπες των 3 V είναι συνδεδεμένες σε σειρά. Ποια μπαταρία τις ανάβει και τις δύο κανονικά;",lamp:{V:3,I:.3},opts:[3,6,9,12],ans:6,why:"Στη σύνδεση σε σειρά οι τάσεις προστίθενται: 3 V + 3 V = 6 V."}],
krou:[
 {k:"res",t:"Σπίτι του Γιώργου",story:"Η μπαταρία είναι 9 V και η λάμπα 6 V / 0,3 A. Βάλε σε σειρά την κατάλληλη αντίσταση.",V:9,lamp:{V:6,I:.3},opts:[5,10,20,50],ans:10,why:"Η αντίσταση πρέπει να «πάρει» τα υπόλοιπα 3 V με ρεύμα 0,3 A, δηλαδή R = V/I = 3/0,3 = 10 Ω."},
 {k:"res",t:"Σπίτι της Άννας",story:"Η μπαταρία είναι 12 V και η λάμπα 6 V / 0,5 A. Ποια αντίσταση σε σειρά τη σώζει;",V:12,lamp:{V:6,I:.5},opts:[6,12,24,50],ans:12,why:"Η αντίσταση παίρνει 12 − 6 = 6 V με ρεύμα 0,5 A. R = 6/0,5 = 12 Ω."},
 {k:"conn",t:"Σπίτι του Δημήτρη",story:"Έχεις μια μπαταρία 6 V και δύο ίδιες λάμπες των 6 V. Πώς θα τις συνδέσεις για να φέγγουν και οι δύο κανονικά;",lamp:{V:6,I:.5},ans:"par",why:"Στη σύνδεση παράλληλα κάθε λάμπα παίρνει την πλήρη τάση της πηγής (6 V). Σε σειρά θα έπαιρνε από 3 V."}],
aer:[
 {k:"fuse",t:"Σπίτι της Κατερίνας",story:"Βραστήρας 2000 W σε δίκτυο 230 V. Ποια ασφάλεια προστατεύει σωστά τη γραμμή;",P:2000,devs:["Βραστήρας 2000 W"],opts:[6,10,16,25],ans:10,why:"I = P/V = 2000/230 ≈ 8,7 A. Η μικρότερη ασφάλεια που αντέχει είναι 10 A."},
 {k:"fuse",t:"Σπίτι του Θοδωρή",story:"Λειτουργούν μαζί φούρνος 3000 W και λάμπες 200 W στα 230 V. Διάλεξε ασφάλεια.",P:3200,devs:["Φούρνος 3000 W","Λάμπες 200 W"],opts:[10,16,20,25],ans:16,why:"Ισχύς 3200 W: I = 3200/230 ≈ 13,9 A. Η μικρότερη ασφάλεια που αντέχει είναι 16 A."},
 {k:"fuse",t:"Σπίτι της Σοφίας",story:"Στην κουζίνα δουλεύουν σίδερο 2000 W, φούρνος μικροκυμάτων 1000 W και πλυντήριο 1000 W στα 230 V.",P:4000,devs:["Σίδερο 2000 W","Φούρνος μικροκυμάτων 1000 W","Πλυντήριο 1000 W"],opts:[10,16,20,25],ans:20,why:"Συνολικά 4000 W: I = 4000/230 ≈ 17,4 A. Αντέχει μόνο η ασφάλεια των 20 A (η 25 A θα άφηνε το καλώδιο να υπερθερμανθεί)."}]};
PZ.bol=[
 {k:"mc",sc:"ch",q1:"+",t:"Σπίτι της Ιουλίας",story:"Στο κουδούνι του σπιτιού δύο φορτισμένες σφαίρες πρέπει να έλκονται. Η αριστερή έχει θετικό φορτίο. Τι φορτίο βάζεις στη δεξιά;",opts:[["Θετικό (+)",0],["Αρνητικό (−)",1],["Ουδέτερο",0],["Δεν έχει σημασία",0]],why:"Τα ετερώνυμα φορτία έλκονται, τα ομώνυμα απωθούνται. Για έλξη χρειάζεται αρνητικό φορτίο."},
 {k:"mc",sc:"dist",t:"Σπίτι του Αλέξη",story:"Δύο φορτισμένες σφαίρες ασκούν η μία στην άλλη δύναμη F. Μεγαλώνεις την απόσταση τους στο διπλάσιο. Πόση γίνεται η δύναμη;",opts:[["F/2",0],["F/4",1],["2F",0],["4F",0]],why:"Ο νόμος του Coulomb έχει την απόσταση στο τετράγωνο: F = k·q₁·q₂/r². Με διπλάσιο r η δύναμη γίνεται 1/4."},
 {k:"mc",sc:"coul",t:"Σπίτι της Δάφνης",story:"Δύο σημειακά φορτία των 2 μC απέχουν 0,3 m στον αέρα (k = 9·10⁹ N·m²/C²). Πόση δύναμη ασκεί το ένα στο άλλο;",opts:[["0,04 N",0],["0,4 N",1],["4 N",0],["40 N",0]],why:"F = k·q₁·q₂/r² = 9·10⁹ · (2·10⁻⁶)² / 0,3² = 0,4 N."}];
PZ.thm=[
 {k:"mc",sc:"pend",T:2,t:"Σπίτι του Πέτρου",story:"Το εκκρεμές του ρολογιού κάνει 30 πλήρεις ταλαντώσεις σε 60 s. Ποια είναι η περίοδός του;",opts:[["0,5 s",0],["2 s",1],["30 s",0],["60 s",0]],why:"Η περίοδος είναι ο χρόνος μιας ταλάντωσης: T = t/N = 60/30 = 2 s."},
 {k:"mc",sc:"pend",T:.5,t:"Σπίτι της Ρένας",story:"Ένα εκκρεμές έχει περίοδο 0,5 s. Ποια είναι η συχνότητά του;",opts:[["0,5 Hz",0],["2 Hz",1],["5 Hz",0],["0,2 Hz",0]],why:"Η συχνότητα είναι οι ταλαντώσεις ανά δευτερόλεπτο: f = 1/T = 1/0,5 = 2 Hz."},
 {k:"mc",sc:"pend",T:3,t:"Σπίτι του Μάνου",story:"Το ρολόι πηγαίνει αργά, γιατί η περίοδος του εκκρεμούς είναι πολύ μεγάλη. Τι κάνεις στο εκκρεμές;",opts:[["Κονταίνω το νήμα",1],["Μακραίνω το νήμα",0],["Βάζω βαρύτερη μάζα",0],["Το βάφω αλλιώς",0]],why:"Η περίοδος του εκκρεμούς μεγαλώνει με το μήκος του νήματος και δεν εξαρτάται από τη μάζα. Άρα κονταίνεις το νήμα."}];
PZ.fld=[
 {k:"mc",sc:"thunder",t:"Σπίτι της Βάσως",story:"Η βροντή ακούστηκε 3 s μετά την αστραπή. Πόσο μακριά έπεσε ο κεραυνός; (ταχύτητα ήχου 340 m/s)",opts:[["113 m",0],["340 m",0],["1020 m",1],["3400 m",0]],why:"Το φως φτάνει σχεδόν αμέσως. Ο ήχος κάνει 3 s: s = υ·t = 340·3 = 1020 m."},
 {k:"mc",sc:"wave",t:"Σπίτι του Κώστα",story:"Ένα κύμα έχει συχνότητα 50 Hz και μήκος κύματος 2 m. Ποια είναι η ταχύτητά του;",opts:[["25 m/s",0],["52 m/s",0],["100 m/s",1],["200 m/s",0]],why:"Η θεμελιώδης εξίσωση της κυματικής: υ = λ·f = 2·50 = 100 m/s."},
 {k:"mc",sc:"echo",t:"Σπίτι της Λήδας",story:"Φωνάζεις μπροστά σε έναν τοίχο και ακούς την ηχώ μετά από 0,5 s. Πόσο απέχει ο τοίχος; (υ = 340 m/s)",opts:[["42,5 m",0],["85 m",1],["170 m",0],["340 m",0]],why:"Ο ήχος πηγαίνει και γυρίζει: 2s = υ·t = 340·0,5 = 170 m, άρα s = 85 m."}];
/* Κεφ.4-5 ανήκουν στον επόμενο κόσμο (διαστημικός σταθμός): οι αποστολές μένουν για εκεί */
PZ.lg1=[
 {k:"mc",sc:"shadow",t:"Σπίτι της Ίριδας",story:"Ο Βολτ στέκεται μπροστά από ένα φανάρι και βλέπει τη σκιά του στον τοίχο. Αν πλησιάσει το φανάρι, η σκιά του:",opts:[["Μεγαλώνει",1],["Μικραίνει",0],["Μένει ίδια",0],["Εξαφανίζεται",0]],why:"Όσο πιο κοντά στην πηγή, τόσο περισσότερο φως εμποδίζεται και η σκιά μεγαλώνει."},
 {k:"mc",sc:"ray",t:"Σπίτι του Φάνη",story:"Το φως ταξιδεύει στο κενό με περίπου 300.000 km/s. Πόσα km διανύει σε 2 s;",opts:[["150.000 km",0],["300.000 km",0],["600.000 km",1],["900.000 km",0]],why:"s = υ·t = 300.000 · 2 = 600.000 km."},
 {k:"mc",sc:"ray",t:"Σπίτι της Αύρας",story:"Ο Ήλιος απέχει 150.000.000 km από τη Γη. Σε πόσο χρόνο φτάνει το φως του σε εμάς;",opts:[["5 s",0],["50 s",0],["500 s",1],["5000 s",0]],why:"t = s/υ = 150.000.000 / 300.000 = 500 s, δηλαδή περίπου 8 λεπτά."}];
PZ.lg2=[
 {k:"mc",sc:"refl",A:30,t:"Σπίτι της Δήμητρας",story:"Μια ακτίνα πέφτει σε επίπεδο καθρέφτη με γωνία πρόσπτωσης 30°. Ποια είναι η γωνία ανάκλασης;",opts:[["15°",0],["30°",1],["60°",0],["90°",0]],why:"Νόμος ανάκλασης: η γωνία ανάκλασης είναι ίση με τη γωνία πρόσπτωσης, δηλαδή 30°."},
 {k:"mc",sc:"refl",A:45,t:"Σπίτι του Ορφέα",story:"Η γωνία πρόσπτωσης είναι 45°. Ποια γωνία σχηματίζουν μεταξύ τους η προσπίπτουσα και η ανακλώμενη ακτίνα;",opts:[["45°",0],["90°",1],["0°",0],["135°",0]],why:"Η γωνία ανάκλασης είναι επίσης 45°, άρα οι δύο ακτίνες σχηματίζουν 45° + 45° = 90°."},
 {k:"mc",sc:"mir",t:"Σπίτι της Ζωής",story:"Στέκεσαι 3 m μπροστά από έναν επίπεδο καθρέφτη. Πόσο μακριά από σένα φαίνεται το είδωλό σου;",opts:[["3 m",0],["6 m",1],["1,5 m",0],["9 m",0]],why:"Το είδωλο φαίνεται 3 m πίσω από τον καθρέφτη, άρα απέχει 3 + 3 = 6 m από σένα."}];
PZ.lg3=[
 {k:"mc",sc:"refr",t:"Σπίτι του Νέστορα",story:"Το φως περνά από τον αέρα στο νερό με πλάγια πρόσπτωση. Μέσα στο νερό η ακτίνα:",opts:[["Πλησιάζει την κάθετη",1],["Απομακρύνεται από την κάθετη",0],["Δεν αλλάζει κατεύθυνση",0],["Γυρίζει πίσω",0]],why:"Στο νερό το φως κινείται πιο αργά και η ακτίνα πλησιάζει την κάθετη."},
 {k:"mc",sc:"prism",t:"Σπίτι της Κλειώς",story:"Λευκό φως περνά από ένα πρίσμα και βγαίνει με πολλά χρώματα. Τι έγινε;",opts:[["Ανάλυση του φωτός",1],["Ανάκλαση του φωτός",0],["Σκιά",0],["Το φως σταμάτησε",0]],why:"Το λευκό φως είναι σύνθεση χρωμάτων. Το πρίσμα τα χωρίζει, γιατί διαθλώνται διαφορετικά."},
 {k:"mc",sc:"color",t:"Σπίτι του Αλκή",story:"Ένα κόκκινο μήλο φωτίζεται μόνο με μπλε φως. Τι χρώμα φαίνεται;",opts:[["Κόκκινο",0],["Μπλε",0],["Σχεδόν μαύρο",1],["Πράσινο",0]],why:"Το κόκκινο μήλο ανακλά μόνο κόκκινο. Με μπλε φως δεν έχει τι να ανακλάσει και φαίνεται σκούρο."}];
const LD=[["lg1","Κεφ.6 Διάδοση του φωτός","#ffd54a",-62,-40],["lg2","Κεφ.7 Ανάκλαση","#7fd4ff",0,-40],["lg3","Κεφ.8 Διάθλαση και χρώμα","#ff9ad5",62,-40]];
const LATER={thm:1,fld:1},PZ_LATER={thm:PZ.thm,fld:PZ.fld};delete PZ.thm;delete PZ.fld;
/* ---------- αποθήκευση ---------- */
const key=()=>"city:"+P.code;
const get=()=>{const c=st.get(key(),null)||{};c.lit=c.lit||{};c.inv=c.inv||{};c.seen=c.seen||{};if(!c.init){c.init=1;["b3","b6","b9","r10","r20","r30","f10","f16","w"].forEach(k=>c.inv[k]=(c.inv[k]||0)+(k==="w"?2:1))}return c};
const put=c=>st.set(key(),c);
const NAMEOF=k=>{const t=k[0],v=k.slice(1).replace("_",".");return t==="w"?"Καλώδιο":t==="b"?"Μπαταρία "+fx(v)+" V":t==="r"?"Αντίσταση "+fx(v)+" Ω":"Ασφάλεια "+fx(v)+" A"};
const ICO=k=>k[0]==="w"?"🪢":k[0]==="b"?"🔋":k[0]==="r"?"〰️":"🛡️";
const ik=(t,v)=>t+String(v).replace(".","_");
const ORDER=["bol","okk","krou","aer"],NEXT=w=>ORDER[ORDER.indexOf(w)+1];
const gOn=(c,w)=>/^(thm|fld|lg\d)$/.test(w)?!!c.lit["gen_"+w]:!!(c.lit["gen_"+w]||c.launched||(NEXT(w)&&Object.keys(c.lit).some(k=>k.indexOf("gen_")!==0&&k.indexOf(NEXT(w))===0)));
const isOpen=(c,w)=>{const i=ORDER.indexOf(w);return i<=0||gOn(c,ORDER[i-1])};
const GM={
thm:{k:"mc",sc:"gen",cap:"N = 10 ταλαντώσεις · t = 5 s",t:"Γεννήτρια: Κεφ.4 Ταλαντώσεις",story:"Ένα εκκρεμές κάνει 10 πλήρεις ταλαντώσεις σε 5 s. Ποια είναι η περίοδός του;",opts:[["0,5 s",1],["2 s",0],["5 s",0],["50 s",0]],why:"Η περίοδος είναι T = t/N = 5 s / 10 = 0,5 s."},
fld:{k:"mc",sc:"gen",cap:"λ = 3 m · f = 10 Hz",t:"Γεννήτρια: Κεφ.5 Κύματα",story:"Ένα κύμα έχει μήκος κύματος 3 m και συχνότητα 10 Hz. Ποια είναι η ταχύτητά του;",opts:[["0,3 m/s",0],["13 m/s",0],["30 m/s",1],["3 m/s",0]],why:"υ = λ·f = 3 m · 10 Hz = 30 m/s."},
lg1:{k:"mc",sc:"gen",cap:"υ ≈ 300.000 km/s",t:"Γεννήτρια: Κεφ.6 Διάδοση",story:"Ποια σχέση δίνει την απόσταση που διανύει το φως, αν ξέρουμε την ταχύτητα και τον χρόνο;",opts:[["s = υ · t",1],["s = υ / t",0],["s = t / υ",0],["s = υ + t",0]],why:"Η απόσταση είναι s = υ · t, όπως σε κάθε ομαλή κίνηση."},
lg2:{k:"mc",sc:"gen",cap:"θπ = 50°",t:"Γεννήτρια: Κεφ.7 Ανάκλαση",story:"Μια ακτίνα πέφτει σε καθρέφτη με γωνία πρόσπτωσης 50°. Ποια είναι η γωνία ανάκλασης;",opts:[["25°",0],["40°",0],["50°",1],["100°",0]],why:"Η γωνία ανάκλασης είναι ίση με τη γωνία πρόσπτωσης: 50°."},
lg3:{k:"mc",sc:"gen",cap:"αέρας → νερό",t:"Γεννήτρια: Κεφ.8 Διάθλαση",story:"Το ουράνιο τόξο δημιουργείται όταν το φως του Ήλιου περνά από σταγόνες βροχής. Ποιο φαινόμενο το δημιουργεί;",opts:[["Διάθλαση και ανάλυση του φωτός",1],["Μόνο ανάκλαση σε καθρέφτη",0],["Σκιά",0],["Ηχώ",0]],why:"Οι σταγόνες διαθλούν το φως και το αναλύουν στα χρώματά του."},
bol:{k:"mc",sc:"gen",cap:"σύρμα από χαλκό (μέταλλο)",t:"Γεννήτρια του χωριού",story:"Για να ανάψει το χωριό, η γεννήτρια στέλνει ρεύμα στα μεταλλικά σύρματα. Ποια φορτισμένα σωματίδια κινούνται μέσα στο σύρμα;",opts:[["Τα ελεύθερα ηλεκτρόνια",1],["Τα πρωτόνια",0],["Ολόκληρα τα άτομα",0],["Τα νετρόνια",0]],why:"Στα μέταλλα κινούνται τα ελεύθερα ηλεκτρόνια. Τα πρωτόνια μένουν στους πυρήνες των ατόμων."},
okk:{k:"mc",sc:"gen",cap:"I = 2 A · t = 10 s",t:"Γεννήτρια: Κεφ.2 Ρεύμα",story:"Η γεννήτρια του δρόμου δίνει ρεύμα 2 A για 10 s. Πόσο ηλεκτρικό φορτίο περνά από το καλώδιο;",opts:[["20 C",1],["5 C",0],["12 C",0],["0,2 C",0]],why:"Η ένταση του ρεύματος είναι I = q/t, άρα q = I·t = 2 A · 10 s = 20 C."},
krou:{k:"mc",sc:"gen",cap:"V = 12 V · R = 4 Ω",t:"Γεννήτρια: Κεφ.2 Ωμ",story:"Η γεννήτρια δίνει τάση 12 V σε μια αντίσταση 4 Ω. Ποια ένταση ρεύματος περνά από την αντίσταση;",opts:[["3 A",1],["48 A",0],["8 A",0],["0,33 A",0]],why:"Νόμος του Ωμ: I = V/R = 12 V / 4 Ω = 3 A."},
aer:{k:"mc",sc:"gen",cap:"V = 230 V · I = 10 A",t:"Γεννήτρια: Κεφ.3 Ισχύς",story:"Η γεννήτρια του δρόμου δίνει τάση 230 V και ρεύμα 10 A. Ποια ηλεκτρική ισχύ παρέχει;",opts:[["2300 W",1],["23 W",0],["240 W",0],["220 W",0]],why:"Η ισχύς είναι P = V·I = 230 V · 10 A = 2300 W."}};
function grants(c){/* νέα αστέρια στο κεφάλαιο ⇒ εξαρτήματα στο κιτ */
 const pr=prog();let g=[];const POOL={okk:["b","b","w"],krou:["r","r","w"],aer:["f","f","w"],bol:["w","b"],thm:["w","r"],fld:["w","f"]};
 DIST.forEach(d=>{const s=pr[d[0]]?pr[d[0]].stars||0:0,old=c.seen[d[0]]||0;if(s>old){for(let i=old;i<s;i++){(POOL[d[0]]||["w"]).slice(0,2).forEach(t=>{const arr=t==="b"?BAT:t==="r"?RES:t==="f"?FUS:[0];const v=arr[Math.floor(Math.random()*arr.length)];const id=t==="w"?"w":ik(t,v);c.inv[id]=(c.inv[id]||0)+1;g.push(id)})}c.seen[d[0]]=s}});
 return g}
const stars=w=>{const p=prog()[/^lg\d$/.test(w)?"lgt":w];return p?p.stars||0:0};
/* ---------- CSS ---------- */
(function(){if(document.getElementById("citycss"))return;const s=document.createElement("style");s.id="citycss";s.textContent=`
#cityv{position:fixed;inset:0;z-index:900;background:#04101f;touch-action:none;overflow:hidden}
#cityv canvas.cyc{position:absolute;inset:0;width:100%;height:100%;display:block}
.cyh{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;z-index:3;pointer-events:none}
.cyh button,.cyh .cyb{pointer-events:auto;background:#0e403ccc;border:1.5px solid var(--line);color:var(--text);font:inherit;font-weight:700;border-radius:14px;padding:9px 13px;backdrop-filter:blur(4px)}
.cyh .cyb{flex:none;text-align:center;font-size:13px;padding:0;background:none;border:0;backdrop-filter:none;margin:0 auto}.cyh{align-items:flex-start}
.cyh .cyb i{display:block;height:6px;border-radius:3px;background:#ffffff22;margin-top:5px;overflow:hidden}.cyh .cyb i b{display:block;height:100%;background:linear-gradient(90deg,#ff5ca8,#ffe27a);width:0}
#cmap{display:block;width:104px;height:104px;margin:0 auto;border-radius:50%;cursor:pointer;box-shadow:0 4px 14px #000a}.cyh .cyt{position:relative;margin:-14px auto 0;width:max-content;background:#0e403cee;border:1.5px solid var(--line);border-radius:12px;padding:1px 9px;font-size:12px;font-weight:800}
.cyrot{position:absolute;left:50%;top:92px;transform:translateX(-50%);z-index:5;background:#ffe27a;color:#2a0b1a;font-weight:800;font-size:13px;border-radius:12px;padding:8px 12px;display:none;pointer-events:none}
@media (orientation:landscape){.cyh .cyb{flex:none!important;max-width:none!important;background:none!important;border:0!important;padding:0!important;backdrop-filter:none!important;margin:0 auto!important}#cmap{width:92px!important;height:92px!important;max-width:none!important}.cyj{width:84px;height:84px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px)}.cya{bottom:calc(env(safe-area-inset-bottom,0px) + 68px);max-width:30%}.cya button{font-size:13px!important}.cya small{font-size:10px!important;padding:3px 6px!important;margin-top:3px!important}.cyh .cyb{max-width:290px;margin:0 auto;padding:5px 8px;font-size:11px}#cmap{max-width:274px}.cyh .cyb i{margin-top:3px}#cm{max-width:720px;margin:0 auto}}
.cyj{position:absolute;left:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 26px);width:96px;height:96px;border-radius:50%;background:#ffffff14;border:2px solid #ffffff33;z-index:3;touch-action:none}
.cyj i{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8fc4,#e0407f);box-shadow:0 4px 14px #0008}
.cya{position:absolute;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 68px);z-index:3;max-width:44%;display:none}
.cya button{width:100%;background:linear-gradient(135deg,#ff5ca8,#ffe27a);color:#2a0b1a;border:0;font:inherit;font-weight:800;font-size:16px;border-radius:16px;padding:15px 16px;box-shadow:0 6px 20px #0009}
.cya small{display:block;margin-top:6px;text-align:center;color:#dff;background:#000a;border-radius:10px;padding:5px 8px;font-size:12px}
.cyl{position:absolute;inset:0;display:grid;place-items:center;color:#cfe;z-index:4;font-weight:700;background:#04101f}
#cm{position:fixed;inset:0;z-index:950;background:#062b2a;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 30px;color:var(--text)}
#cm h2{margin:4px 0 4px;font-size:21px}#cm p{margin:6px 0;font-size:15px;line-height:1.4}
#cm canvas{display:block;width:100%;max-width:420px;margin:8px auto;border-radius:14px;background:#04201f}
.cmo{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.cmo button{flex:1 1 40%;min-width:120px;border:1.5px solid var(--line);background:#0e403c;color:var(--text);font:inherit;font-weight:700;border-radius:14px;padding:12px 8px}
.cmo button.on{background:var(--glow);border-color:var(--glow);color:#04201f}.cmo button small{display:block;font-weight:500;opacity:.8;font-size:11px}
.cmo button[disabled]{opacity:.4}
.cmf{border-radius:12px;padding:10px 12px;margin:8px 0;font-size:14px;line-height:1.4}.cmf.ok{background:#b6ff5a22;border:1.5px solid var(--ok)}.cmf.bad{background:#ff5ca81c;border:1.5px solid var(--glow)}
#cm .btn{width:100%}
#cm{display:flex!important;align-items:center;justify-content:center;background:rgba(3,10,22,.74)!important;backdrop-filter:blur(3px);padding:8px!important}
.ccard{width:min(780px,97vw);max-height:97vh;overflow:auto;border-radius:18px;background:#e9edf5;color:#16202e;box-shadow:0 14px 44px #000b;border:3px solid #fff;animation:mpop .28s ease-out;position:relative}
@keyframes mpop{from{transform:scale(.86) translateY(14px);opacity:0}}
.cmhd{background:linear-gradient(#2bb4f4,#1c8fd0);color:#fff;font-weight:800;font-size:19px;padding:9px 16px;text-shadow:0 2px 0 #0004;display:flex;align-items:center;gap:8px}
.cmbody{display:flex;gap:14px;padding:12px 14px 14px;flex-wrap:wrap}.cmleft,.cmright{flex:1 1 280px;min-width:0}
.cmst{font-size:15px;line-height:1.45;font-weight:700;margin:0 0 8px}.cmloan{font-size:12px;color:#0b6a8a;margin:0 0 6px}
.ccard canvas{display:block;width:100%;max-width:none;margin:0;border-radius:12px;background:#0e2a33;border:2px solid #1c8fd0}
.ccard p{color:#16202e}.ccard .cmo{margin:0 0 8px}
.ccard .cmo button{background:none;border:0;border-style:solid;border-width:10px 14px 16px;border-image:url(ui/c_blue.png) 40 48 60 48 fill/10px 14px 16px stretch;color:#fff;text-shadow:0 1px 0 #0007;font-weight:800;padding:3px 2px;border-radius:0;flex:1 1 40%;transition:transform .12s}
.ccard .cmo button:active{transform:scale(.95)}
.ccard .cmo button.on{border-image-source:url(ui/c_yellow.png);color:#3a2a00;text-shadow:none;background:none;transform:translateY(-2px)}
.ccard .cmo button[disabled]{opacity:.45}.ccard .cmo button small{opacity:.85}
.ccard .cmf{border-radius:12px;padding:9px 12px;margin:6px 0;font-size:14px;line-height:1.4;color:#16202e;animation:mpop .25s}
.ccard .cmf.ok{background:#d8f7d0;border:2px solid #3cb44b}.ccard .cmf.bad{background:#fde3e3;border:2px solid #e0404f}
.ccard .btn{display:block;width:100%;border:0;border-style:solid;border-width:10px 14px 16px;border-radius:0;font:inherit;font-weight:800;padding:3px 2px;margin-top:6px;background:none;color:#16202e;border-image:url(ui/c_grey.png) 40 48 60 48 fill/10px 14px 16px stretch}
.ccard .btn.primary{border-image-source:url(ui/c_green.png);color:#fff;text-shadow:0 1px 0 #0007}.ccard .btn[disabled]{opacity:.5}
.ccard.win{animation:mwin .9s}@keyframes mwin{30%{box-shadow:0 0 0 6px #ffe27a,0 0 60px 10px #ffe27acc}}
.spk{position:absolute;top:30px;pointer-events:none;font-size:22px;animation:spk 1.3s ease-out forwards}@keyframes spk{to{transform:translate(var(--dx),-120px) rotate(200deg);opacity:0}}
.ui-sp .ccard{background:#d9deea;border-color:#8fd0ff}.ui-sp .cmhd{background:linear-gradient(#5a3fd0,#3a2a9a)}.ui-sp .ccard canvas{border-color:#5a3fd0;background:#0b1730}
.ui-sp .ccard .cmo button{border-image:url(ui/sp_small.png) 48 44 44 44 fill/14px 12px 12px stretch;border-width:14px 12px 12px;color:#16202e;text-shadow:none;padding-top:8px}.ui-sp .ccard .cmo button.on{border-image-source:url(ui/sp_notch.png);filter:brightness(1.1) saturate(1.3);padding-left:12px;padding-right:22px;white-space:nowrap;text-align:right}.ui-sp .ccard .btn.primary,.ui-sp #ctk button,.ui-sp #cm .btn.primary{padding-left:12px!important;padding-right:26px!important;white-space:nowrap;text-align:right}
.ui-sp .ccard .btn.primary{border-image:url(ui/sp_notch.png) 48 44 44 44 fill/14px 12px 12px stretch;border-width:14px 12px 12px;color:#16202e;text-shadow:none;padding-top:8px}.ui-sp .ccard .btn{border-image:url(ui/sp_small.png) 48 44 44 44 fill/14px 12px 12px stretch;border-width:14px 12px 12px;padding-top:8px}
#cjp,#cem,.cemb{background:none;border:0;border-style:solid;border-width:10px 10px 14px;border-image:url(ui/c_round.png) 40 40 56 40 fill/10px 10px 14px stretch;border-radius:0;padding:0;text-shadow:0 2px 0 #0007;color:#fff}.ui-sp #cjp,.ui-sp #cem,.ui-sp .cemb{border-image:url(ui/sp_small.png) 48 44 44 44 fill/14px 12px 12px stretch;border-width:14px 12px 12px;color:#16202e;text-shadow:none}
.ui-c .cyh>button{background:none;border:0;border-style:solid;border-width:10px 13px 15px;border-image:url(ui/c_blue.png) 40 48 60 48 fill/10px 13px 15px stretch;color:#fff;text-shadow:0 1px 0 #0007;padding:3px 6px;backdrop-filter:none;border-radius:0}
.ui-c .cya button{background:none;border:0;border-style:solid;border-width:12px 16px 18px;border-image:url(ui/c_yellow.png) 40 48 60 48 fill/12px 16px 18px stretch;color:#3a2a00;text-shadow:0 1px 0 #fff8;padding:6px 6px;box-shadow:none;border-radius:0}
.ui-c #cmu,.ui-c #ctr,.ui-c #ctl{background:none!important;border:0!important;border-style:solid!important;border-width:10px 10px 14px!important;border-image:url(ui/c_round.png) 40 40 56 40 fill/10px 10px 14px stretch!important;padding:2px 4px!important;border-radius:0!important}
.ui-c #cm .btn.primary,.ui-c #ctk button{background:none;border:0;border-style:solid;border-width:10px 14px 16px;border-image:url(ui/c_green.png) 40 48 60 48 fill/10px 14px 16px stretch;color:#fff;text-shadow:0 1px 0 #0007;border-radius:0}
.ui-c #ctk button{border-image-source:url(ui/c_yellow.png);color:#3a2a00;text-shadow:none}
.ui-sp #cmu,.ui-sp #ctr,.ui-sp #ctl{background:none!important;border:0!important;border-style:solid!important;border-width:14px 12px 12px!important;border-image:url(ui/sp_small.png) 48 44 44 44 fill/14px 12px 12px stretch!important;color:#16202e;padding:2px 6px!important;border-radius:0!important}
.ui-sp .cyh>button{background:none;border:0;border-style:solid;border-width:14px 12px 12px;border-image:url(ui/sp_small.png) 48 44 44 44 fill/14px 12px 12px stretch;color:#16202e;text-shadow:none;padding:2px 6px;backdrop-filter:none;border-radius:0}
.ui-sp .cya button{padding-top:20px!important;background:none;border:0;border-style:solid;border-width:18px 14px 14px;border-image:url(ui/sp_large.png) 56 44 44 44 fill/18px 14px 14px stretch;color:#16202e;text-shadow:none;padding:6px 6px;box-shadow:none;border-radius:0}
.ui-sp #cm .btn.primary,.ui-sp #ctk button{background:none;border:0;border-style:solid;border-width:14px 12px 12px;border-image:url(ui/sp_notch.png) 48 44 44 44 fill/14px 12px 12px stretch;color:#16202e;border-radius:0}
`;document.head.appendChild(s)})();
/* ---------- 3D πόλη ---------- */
let C=null;
function glowTex(){const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,226,140,1)");g.addColorStop(.4,"rgba(255,200,90,.35)");g.addColorStop(1,"rgba(255,190,80,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return new RB3.T.CanvasTexture(c)}
function labelTex(txt,col,w,h){const c=document.createElement("canvas");c.width=w||512;c.height=h||128;const x=c.getContext("2d");x.fillStyle="rgba(4,20,31,.78)";const r=22;x.beginPath();x.moveTo(r,0);x.arcTo(c.width,0,c.width,c.height,r);x.arcTo(c.width,c.height,0,c.height,r);x.arcTo(0,c.height,0,0,r);x.arcTo(0,0,c.width,0,r);x.fill();x.lineWidth=5;x.strokeStyle=col;x.stroke();x.fillStyle="#fff";x.font="700 "+(c.height*.38)+"px system-ui,Arial";x.textAlign="center";x.textBaseline="middle";x.fillText(txt,c.width/2,c.height/2+2);const tx=new RB3.T.CanvasTexture(c);tx.userData.lbl=1;return tx}
function cityOpen(world){
 if(!(window.RB3&&RB3.ok)){alert("Η συσκευή σου δεν υποστηρίζει 3D (WebGL).");return}
 cityClose();const LT=world==="light",SP=world==="space"||LT,T=RB3.T,c=get(),got=grants(c);put(c);
 if(SP){PZ.thm=PZ_LATER.thm;PZ.fld=PZ_LATER.fld}else{delete PZ.thm;delete PZ.fld}
 const SPOS={thm:[-34,-40],fld:[34,-40]},D2=LT?LD:DIST.filter(d=>SP?LATER[d[0]]:!LATER[d[0]]).map(d=>SP?[d[0],d[1],d[2],SPOS[d[0]][0],SPOS[d[0]][1]]:d);
 const root=document.createElement("div");root.id="cityv";root.className=SP?"ui-sp":"ui-c";root.innerHTML=`<div class="cyl" id="cld">${LT?"Φορτώνει η Πόλη του Φωτός…":SP?"Φορτώνει ο Διαστημικός Σταθμός…":"Φορτώνει η Ηλεκτρούπολη…"}</div><canvas class="cyc"></canvas><div class="cyh"><button id="cbk">‹ Πίσω</button><div class="cyb" id="cst"><canvas id="cmap" width="220" height="220"></canvas><div class="cyt">⚡ <span id="ctx"></span></div><i style="display:none"><b id="cpb"></b></i></div><button id="ckit">🎒 Κιτ</button></div><div class="cyrot" id="crt">↻ Γύρνα το κινητό οριζόντια</div><div class="cyj" id="cjy"><i id="ckn"></i></div><div class="cya" id="cac"><button id="cgo"></button><small id="chn"></small></div>`;
 document.body.appendChild(root);
 const cv=root.querySelector("canvas.cyc");let R;
 try{R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false});}catch(e){cityClose();alert("Δεν μπόρεσε να ξεκινήσει το 3D.");return}
 R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.5,400);
 const hemi=new T.HemisphereLight(SP?0xc4ceff:0x8fb4ff,SP?0x3a4668:0x1a2a3a,SP?1.25:.8),moon=new T.DirectionalLight(0x9db8ff,SP?.9:.55);moon.position.set(-30,60,20);sc.add(hemi,moon);
 const BG0=LT?0x120a02:SP?0x02040b:0x06122a,BG1=LT?0x4a3512:SP?0x0b1a3a:0x2a3f6e;sc.background=new T.Color(BG0);sc.fog=new T.FogExp2(BG0,SP?.006:.011);
 const M=(col,r,rest)=>new T.MeshStandardMaterial(Object.assign({color:col,roughness:r==null?.85:r,metalness:.05},rest||{}));
 const add=(geo,mat,x,y,z,p)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);(p||sc).add(m);return m};
 /* μοντέλα Kenney (CC0) */
 const KN={};const kload=p=>KN[p]||(KN[p]=RB3.gltf((/^(space|station)\//.test(p)?"":"city/")+p+".glb").then(g=>{g.scene.traverse(o=>{if(o.material&&o.material.map){o.material.map.magFilter=1003;o.material.map.minFilter=1003}});return g.scene}));
 const kput=(p,x,z,ry,sc_,par)=>kload(p).then(o=>{const c=T.clone(o);c.position.set(x,0,z);c.rotation.y=ry||0;c.scale.setScalar(sc_);(par||sc).add(c);return c}).catch(()=>null);
 const solids=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 if(SP){
  add(new T.PlaneGeometry(400,300),M(0x070b16,1),0,-.7,-20).rotation.x=-Math.PI/2;
  for(let i=0,x=-72;x<=72;x+=8,i++)for(let j=0,z=-56;z<=8;z+=8,j++)kput((i+j)%2?"station/floor":"station/floor-panel",x,z,0,8).then(c=>{if(c){c.scale.set(8,2,8);c.position.y=-.6;c.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.color.set(0x5d6684)}})}});
  for(let x=-72;x<=72;x+=8)kput("station/rail",x,9,0,8).then(c=>{if(c)c.position.y=0});
  const pr=[["station/container-wide",6],["station/container-tall",6],["station/pipe",9],["station/computer-wide",5]];
  for(let i=0,x=-66;x<=66;x+=11,i++){const p=pr[i%pr.length];kput(p[0],x,-52,rnd()*.4-.2,p[1]);solids.push([x,-52,3])}
  const pts=new Float32Array(1800);for(let i=0;i<600;i++){const r=220+rnd()*60,a=rnd()*6.28,b=(rnd()-.2)*1.3;pts[i*3]=Math.cos(a)*r;pts[i*3+1]=Math.abs(Math.sin(b))*r*.8+10;pts[i*3+2]=-Math.abs(Math.sin(a))*r-40}
  const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pts,3));sc.add(new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,fog:false})));
  [["station/planet3.png",-70,70,-190,150],["station/planet6.png",95,45,-170,60]].forEach(q=>new T.TextureLoader().load(q[0],t=>{t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,fog:false,transparent:true}));sp.scale.set(q[4],q[4],1);sp.position.set(q[1],q[2],q[3]);sc.add(sp)}));
 }else{
 const gt=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.fillStyle="#2c4a3a";x.fillRect(0,0,128,128);let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let k=0;k<420;k++){const l=r();x.fillStyle=l<.5?"#35574436":l<.8?"#1f382c40":"#4a7a5a30";const w=2+r()*5;x.fillRect(r()*128,r()*128,w,w*.6)}for(let k=0;k<60;k++){x.strokeStyle="#5f9a6a55";x.lineWidth=1;const a=r()*128,b=r()*128;x.beginPath();x.moveTo(a,b);x.lineTo(a+r()*3-1.5,b-3-r()*3);x.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.colorSpace=T.SRGBColorSpace;return t})();
 const gm=(w,h)=>{const t=gt.clone();t.needsUpdate=true;t.repeat.set(w/14,h/14);return M(0xffffff,1,{map:t})};
 add(new T.PlaneGeometry(320,84),gm(320,84),0,0,-78).rotation.x=-Math.PI/2;add(new T.PlaneGeometry(320,148),gm(320,148),0,0,46).rotation.x=-Math.PI/2;add(new T.PlaneGeometry(320,60),M(0x0a1a2a,1),0,-1,-32).rotation.x=-Math.PI/2;
 const rk8=(p,x,z,ry)=>kput(p,x,z,ry,8).then(c=>{if(c){c.scale.y=1.19;c.position.y=-.2}});
 for(let x=-128;x<=128;x+=8){if(Math.abs(x)<=8||x<-36)continue;rk8(Math.abs(Math.abs(x)-32)<1?"rb/pavement-road-crossing":"rb/pavement-road",x,0,Math.PI/2)}
 rk8("rb/pavement-road-roundabout-assembled",0,0,0);[-4.5,0,4.5].forEach((q,i)=>{kput("sub/tree-large",q*(i===1?0:1),(i===1?0:q*.4),i*2,5+i%2*2.5);});
 [-32,32].forEach(x=>{for(let z=-72;z<=72;z+=8)if(z&&z!==-32)rk8("rb/pavement-road",x,z,0)});
 for(let x=-128;x<=128;x+=8){if(Math.abs(Math.abs(x)-32)<1)rk8("rb/grass-river-bridge",x,-32,0);else rk8("rb/grass-river",x,-32,Math.PI/2)}
 for(let i=0;i<80;i++){const x=(rnd()-.5)*220,z=(rnd()-.5)*160;if(Math.abs(z)<8||Math.abs(z+32)<5||Math.abs(Math.abs(x)-32)<6)continue;kput("rb/grass",x,z,rnd()*6,10+rnd()*8)}
 /* δέντρα και κτίρια φόντου */
 for(let i=0;i<70;i++){const x=(rnd()-.5)*210,z=(rnd()-.5)*150;if(Math.abs(z)<9||Math.abs(z+32)<6||Math.abs(Math.abs(x)-32)<7||Math.abs(z)>40&&Math.abs(z)<62||(x>86&&x<106&&z>8&&z<40))continue;
  kput(rnd()<.6?"sub/tree-large":"sub/tree-small",x,z,rnd()*6,7+rnd()*3);solids.push([x,z,1.1])}
 const BG=["com/building-skyscraper-a","com/building-skyscraper-c","com/building-skyscraper-e","com/building-a","com/building-f","com/building-k"],IN=["ind/building-a","ind/building-d","ind/building-g","ind/windmill","ind/water-tower","ind/building-m","ind/chimney-large","ind/building-p"];
 for(let i=0,x=-110;x<=110;x+=15.5,i++){if(Math.abs(Math.abs(x)-32)<9)continue;if(Math.abs(x-48)>18)kput(BG[i%BG.length],x,-60,0,6);kput(IN[i%IN.length],x,62,Math.PI,5)}
 }
 if(!SP)for(let x=-100;x<=100;x+=9){if(Math.abs(Math.abs(x)-32)<7)continue;[-1,1].forEach(sd=>{if(rnd()<.7){kput(rnd()<.5?"sub/tree-large":"sub/tree-small",x+rnd()*4,-32+sd*(5.6+rnd()),rnd()*6,7+rnd()*3);solids.push([x,-32+sd*5.8,1])}})}
 /* πινακίδες περιοχών */
 const labs=[];D2.forEach(d=>{const lab=new T.Sprite(new T.SpriteMaterial({map:labelTex(d[1],d[2]),depthWrite:false,fog:false}));lab.scale.set(26,6.5,1);lab.position.set(d[3],17,d[4]);sc.add(lab);labs.push(lab)});
 /* σπίτια */
 const HT=["building-type-a","building-type-c","building-type-e","building-type-g","building-type-i","building-type-k","building-type-m","building-type-o","building-type-q","building-type-b","building-type-d","building-type-h","building-type-j","building-type-l","building-type-n","building-type-p","building-type-r","building-type-t"];const gt=glowTex(),houses=[],HC=["#c9b8a3","#9fb8c9","#c9a3a3","#b5c9a3","#d1c27f","#a9a3c9"];
 const winOff=M(0x1b2a3a,.4,{emissive:0x000000}),roofM=M(0x5b3b34,.9);
 function mkHouse(w,k,x,z,rot,vi,hasP){
  const g=new T.Group(),mats={win:winOff.clone(),bulb:M(0x444444,.4,{emissive:0x000000})};
  const ph=new T.Group();g.add(ph);if(SP)ph.visible=false;
  add(new T.BoxGeometry(8,4.4,6.4),M(HC[vi%HC.length]),0,2.2,0,ph);
  const rf=add(new T.ConeGeometry(6.2,2.8,4),roofM,0,5.8,0,ph);rf.rotation.y=Math.PI/4;rf.scale.set(1.05,1,.86);
  add(new T.BoxGeometry(1.3,2.4,.25),M(0x3b2a22),-.9,1.2,3.25,ph);
  const box=add(new T.BoxGeometry(.7,1,.25),M(0x6b7480,.5,{metalness:.4}),3.0,1.3,3.2,g);
  const led=add(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:0xff4f4f}),3.0,1.75,3.4,g);
  const bulb=add(new T.SphereGeometry(.3,10,8),mats.bulb,6,4.3,4.6,g);const pole=add(new T.CylinderGeometry(.1,.12,4.2,6),M(0x3a3f47),6,2.1,4.6,g);
  const bm=[];
  const mkm=(o,x,y,z,ry,sx,sy,sz)=>{if(!o)return;const c=T.clone(o);c.position.set(x,y,z);c.rotation.y=ry||0;c.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);g.add(c);c.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.emissiveMap=m.material.map;m.material.emissive.set(0);m.material.emissiveIntensity=.35;bm.push(m.material)}});H.bm=bm;setLit(H,H.lit)};
  if(SP){bulb.visible=false;pole.visible=false;box.visible=false;led.position.set(2.2,3.1,3.6);
   const PM=[["floor-panel",-2,0,-2,0,4,1.5,4],["floor-panel",2,0,-2,0,4,1.5,4],["floor-panel",-2,0,2,0,4,1.5,4],["floor-panel",2,0,2,0,4,1.5,4],["wall-window",-2,.4,-3.5,0,4],["wall",2,.4,-3.5,0,4],["wall",-3.5,.4,-1.2,1.5708,4],["wall-window",-3.5,.4,2.8,1.5708,4],["wall",3.5,.4,-1.2,1.5708,4],["wall",3.5,.4,2.8,1.5708,4],["computer-system",-1.6,.6,-2.2,0,3],["table-large",1.6,.6,-1.2,0,2.4],["table-display-planet",1.6,1.55,-1.2,0,3],["chair",-.2,.6,.6,3.14,3],["computer-wide",2.2,.6,3.0,3.14,2.4]];
   PM.forEach(p=>kload("station/"+p[0]).then(o=>mkm(o,p[1],p[2],p[3],p[4],p[5],p[6],p[7])).catch(()=>{}))}
  else{kput("sub/"+HT[vi%HT.length],0,0,0,6,g).then(o=>{if(!o)return;ph.visible=false;o.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.emissiveMap=m.material.map;m.material.emissive.set(0);m.material.emissiveIntensity=.35;bm.push(m.material)}});H.bm=bm;setLit(H,H.lit)});
  kput("road/light-square",6,4.6,0,8,g).then(o=>{if(o)pole.visible=false})}
  const gl=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));gl.scale.set(11,11,1);gl.position.set(6,4.3,4.6);g.add(gl);
  const wg=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));wg.scale.set(14,8,1);wg.position.set(.4,2.7,4.2);g.add(wg);
  g.position.set(x,0,z);g.rotation.y=rot;sc.add(g);
  const s=Math.sin(rot),co=Math.cos(rot),fx0=x+s*6.4,fz0=z+co*6.4;
  const H={id:w+k,w,k,g,mats,gl,wg,led,x:fx0,z:fz0,hasP,bm:[]};solids.push([x,z,5.4]);houses.push(H);return H}
 D2.forEach((d,di)=>{const top=d[4]<0;for(let k=0;k<3;k++){mkHouse(d[0],k,d[3]+(k-1)*17,top?-14:14,top?0:Math.PI,di*3+k,!!PZ[d[0]])}
  const zz=top?-14:14,sg=top?1:-1;
  for(let k=0;k<2;k++){const gx=d[3]+(k-.5)*17;
   if(SP){[["station/container-wide",6,-1.8],["station/pipe",9,1.6],["station/container-tall",6,3]].forEach(([p,sz,dx],q)=>{kput(p,gx+dx,zz-1+q*1.5-(q===1?2:0),rnd()*.6-.3,sz);solids.push([gx+dx,zz,2.2])});kput("station/structure-barrier",gx,zz+4.5,0,4)}
   else if(k!==0){kput("sub/tree-large",gx-1.8,zz-1+rnd()*3,rnd()*6,8+rnd()*2);kput("sub/tree-small",gx+2,zz+1+rnd()*2,rnd()*6,8);[-2.2,2.2].forEach(dx=>{kput("sub/fence-low",gx+dx,zz+sg*5.2,0,7);solids.push([gx+dx,zz+sg*5.2,1.2,1.3])});solids.push([gx-1.8,zz,1.2],[gx+2,zz+1,1.2])}}
  if(!SP)for(let k=0;k<3;k++){const hx=d[3]+(k-1)*17;kput("sub/tree-small",hx-3.6,zz-sg*7,rnd()*6,8);kput("sub/tree-large",hx+3.6,zz-sg*8,rnd()*6,8.5);kput("sub/planter",hx+1,zz+sg*4.8,0,6);kput("sub/path-stones-short",hx-.9,zz+sg*6.4,0,6)}
});

 /* ---- χωριό, γεννήτριες, φώτα δρόμου, πάρκο, πύλες ---- */
 let trb=null,tlb=null,rboard=null,cdm=null,fd=null,cdn=null,arrT=-1,arrK=0;const trv=w=>{if(!C||C.tv||C.launching)return;C.tv={t:0,w};C.nk=null;if(cac)cac.style.display="none";snd("launch",.6)};const lgdec=[];const skm=[],gens=[],lamps=[],zones=[],npcs=[],benches=[],items=[];
 const mkNpc=(N,i)=>{const G={id:"npc"+i,npc:1,name:N.name,lines:N.lines,x:N.x,z:N.z,w:"npc",obj:null,bot:!!N.path,path:N.path,pi:1};npcs.push(G);if(N.path){RB3.MODELS.enemy=RB3.MODELS.enemy||{url:"robots/enemy.glb",tint:[],idle:"Idle",tap:[]};RB3.robot("enemy","#ffffff").then(r=>{if(!C||C.root!==root)return;r.obj.scale.setScalar(2.6);sc.add(r.obj);G.rb=r}).catch(()=>{});return}solids.push([N.x,N.z,1]);kload("space/"+N.m).then(o=>{const c=T.clone(o);c.scale.setScalar(4.4);c.position.set(N.x,0,N.z);sc.add(c);G.obj=c}).catch(()=>{})};
  /* Πόλη του Φωτός: ουράνιο τόξο, πρίσματα, καθρέφτες */
  if(LT){hemi.color.set(0xffe6b0);moon.color.set(0xffd27a);
   const sun=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.9,fog:false,color:0xffd27a}));sun.scale.set(150,150,1);sun.position.set(0,70,-150);sc.add(sun);
   D2.forEach((d,di)=>{[-1,1].forEach(sd=>{const px=d[3]+sd*26,pz=-30;
    const mr=add(new T.BoxGeometry(5,8,.3),new T.MeshStandardMaterial({color:0xdfe8f5,metalness:.95,roughness:.08,emissive:0x203040,emissiveIntensity:.3}),px+(sd>0?-9:9),4.2,pz-3);mr.rotation.y=sd*.5;lgdec.push(mr);mr.userData.sw=1});
   })}
  const wood=M(0x8a5a35,.9),metal=M(0x3a3f47,.6,{metalness:.4});
  const mkGen=(w,x,z,rot)=>{const g=new T.Group(),body=M(0x5c6b7a,.5,{metalness:.5,emissive:0x000000}),cu=M(0xb5753f,.4,{metalness:.7});
   add(new T.BoxGeometry(5.4,.5,4.4),M(0x3a4150,.9),0,.25,0,g);add(new T.BoxGeometry(4.2,2.8,3.2),body,0,1.9,0,g);add(new T.BoxGeometry(4.4,.3,3.4),M(0x2c3340),0,3.45,0,g);
   [-1.1,1.1].forEach(dx=>{add(new T.CylinderGeometry(.75,.75,1.6,12),cu,dx,4.4,0,g);add(new T.TorusGeometry(.78,.12,6,14),M(0x2c3340),dx,4.8,0,g).rotation.x=Math.PI/2});
   add(new T.BoxGeometry(.4,7,.4),metal,0,7,-1.1,g);add(new T.BoxGeometry(4.4,.3,.3),metal,0,10,-1.1,g);add(new T.BoxGeometry(1.5,1.3,.2),M(0x20262e,.6),0,1.9,1.66,g);add(new T.BoxGeometry(4.2,.35,.1),M(0xe8c53a,.8),0,.75,1.62,g);
   const led=add(new T.SphereGeometry(.16,8,6),new T.MeshBasicMaterial({color:0xff4f4f}),0,2.25,1.8,g),bcn=add(new T.SphereGeometry(.45,10,8),new T.MeshBasicMaterial({color:0xff4f4f}),0,10.9,-1.1,g);
   const glow=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.4,fog:false}));glow.scale.set(12,12,1);glow.position.set(0,10.9,-1.1);g.add(glow);
   const lb=new T.Sprite(new T.SpriteMaterial({map:labelTex("⚡ Γεννήτρια","#ffe27a",512,128),depthWrite:false,fog:false}));lb.scale.set(13,3.2,1);lb.position.set(0,14,0);g.add(lb);labs.push(lb);
   g.position.set(x,0,z);g.rotation.y=rot;sc.add(g);solids.push([x,z,3.3]);const si=Math.sin(rot),co=Math.cos(rot);
   const G={id:"gen_"+w,w,k:"g",gen:1,m:GM[w],body,led,bcn,glow,x:x+si*5.8,z:z+co*5.8,gx:x,gz:z};gens.push(G);return G};
  D2.forEach(d=>{const top=d[4]<0;if(SP)mkGen(d[0],d[3]-8.5,-5.5,0);else mkGen(d[0],d[3]-8.5,top?-14:14,top?0:Math.PI)});
 if(!SP){
  const mkTex=(base,cols,n)=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.fillStyle=base;x.fillRect(0,0,128,128);let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let k=0;k<n;k++){x.fillStyle=cols[k%cols.length];const w=2+r()*6;x.fillRect(r()*128,r()*128,w,w*.6)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.colorSpace=T.SRGBColorSpace;return t};
  const patch=(tex,w,h,cx,cz,y,rep)=>{const t=tex.clone();t.needsUpdate=true;t.repeat.set(w/rep,h/rep);const m=add(new T.PlaneGeometry(w,h),M(0xffffff,1,{map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),cx,y,cz);m.rotation.x=-Math.PI/2;return m};
  const dirt=mkTex("#7a6247",["#8a7254aa","#5d4a36aa","#6b5a3fcc"],500),vgr=mkTex("#55612f",["#66743a66","#454f2866","#9a9a5044"],420),pgr=mkTex("#3f6b44",["#4f8052aa","#2f5538aa","#7aa86a44"],520),stn=mkTex("#8a8f99",["#9ea3ad88","#6f7480aa","#b0b5bd66"],300);

  /* χωριό */
  patch(vgr,71,30.5,-70,-12,.02,12);patch(stn,70,1.6,-70.5,-4.2,.05,4);patch(stn,70,1.4,-70.5,3.6,.05,4);patch(stn,4.4,3.2,37,34,.05,4);patch(dirt,70,6.4,-70.5,0,.04,6);[-79,-62,-45].forEach(hx=>patch(dirt,3,7,hx,-4,.04,4));
  kput("ind/windmill",-96,-17,.5,5);solids.push([-96,-17,3]);
  [[-99,-4],[-93.5,-6],[-100,-9],[-88,-3.5]].forEach(([x,z])=>{add(new T.CylinderGeometry(1.5,1.7,2,10),M(0xcfa94a,1),x,1,z);add(new T.ConeGeometry(1.7,1.4,10),M(0xb9923a,1),x,2.7,z);solids.push([x,z,1.6])});
  [[-89,-14],[-89,-20]].forEach(([x,z])=>{add(new T.BoxGeometry(5,.4,3.8),M(0x4a3626,1),x,.2,z);for(let r=0;r<4;r++)add(new T.BoxGeometry(4.6,.35,.5),M(0x4f9a3f,1),x,.55,z-1.35+r*.9)});
  {const wl=new T.Group();add(new T.CylinderGeometry(1.3,1.4,1.1,12),M(0x8d8f96,.9),0,.55,0,wl);add(new T.CylinderGeometry(.9,.9,.12,12),M(0x1b3a52,.2),0,1.02,0,wl);[-1,1].forEach(d=>add(new T.BoxGeometry(.2,2.4,.2),wood,d*1.1,2.2,0,wl));const rf=add(new T.ConeGeometry(2,1.1,4),M(0x7a3b2e,.9),0,3.9,0,wl);rf.rotation.y=Math.PI/4;wl.position.set(-53.5,0,-4.5);sc.add(wl);solids.push([-53.5,-4.5,1.6,1.4])}
  for(let x=-104;x<=-38;x+=4.4)if(Math.abs(x+62)>2.6){kput("sub/fence-low",x,3.9,0,7);solids.push([x,3.9,1.2,1.3])}
  for(let i=0;i<16;i++){const x=-106+rnd()*10,z=-28+rnd()*30;kput(rnd()<.6?"sub/tree-large":"sub/tree-small",x,z,rnd()*6,7+rnd()*3);solids.push([x,z,1.1])}
  for(let i=0;i<8;i++){const x=-104+rnd()*66,z=-26.5+rnd()*2.5;kput("sub/tree-large",x,z,rnd()*6,7+rnd()*3)}
  {const sp=new T.Sprite(new T.SpriteMaterial({map:labelTex("🏡 Το χωριό","#ffe27a",512,128),depthWrite:false,fog:false}));sp.scale.set(14,3.5,1);sp.position.set(-90,15,-26);sc.add(sp);labs.push(sp)}
  /* πύλη προς την πόλη */
  [-6.5,6.5].forEach(dz=>add(new T.BoxGeometry(1.3,9,1.3),M(0x44506a,.7),-35.5,4.5,dz));add(new T.BoxGeometry(1.5,1.4,15),M(0x44506a,.7),-35.5,9.4,0);
  {const sp=new T.Sprite(new T.SpriteMaterial({map:labelTex("🏙️ Ηλεκτρούπολη →","#b6ff5a",512,128),depthWrite:false,fog:false}));sp.scale.set(15,3.8,1);sp.position.set(-35.5,12.4,0);sc.add(sp);labs.push(sp)}
  /* φώτα δρόμου */
  const mkLamp=(w,x,z,sg)=>{const lg=new T.Group(),bm=M(0x444444,.4,{emissive:0x000000});add(new T.CylinderGeometry(.1,.14,5.2,6),metal,0,2.6,0,lg);add(new T.BoxGeometry(.12,.12,1.4),metal,0,5.2,sg*.7,lg);add(new T.SphereGeometry(.38,8,6),bm,0,5.05,sg*1.4,lg);const gl=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));gl.scale.set(10,10,1);gl.position.set(0,5.05,sg*1.4);lg.add(gl);lg.position.set(x,0,z);sc.add(lg);lamps.push({w,bulb:bm,gl})};
  for(let x=-100;x<=-40;x+=10)mkLamp("bol",x,-4.4,1);
  [["okk",0],["krou",62]].forEach(([w,cx])=>{for(let x=cx-27;x<=cx+27;x+=9)mkLamp(w,x,-4.4,1)});
  for(let x=-89;x<=-35;x+=9)mkLamp("aer",x,4.6,-1);
  /* γεννήτριες: μία ανά δρόμο */

  [{x:-70,z:-2.4,m:"astronautA",name:"Νόα",lines:["Γεια σου Βολτ! Στο χωριό δεν έχει ρεύμα. Άναψε τα τρία σπίτια και ύστερα τη γεννήτρια.","Θυμήσου: τα ηλεκτρόνια έχουν αρνητικό φορτίο και τα πρωτόνια θετικό. Τα ίδια φορτία απωθούνται, τα αντίθετα έλκονται."]},{x:-56,z:-1.6,path:[[-56,-1.6],[-42,-1.6]],name:"Στατικός",lines:["Bzzz! Εγώ είμαι ο Στατικός. Αν τρίψεις ένα πλαστικό χτένι στα μαλλιά σου, περνούν ηλεκτρόνια από το ένα σώμα στο άλλο.","Το σώμα που παίρνει ηλεκτρόνια φορτίζεται αρνητικά και αυτό που τα χάνει φορτίζεται θετικά. Γι αυτό το χτένι μπορεί να τραβήξει χαρτάκια!"]},{x:9,z:-6,m:"astronautB",name:"Ορέστης",lines:["Στη σύνδεση σε σειρά περνά το ίδιο ρεύμα από όλα τα στοιχεία.","Στη σύνδεση παράλληλα όλα τα στοιχεία έχουν την ίδια τάση. Η σχέση του Ωμ: V = I·R."]},{x:39,z:-47,m:"astronautA",name:"Νόα",lines:["Ο πύραυλος χτίζεται όσο ανάβουν τα σπίτια. Όταν ανάψουν και τα 12, θα εκτοξευτεί!","Η ισχύς ενός συσκευής είναι P = V·I. Σκέψου πόσα Watt θέλει ένας πύραυλος!"]}].forEach((N,i)=>mkNpc(N,i));
  /* πάρκο (ανοίγει μετά τη γεννήτρια Κεφ.2 Ωμ) */
  {const PX=70,PZ0=34;patch(pgr,62,44,PX,PZ0,.03,12);
   [[PX,PZ0,62,3.2],[PX,PZ0,3.2,44]].forEach(q=>patch(stn,q[2],q[3],q[0],q[1],.05,5));
   add(new T.CylinderGeometry(9,9,.1,30),M(0x1f4f7a,.15,{metalness:.3}),PX,.1,PZ0);add(new T.TorusGeometry(9.2,.55,6,30),M(0x8d8f96,.9),PX,.25,PZ0).rotation.x=Math.PI/2;
   add(new T.CylinderGeometry(2.4,2.6,.9,16),M(0x9a9ea8,.8),PX,.5,PZ0);add(new T.CylinderGeometry(.55,.7,2.4,10),M(0x9a9ea8,.8),PX,1.9,PZ0);add(new T.CylinderGeometry(1.5,1.1,.4,14),M(0x9a9ea8,.8),PX,3,PZ0);
   const fw=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5,fog:false,color:0x7fd4ff}));fw.scale.set(7,7,1);fw.position.set(PX,3.6,PZ0);sc.add(fw);solids.push([PX,PZ0,9.8]);
   for(let i=0;i<7;i++){const a=i/7*6.283+.3,bx=PX+Math.cos(a)*13.2,bz=PZ0+Math.sin(a)*13.2,bg=new T.Group();add(new T.BoxGeometry(2.6,.16,.85),wood,0,.55,0,bg);add(new T.BoxGeometry(2.6,.7,.12),wood,0,1,-.4,bg);[-1.1,1.1].forEach(dx=>add(new T.BoxGeometry(.14,.55,.7),metal,dx,.28,0,bg));bg.position.set(bx,0,bz);bg.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));sc.add(bg);benches.push({id:"bench"+i,bench:1,x:bx,z:bz,ry:bg.rotation.y});solids.push([bx,bz,1.3,1.1]);
    if(i%2===0)mkLamp("krou",PX+Math.cos(a+.45)*12.2,PZ0+Math.sin(a+.45)*12.2,0.0001)}
   [[-17,-13],[17,-13],[-17,13],[17,13]].forEach(([dx,dz],qi)=>{const bx=PX+dx,bz=PZ0+dz;add(new T.BoxGeometry(6,.5,2.6),M(0x4a3626,1),bx,.25,bz);for(let f=0;f<14;f++)add(new T.SphereGeometry(.28,6,5),M([0xff5ca8,0xffe27a,0xffffff,0xff8f5a][f%4],.8),bx-2.6+f*.4,.75+rnd()*.15,bz+(f%3-1)*.7)});
   [[PX-22,PZ0-14],[PX+22,PZ0+14]].forEach(([tx,tz])=>{add(new T.BoxGeometry(2.8,.16,1.4),wood,tx,.95,tz);[-1,1].forEach(d=>{add(new T.BoxGeometry(2.8,.12,.5),wood,tx,.5,tz+d*1.2);add(new T.BoxGeometry(.2,.9,1.2),metal,tx+d*1,.45,tz)});solids.push([tx,tz,1.7,1.2])});
   for(let i=0;i<46;i++){const x=PX-30+rnd()*60,z=PZ0-21+rnd()*42;if(Math.hypot(x-PX,z-PZ0)<17||Math.abs(x-PX)<3.6||Math.abs(z-PZ0)<3.6||(x>88&&x<104&&z>10&&z<38))continue;kput(rnd()<.55?"sub/tree-large":"sub/tree-small",x,z,rnd()*6,6.5+rnd()*5);solids.push([x,z,1.1])}
   const sp=new T.Sprite(new T.SpriteMaterial({map:labelTex("🌳 Πάρκο","#b6ff5a",512,128),depthWrite:false,fog:false}));sp.scale.set(14,3.5,1);sp.position.set(PX,11,PZ0-24);sc.add(sp);labs.push(sp)}
  /* skate park (Kenney Mini Skate) */
  {const S=3.2,CX=96,CZ=22.5,P=Math.PI,pt=(c,r)=>[CX+(c-1)*S,CZ+(r-1.5)*S];
   [["ramp",50,18,-1.57,1.3],["obstacle-box",60,50,0,.9],["ramp",90,16,1.57,1.3],["steps",47,40,-1.57,1.1],["rail-low",83,50,1.57,.8],["obstacle-middle",96,32,0,.9],["half-pipe-low",45,28,-1.57,1.6],["obstacle-box-grind",72,14.5,0,.9],["half-pipe-low",97,46,1.57,1.6],["pallet",84,24,0,.5],["ramp-rail",56,51,P,1.5],["obstacle-box",62,18,.4,.9]].forEach(([p,x,z,ry,h])=>{kput("skate/"+p,x,z,ry,S);solids.push([x,z,S*.5,h])});
   {const q=[86,28];kput("skate/skateboard",q[0],q[1],.6,3).then(o=>{C&&(C.sbp=o)});benches.push({id:"sk_board",sb:1,x:q[0],z:q[1],ry:0});
    kload("skate/skateboard").then(o=>{const b=T.clone(o);b.scale.setScalar(2.4);b.visible=false;sc.add(b);rboard=b}).catch(()=>{})}
   const sk=(N)=>{const G={id:N.id,npc:1,name:N.name,lines:N.lines,x:N.x,z:N.z,w:"npc",obj:null,sk:N,path:N.path,pi:1};npcs.push(G);if(!N.path)solids.push([N.x,N.z,.9]);RB3.gltf("city/skate/"+N.m+".glb").then(g=>{if(!C||C.root!==root)return;g.scene.traverse(o=>{if(o.material&&o.material.map){o.material.map.magFilter=1003;o.material.map.minFilter=1003}});const c=T.clone(g.scene);c.scale.setScalar(3);c.position.set(N.x,0,N.z);sc.add(c);const mx=new T.AnimationMixer(c),cl=g.animations.find(a=>a.name===N.a);if(cl)mx.clipAction(cl).play();G.acts={};["skate","skate-stand"].forEach(n=>{const k=g.animations.find(a=>a.name===n);if(k)G.acts[n]=mx.clipAction(k)});skm.push(mx);G.obj=c;G.mx=mx}).catch(()=>{})};}
  /* συλλέξιμα: κρυμμένα εξαρτήματα για το κιτ */
  {const gm=M(0xffd24a,.3,{emissive:0xffa820,emissiveIntensity:1.3}),found=get().found||{};
   [[-88,-1],[-46,-6.5],[-100,-22],[-8,-5],[12,-20],[-28,-8],[50,-5],[75,-24],[40,-20],[-20,-45],[-70,20],[-40,25],[10,20],[28,45],[70,15],[90,38],[50,55]].forEach(([x,z],i)=>{const g=new T.Group();add(new T.BoxGeometry(.9,.9,.9),gm,0,0,0,g).rotation.set(.6,0,.6);const gl=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.8,fog:false}));gl.scale.set(4.5,4.5,1);g.add(gl);g.position.set(x,1.4,z);g.visible=!found["i"+i];sc.add(g);items.push({id:"i"+i,i,x,z,g})})}
  RP=[];if(!SP)RPOS.forEach(([x,z],i)=>{const g=new T.Group();add(new T.CylinderGeometry(.5,.5,1.2,6),M(0xff8a3c,.3,{emissive:0xff5a00,emissiveIntensity:1.2}),0,0,0,g);add(new T.TorusGeometry(.8,.18,6,12),M(0xfff0c0,.3,{emissive:0xffd070,emissiveIntensity:1}),0,0,0,g).rotation.x=1.2;const gl=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.9,fog:false,color:0xff9a3c}));gl.scale.set(7,7,1);g.add(gl);g.position.set(x,1.6,z);g.visible=false;sc.add(g);RP.push({i,x,z,g})});
  /* σκοτάδι + μπάρες στις κλειδωμένες περιοχές */
  const barrier=(x,z,ry)=>{const b=new T.Group();add(new T.BoxGeometry(.7,1.2,7),M(0xf2f2f2,.7),0,.9,0,b);[-2.6,-.87,.87,2.6].forEach(dz=>add(new T.BoxGeometry(.74,1.24,.9),M(0xd9342b,.7),0,.9,dz,b));[-3,3].forEach(dz=>add(new T.BoxGeometry(.3,.6,.3),metal,0,.3,dz,b));b.position.set(x,0,z);b.rotation.y=ry;sc.add(b);return b};
  const tag=(txt,x,z)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:labelTex(txt,"#ff8fc4",640,128),depthWrite:false,fog:false}));sp.scale.set(20,4,1);sp.position.set(x,5.4,z);sc.add(sp);return sp};
  const zone=(w,x0,x1,z0,z1,bs)=>{const m=add(new T.PlaneGeometry(x1-x0,z1-z0),new T.MeshBasicMaterial({color:0x01040b,transparent:true,opacity:.62,depthWrite:false,fog:false}),(x0+x1)/2,.35,(z0+z1)/2);m.rotation.x=-Math.PI/2;zones.push({w,m,b:bs})};
  zone("okk",-34.6,30,-75,3.5,[barrier(-34.6,0,0),tag("🔒 Πρώτα η γεννήτρια του χωριού",-34.6,6)]);
  zone("krou",30,105,-75,3.5,[barrier(30,0,0),tag("🔒 Άναψε τη γεννήτρια: Κεφ.2 Ρεύμα",30,6)]);
  zone("aer",-105,105,3.5,75,[barrier(32,4.6,Math.PI/2),barrier(-32,4.6,Math.PI/2),tag("🔒 Άναψε τη γεννήτρια: Κεφ.2 Ωμ",32,8)]);
 }

 if(LT){[{x:-26,z:-2.5,m:"astronautA",name:"Νόα",lines:["Καλώς ήρθες στην Πόλη του Φωτός! Το φως ταξιδεύει ευθεία και πολύ γρήγορα.","Μέσα σε 1 s κάνει περίπου 300.000 km!"]},{x:26,z:-2.5,m:"astronautB",name:"Ορέστης",lines:["Όταν το φως χτυπά σε καθρέφτη, η γωνία πρόσπτωσης είναι ίση με τη γωνία ανάκλασης.","Στο νερό και στο γυαλί το φως διαθλάται και λυγίζει. Το πρίσμα το χωρίζει στα χρώματά του."]}].forEach((N,i)=>mkNpc(N,i))}
 else if(SP){[{x:-26,z:-2.5,m:"astronautA",name:"Νόα",lines:["Καλώς ήρθες στον σταθμό! Εδώ μαθαίνουμε για ταλαντώσεις.","Η περίοδος Τ είναι ο χρόνος μιας πλήρους ταλάντωσης και η συχνότητα είναι f = 1/T, σε Hz."]},{x:26,z:-2.5,m:"astronautB",name:"Ορέστης",lines:["Στο διάστημα ο ήχος δεν ταξιδεύει, γιατί δεν υπάρχει αέρας. Το φως όμως ταξιδεύει.","Στα κύματα ισχύει v = λ·f: ταχύτητα = μήκος κύματος · συχνότητα."]}].forEach((N,i)=>mkNpc(N,i))}
 /* πύραυλος: χτίζεται όσο ανάβουν τα σπίτια */
 const PAD=SP?[0,-900]:[48,-60],RS=5;add(new T.CylinderGeometry(10,11,.5,28),M(0x3a4150,.8),PAD[0],.25,PAD[1]);add(new T.CylinderGeometry(7,7,.55,28),M(0x2a303c,.9),PAD[0],.27,PAD[1]);solids.push([PAD[0],PAD[1],6.5]);
 const flood=new T.PointLight(0xdfe9ff,900,60,1.4);flood.position.set(PAD[0],16,PAD[1]+16);if(!SP)sc.add(flood);const rg=new T.Group();rg.position.set(PAD[0],.5,PAD[1]);sc.add(rg);
 const ghostM=new T.MeshBasicMaterial({color:0x4de3ff,transparent:true,opacity:.2,depthWrite:false,fog:false});
 const STG=[[["rocket_baseA",0],["rocket_finsA",0]],[["rocket_fuelA",1.6]],[["rocket_sidesA",2.1]],[["rocket_topA",3.1]]],stages=STG.map(()=>({real:new T.Group(),ghost:new T.Group()}));
 const flame=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));flame.scale.set(18,26,1);flame.position.set(0,-2,0);rg.add(flame);
 STG.forEach((parts,i)=>{rg.add(stages[i].real,stages[i].ghost);if(!SP)parts.forEach(([n,y])=>kload("space/"+n).then(o=>{const a=T.clone(o),b=T.clone(o);[a,b].forEach(m=>{m.scale.setScalar(RS);m.position.set(-2*RS,y*RS,-1.5*RS)});b.traverse(m=>{if(m.isMesh)m.material=ghostM});stages[i].real.add(a);stages[i].ghost.add(b)}))});
 const frac=()=>{const c=get();let n=0,t=0;houses.forEach(H=>{if(H.hasP){t++;if(c.lit[H.id])n++}});return t?n/t:0};
 const built=()=>{const c=get();return c.launched?0:Math.floor(frac()*4+1e-6)};
 const rk=()=>{const c=get(),b=built();stages.forEach((s2,i)=>{s2.real.visible=!c.launched&&i<b;s2.ghost.visible=!c.launched&&i>=b});rg.visible=!c.launched||!!C&&!!C.launching};
 const setLit=(H,on,anim)=>{H.lit=on;H.mats.win.emissive.set(on?0xffc255:0x000000);H.mats.win.emissiveIntensity=on?.9:0;H.mats.bulb.emissive.set(on?0xffe9a0:0x000000);H.mats.bulb.emissiveIntensity=on?2.4:0;H.gl.material.opacity=on?.9:0;H.wg.material.opacity=on?.55:0;H.led.material.color.set(on?0x4dff88:0xff4f4f);(H.bm||[]).forEach(m=>{m.color.set(on?0xffffff:0x707c96);m.emissive.set(on?0xffa850:0x000000)})};
 const refresh=()=>{const c=get();let n=0,tot=0;houses.forEach(H=>{const on=!!c.lit[H.id];setLit(H,on);if(H.hasP){tot++;if(on)n++}});
  const f=tot?n/tot:0;hemi.intensity=SP?.3+.6*f:.8+.9*f;moon.intensity=SP?.25+.4*f:.55+.5*f;const col=new T.Color(BG0).lerp(new T.Color(BG1),f*.8);sc.background=col;sc.fog.color=col;
  if(!SP){gens.forEach(G=>{const on=gOn(c,G.w);G.body.emissive.set(on?0x7a5a10:0);G.led.material.color.set(on?0x4dff88:0xff4f4f);G.bcn.material.color.set(on?0x4dff88:0xff4f4f);G.glow.material.opacity=on?.9:.4});lamps.forEach(l=>{const on=gOn(c,l.w);l.bulb.emissive.set(on?0xffe9a0:0);l.bulb.emissiveIntensity=on?2.4:0;l.gl.material.opacity=on?.85:0});zones.forEach(z=>{const o=isOpen(c,z.w);z.m.visible=!o;z.b.forEach(b=>b.visible=!o)})}
  rk();root.querySelector("#ctx").textContent=n+"/"+tot;root.querySelector("#cpb").style.width=(f*100)+"%"};
 refresh();
 /* ρομπότ */
 const pl={x:SP?0:-62,z:2,y:0,vy:0,jc:0,vx:0,vz:0,ry:0};let jreq=false;let bot=null;
 const fl=new T.PointLight(0xfff0c0,70,26,1.6);fl.position.set(0,3.5,1.5);
 RB3.robot("volt",carC()).then(r=>{if(!C||C.root!==root)return;bot=r;r.obj.scale.setScalar(.36);r.obj.rotation.y=pl.ry;sc.add(r.obj);r.obj.add(fl);fl.position.set(0,9,5);const l=root.querySelector("#cld");if(l)l.remove()}).catch(()=>{const l=root.querySelector("#cld");if(l)l.textContent="Δεν φόρτωσε ο Βολτ."});
 /* έλεγχος */
 const key={},jy={x:0,y:0},base=root.querySelector("#cjy"),knob=root.querySelector("#ckn");
 const kd=e=>{key[e.key.toLowerCase()]=1},ku=e=>{delete key[e.key.toLowerCase()]};addEventListener("keydown",kd);addEventListener("keyup",ku);
 let jid=null;const jmove=e=>{const r=base.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const L=Math.hypot(dx,dy),mx=r.width/2;if(L>mx){dx=dx/L*mx;dy=dy/L*mx}jy.x=dx/mx;jy.y=dy/mx;knob.style.transform=`translate(${dx}px,${dy}px)`};
 base.onpointerdown=e=>{jid=e.pointerId;try{base.setPointerCapture(jid)}catch(_){}jmove(e)};base.onpointermove=e=>{if(e.pointerId===jid)jmove(e)};
 const jend=e=>{if(e.pointerId===jid){jid=null;jy.x=jy.y=0;knob.style.transform=""}};base.onpointerup=jend;base.onpointercancel=jend;
 /* αλληλεπίδραση */
 let near=null;const cac=root.querySelector("#cac"),cgo=root.querySelector("#cgo"),chn=root.querySelector("#chn");
 root.querySelector("#cbk").onclick=()=>{snd("tap",.5);cityClose();home()};
 root.querySelector("#ckit").onclick=()=>{snd("tap",.5);kitSheet()};
 {const tb=document.createElement("button");tb.id="ctr";tb.style.cssText="position:absolute;left:12px;top:calc(env(safe-area-inset-top,0px) + 74px);z-index:4;background:#0e403ccc;border:1.5px solid var(--line);color:var(--text);font:inherit;font-weight:700;border-radius:14px;padding:8px 11px;font-size:14px;display:none";tb.textContent=LT?"🛰️ Σταθμός":SP?"🌍 Πόλη":"🛰️ Διάστημα";
  tb.onclick=()=>{snd("tap",.5);trv(LT?"space":SP?undefined:"space")};root.appendChild(tb);trb=tb;
  if(SP&&!LT){const lb=document.createElement("button");lb.id="ctl";lb.style.cssText=tb.style.cssText.replace("74px","128px");lb.textContent="🔦 Πόλη του Φωτός";lb.onclick=()=>{snd("tap",.5);trv("light")};root.appendChild(lb);tlb=lb}}
 {const eb=document.createElement("button");eb.id="cem";eb.textContent="😀";eb.style.cssText="position:absolute;right:68px;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);z-index:4;width:54px;height:54px;font-size:26px;touch-action:manipulation";
  const pn=document.createElement("div");pn.style.cssText="position:absolute;right:68px;bottom:calc(env(safe-area-inset-bottom,0px) + 66px);z-index:5;display:none;gap:6px";
  [["👋","Wave",2000],["💃","Dance",3600],["👍","ThumbsUp",2000]].forEach(([ic,n,ms])=>{const b=document.createElement("button");b.className="cemb";b.textContent=ic;b.style.cssText="width:56px;height:56px;font-size:24px";b.onclick=()=>{pn.style.display="none";if(bot&&pl.y===0){C.sit=false;C.em={until:performance.now()+ms};bot.play(n,true);snd("usel",.45,1.2)}};pn.appendChild(b)});
  const db=document.createElement("button");db.id="cdm";db.className="cemb";db.textContent="⬇️";db.style.cssText="position:absolute;right:128px;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);z-index:4;width:54px;height:54px;font-size:26px;display:none;touch-action:manipulation";db.onclick=()=>{snd("tap",.4);C.rd=false;if(C.sbp){C.sbp.visible=true;C.sbp.position.set(pl.x+1.5,0,pl.z+1.5);const bd=benches.find(x=>x.sb);if(bd){bd.x=pl.x+1.5;bd.z=pl.z+1.5}}toast("Ο Βολτ κατέβηκε από το skateboard.")};root.appendChild(db);cdm=db;fd=document.createElement("div");fd.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:6";root.appendChild(fd);cdn=document.createElement("div");cdn.style.cssText="position:absolute;left:0;right:0;top:30%;text-align:center;font:900 72px system-ui;color:#fff;text-shadow:0 4px 0 #000a,0 0 24px #ff8a3c;pointer-events:none;z-index:7";root.appendChild(cdn);arrK=window.__pimArr||0;arrT=arrK?0:-1;window.__pimArr=0;if(arrT===0){fd.style.opacity=1;if(arrK===1)setTimeout(()=>{pl.y=28;pl.vy=0},0)}
  eb.onclick=()=>{snd("tap",.4);pn.style.display=pn.style.display==="flex"?"none":"flex"};root.appendChild(eb);root.appendChild(pn)}
 {const jb=document.createElement("button");jb.id="cjp";jb.textContent="⤒";jb.setAttribute("aria-label","Άλμα");jb.style.cssText="position:absolute;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);z-index:4;width:54px;height:54px;font-size:28px;font-weight:900;color:#fff;touch-action:manipulation";jb.onpointerdown=e=>{e.preventDefault();jreq=true};root.appendChild(jb)}
 {const mb=document.createElement("button");mb.id="cmu";mb.textContent=SMUTE?"🔇":"🔊";mb.style.cssText="position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:4;background:#0e403ccc;border:1.5px solid var(--line);color:var(--text);font:inherit;border-radius:14px;padding:8px 11px;font-size:16px";mb.onclick=()=>{SMUTE=!SMUTE;try{localStorage.setItem("pimMute",SMUTE?"1":"0")}catch(e){}mb.textContent=SMUTE?"🔇":"🔊";if(AMB)AMB.m.gain.value=SMUTE?0:1;snd("utog",.5)};root.appendChild(mb)}
 {const cl=v=>Math.max(.45,Math.min(1.7,v));let pd=0;const tt=e=>[...e.touches].filter(t=>t.target===cv);const dist=e=>{const t=tt(e);return t.length===2?Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY):0};
  root.addEventListener("touchstart",e=>{pd=dist(e)},{passive:true});root.addEventListener("touchmove",e=>{const d=dist(e);if(d&&pd){C.zm=cl((C.zm||1)*pd/d);pd=d}},{passive:true});root.addEventListener("touchend",()=>{pd=0},{passive:true});root.addEventListener("wheel",e=>{C.zm=cl((C.zm||1)*(1+Math.sign(e.deltaY)*.08))},{passive:true})}
 root.addEventListener("pointerdown",()=>{try{if(!AMB)AMB=mkAmb(SP);else if(AMB.AC.state==="suspended")AMB.AC.resume()}catch(e){}},true);
 cgo.onclick=()=>{snd("tap",.5);if(near&&near.pad){if(near.travel){trv("space");return}if(near.ok&&!C.launching){C.launching={t:0};if(bot)bot.obj.visible=false;snd("boom",.8);setTimeout(()=>snd("launch",.8),900);C.nk=null;cac.style.display="none"}return}if(near&&near.ok){if(near.H.sb){C.rd=true;C.sit=false;snd("usel",.5,1.4);if(C.sbp)C.sbp.visible=false;toast("🛹 Ο Βολτ ανέβηκε στο skateboard!")}else if(near.H.bench){const B=near.H;pl.x=B.x;pl.z=B.z;pl.ry=B.ry;pl.y=0;pl.vy=0;C.sit=true;C.nk=null;snd("usel",.4)}else if(near.H.npc)talk(near.H);else mission(near.H)}};
 /* χάρτης πάνω: ξεκλειδώνεται σιγά σιγά */
const mp=root.querySelector("#cmap");mp.width=220;mp.height=220;
 const SHORT={lg1:"Κεφ.6 Διάδοση",lg2:"Κεφ.7 Ανάκλαση",lg3:"Κεφ.8 Διάθλαση",bol:"Κεφ.1 Φορτίο",okk:"Κεφ.2 Ρεύμα",krou:"Κεφ.2 Ωμ",aer:"Κεφ.3 Ισχύς",thm:"Κεφ.4 Ταλαντώσεις",fld:"Κεφ.5 Κύματα"};
 const mimg=n=>{let m=MI[n];if(!m){m=MI[n]=new Image();m.onload=()=>{if(MAPCB)MAPCB()};m.src="city/map/"+n}return m.complete&&m.naturalWidth?m:null};
 const drawMapTo=(cv,big,noPl)=>{const x=cv.getContext("2d"),W=cv.width,Hh=cv.height,c=get(),zr=SP?[-66,2]:[-66,66],X=v=>(v+110)/220*W,Z=v=>(v-zr[0])/(zr[1]-zr[0])*Hh,k=big?1.35:1;
  x.clearRect(0,0,W,Hh);x.fillStyle=big?"#d9bf8c":"#08182a";x.fillRect(0,0,W,Hh);const PI=big?mimg("parch.jpg"):null;if(PI)x.drawImage(PI,0,0,W,Hh);
  if(!SP){x.fillStyle=big?"#5f9bb5cc":"#2f7aa6";x.fillRect(0,Z(-36),W,Z(-28)-Z(-36));x.fillStyle=big?"#a98b5acc":"#3a4660";x.fillRect(0,Z(-3.5),W,Z(3.5)-Z(-3.5));[-32,32].forEach(v=>x.fillRect(X(v-3.5),0,X(v+3.5)-X(v-3.5),Hh));x.beginPath();x.arc(X(0),Z(0),Math.min(W,Hh)*.07,0,7);x.fill()}
  if(!SP){x.fillStyle=big?"#b79a62aa":"#3b3a2a";x.fillRect(X(-105),Z(-27),X(-35)-X(-105),Z(3)-Z(-27));x.fillStyle=big?"#6f9a5acc":"#2a4a34";x.fillRect(X(38),Z(12),X(100)-X(38),Z(56)-Z(12));if(big&&mimg("lake.png")){const L=mimg("lake.png"),lw=Math.min(W,Hh)*.2;x.drawImage(L,X(70)-lw/2,Z(34)-lw/4,lw,lw/2)}else{x.fillStyle="#2f7aa6";x.beginPath();x.arc(X(70),Z(34),Math.min(W,Hh)*.045,0,7);x.fill()}if(big&&mimg("treePines.png")){const T2=mimg("treePines.png"),ts=46*k;[[48,16],[92,18],[52,50],[90,50],[96,34],[44,32]].forEach(([tx,tz])=>x.drawImage(T2,X(tx)-ts/2,Z(tz)-ts/2,ts,ts))}x.fillStyle="#1b2a40";
   x.fillStyle=big?"#8a6d44bb":"#1b2a40";for(let bx=-110;bx<=100;bx+=15.5){x.fillRect(X(bx)-9,Z(-64),18,Z(-57)-Z(-64));x.fillRect(X(bx)-9,Z(58),18,Z(65)-Z(58))}
   x.fillStyle=big?"#a98b5acc":"#3a4660";x.fillRect(X(-105),Z(-3.2),X(-35)-X(-105),Z(3.2)-Z(-3.2))}
  x.textAlign="center";x.textBaseline="middle";
  D2.forEach(d=>{const top=d[4]<0,s2=stars(d[0]),open=(SP||!LATER[d[0]])&&(s2>0||houses.some(H=>H.w===d[0]&&c.lit[H.id])),x0=X(d[3]-(SP?33:29)),x1=X(d[3]+(SP?33:29)),z0=top?Z(SP?-62:-50):Z(6),z1=top?Z(-6):Z(62);
   x.fillStyle=big?(open?d[2]+"30":"#3a2a1a40"):open?d[2]+"2e":"#0b1320bb";x.fillRect(x0,z0,x1-x0,z1-z0);x.lineWidth=3;x.strokeStyle=big?(open?"#5a3a1a":"#8a7050"):open?d[2]:"#26354d";x.strokeRect(x0,z0,x1-x0,z1-z0);
   x.fillStyle=big?(open?"#3b2412":"#7a6445"):open?"#fff":"#6d7d99";x.font="700 "+Math.round(25*k)+"px system-ui,Arial";if(big)x.fillText(SHORT[d[0]]||d[1],(x0+x1)/2,top?z0+18*k:z1-18*k);
   if(!open){x.font=Math.round(44*k)+"px system-ui";x.fillText(LATER[d[0]]&&!SP?"🚧":"🔒",(x0+x1)/2,(z0+z1)/2)}
   else houses.filter(H=>H.w===d[0]).forEach(H=>{const hx=X(H.g.position.x),hz=Z(H.g.position.z),on=c.lit[H.id],un=s2>=H.k+1;if(big&&mimg("house.png")){const HN=["house.png","houseChimney.png","houseTall.png"][H.k%3],HI=mimg(HN)||mimg("house.png"),hs=34*k;if(on){x.shadowColor="#ffd23a";x.shadowBlur=22;x.fillStyle="#ffe27acc";x.beginPath();x.arc(hx,hz,15*k,0,7);x.fill();x.shadowBlur=0}else if(un){x.fillStyle="#fff8";x.beginPath();x.arc(hx,hz,15*k,0,7);x.fill()}x.globalAlpha=on||un?1:.4;x.drawImage(HI,hx-hs/2,hz-hs/2,hs,hs);x.globalAlpha=1;return}x.beginPath();x.arc(hx,hz,13*k,0,7);
    if(on){x.shadowColor="#ffe27a";x.shadowBlur=16;x.fillStyle="#ffe27a";x.fill();x.shadowBlur=0}else if(un){x.fillStyle="#0b1320";x.fill();x.lineWidth=4;x.strokeStyle="#fff";x.stroke()}else{x.fillStyle="#34425c";x.fill()}})});
  if(!SP&&big){x.font=Math.round(15*k)+"px system-ui";x.fillStyle=big?"#2a4a20":"#7fe9a8";x.textAlign="center";x.fillText("Πάρκο",X(70),Z(47));x.fillStyle=big?"#4a2e10":"#ffe27a";x.fillText("🏡 Χωριό",X(-70),Z(.8));x.fillStyle=big?"#2a4a20":"#b6ff5a";x.fillText("🏙️ Ηλεκτρούπολη",X(-5),Z(.8));x.fillStyle="#7fe9a8";x.fillStyle=big?"#1a4560":"#9fd0ee";x.fillText("ποτάμι",X(-92),Z(-32));
   gens.forEach(G=>{const on=gOn(c,G.w),gx=X(G.gx),gz=Z(G.gz);x.beginPath();x.arc(gx,gz,11*k,0,7);x.fillStyle=on?"#ffe27a":"#1b2a40";x.fill();x.lineWidth=3;x.strokeStyle=on?"#fff":"#ff8fc4";x.stroke();x.font=Math.round(14*k)+"px system-ui";x.fillStyle=on?"#2a2000":"#ff8fc4";x.fillText("⚡",gx,gz+1)});
   let nxt=true;[["okk",-34.6,30,-75,3.5],["krou",30,105,-75,3.5],["aer",-105,105,3.5,75]].forEach(([w,xa,xb,za,zb])=>{if(isOpen(c,w))return;const al=nxt?.55:.9;nxt=false;const fx0=X(xa),fy0=Z(Math.max(za,-66)),fw=X(xb)-fx0,fh=Z(Math.min(zb,66))-fy0;x.fillStyle=big?"rgba(90,64,34,"+(al*.75)+")":"rgba(6,16,30,"+al+")";x.fillRect(fx0,fy0,fw,fh);let sd=w.length*13+5;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let q=0;q<26;q++){const cx=fx0+rr()*fw,cy=fy0+rr()*fh,rad=(26+rr()*46)*k,gr=x.createRadialGradient(cx,cy,0,cx,cy,rad);gr.addColorStop(0,"rgba(120,150,190,"+(al*.28)+")");gr.addColorStop(1,"rgba(120,150,190,0)");x.fillStyle=gr;x.fillRect(cx-rad,cy-rad,rad*2,rad*2)}x.font="700 "+Math.round(30*k)+"px system-ui";x.fillStyle=big?"rgba(240,225,190,.85)":"rgba(210,225,245,"+(al>.7?.35:.8)+")";x.fillText("?",fx0+fw/2,fy0+fh/2)})}
  if(!SP&&c.rq&&!c.rq.done){RPOS.forEach(([px,pz],i)=>{if(c.rq.got[i])return;x.font=Math.round(26*k)+"px system-ui";x.fillText("🔩",X(px),Z(pz))})}
  if(!SP){x.font=Math.round(40*k)+"px system-ui";x.fillText(c.launched?"✨":"🚀",X(PAD[0]),Z(PAD[1]));}
  if(big&&mimg("compass.png")){const CI=mimg("compass.png"),cs=70*k;x.drawImage(CI,W-cs-14,Hh-cs-12,cs,cs)}
  if(noPl)return;const px=X(pl.x),pz=Z(pl.z);x.save();x.translate(px,pz);x.rotate(-(pl.ry||0)+Math.PI);x.beginPath();x.moveTo(0,-17*k);x.lineTo(12*k,12*k);x.lineTo(0,6*k);x.lineTo(-12*k,12*k);x.closePath();x.fillStyle="#ff5ca8";x.fill();x.lineWidth=3;x.strokeStyle="#fff";x.stroke();x.restore()};
 let bigc=null,mdirty=true;const mcv=document.createElement("canvas"),MZ=SP?[-66,2]:[-66,66];

 let PN=get().pin||null,bigG=null,pinm=null;const WID=LT?"light":SP?"space":"city";
 const drawInk=cv=>{const x=cv.getContext("2d"),W=cv.width,Hh=cv.height,c=get(),zr=SP?[-66,2]:[-66,66],asp=220/(zr[1]-zr[0]),sw=Math.min(W*.96,Hh*.84*asp),sh=sw/asp,ox=(W-sw)/2,oz=(Hh-sh)/2+Hh*.03,X=v=>ox+(v+110)/220*sw,Z=v=>oz+(v-zr[0])/(zr[1]-zr[0])*sh,k=sw/650,INK="#3b2412",RED="#8b1a1a";bigG={ox,oz,sw,sh,zr,W,Hh};
  x.setLineDash([]);x.filter="none";x.globalAlpha=1;x.fillStyle="#d9bf8c";x.fillRect(0,0,W,Hh);const PI=mimg("parch.jpg");if(PI){const s0=Math.max(W/PI.naturalWidth,Hh/PI.naturalHeight);x.drawImage(PI,(W-PI.naturalWidth*s0)/2,(Hh-PI.naturalHeight*s0)/2,PI.naturalWidth*s0,PI.naturalHeight*s0)}
  x.strokeStyle=INK;x.fillStyle=INK;x.lineWidth=2.2*k;x.lineCap="round";x.textAlign="center";x.textBaseline="middle";
  const ln=(a,b,c2,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke()},rect=(a,b,w,h)=>x.strokeRect(a,b,w,h),emo=(t,px,pz,sz)=>{x.save();x.filter="grayscale(1) sepia(.7) contrast(1.3)";x.font=Math.round(sz)+"px system-ui";x.fillText(t,px,pz);x.restore()},wave=(zz)=>{x.beginPath();for(let xx=ox;xx<=ox+sw;xx+=6*k){const yy=Z(zz)+Math.sin((xx-ox)/(9*k))*2.5*k;xx===ox?x.moveTo(xx,yy):x.lineTo(xx,yy)}x.stroke()};
  const hatch=(a,b,w,h,al)=>{x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.globalAlpha=al;x.lineWidth=1.4*k;for(let q=-h;q<w;q+=9*k)ln(a+q,b+h,a+q+h,b);x.restore()};
  if(!SP){
   x.fillStyle="rgba(80,55,25,.10)";x.fillRect(ox,Z(-3.5),sw,Z(3.5)-Z(-3.5));[-32,32].forEach(v=>x.fillRect(X(v-3.5),oz,X(v+3.5)-X(v-3.5),sh));
   x.setLineDash([10*k,7*k]);[-3.5,3.5].forEach(v=>ln(ox,Z(v),ox+sw,Z(v)));[-32,32].forEach(v=>[-3.5,3.5].forEach(d=>ln(X(v+d),oz,X(v+d),oz+sh)));x.setLineDash([]);
   x.beginPath();x.arc(X(0),Z(0),sw*.045,0,7);x.stroke();
   wave(-36);wave(-28);x.font="italic "+Math.round(15*k)+"px Georgia,serif";x.fillStyle=INK;x.fillText("~ ποτάμι ~",X(-92),Z(-32));
   x.setLineDash([6*k,5*k]);rect(X(-105),Z(-27),X(-35)-X(-105),Z(3)-Z(-27));rect(X(38),Z(12),X(100)-X(38),Z(56)-Z(12));x.setLineDash([]);
   if(mimg("lake.png")){const L=mimg("lake.png"),lw=sw*.2;x.drawImage(L,X(70)-lw/2,Z(34)-lw/4,lw,lw/2)}
   if(mimg("treePines.png")){const T2=mimg("treePines.png"),ts=46*k;[[48,16],[92,18],[52,50],[90,50],[96,34],[44,32],[60,20],[80,48]].forEach(([tx,tz])=>x.drawImage(T2,X(tx)-ts/2,Z(tz)-ts/2,ts,ts))}
   x.lineWidth=1.6*k;for(let bx=-110;bx<=100;bx+=15.5){rect(X(bx)-9*k,Z(-64),18*k,Z(-57)-Z(-64));rect(X(bx)-9*k,Z(58),18*k,Z(65)-Z(58))}x.lineWidth=2.2*k}
  D2.forEach(d=>{const top=d[4]<0,s2=stars(d[0]),open=(SP||!LATER[d[0]])&&(s2>0||houses.some(H=>H.w===d[0]&&c.lit[H.id])),x0=X(d[3]-(SP?33:29)),x1=X(d[3]+(SP?33:29)),z0=top?Z(SP?-62:-50):Z(6),z1=top?Z(-6):Z(62);
   x.lineWidth=(open?3:2)*k;x.globalAlpha=open?1:.6;rect(x0,z0,x1-x0,z1-z0);x.globalAlpha=1;if(!open)hatch(x0,z0,x1-x0,z1-z0,.22);
   x.fillStyle=open?INK:"#7a6445";x.font="700 "+Math.round(21*k)+"px Georgia,serif";x.fillText(SHORT[d[0]]||d[1],(x0+x1)/2,top?z0+17*k:z1-17*k);x.fillStyle=INK;
   if(!open)emo(LATER[d[0]]&&!SP?"🚧":"🔒",(x0+x1)/2,(z0+z1)/2,40*k);
   else houses.filter(H=>H.w===d[0]).forEach(H=>{const hx=X(H.g.position.x),hz=Z(H.g.position.z),on=c.lit[H.id],un=s2>=H.k+1,HI=mimg(["house.png","houseChimney.png","houseTall.png"][H.k%3])||mimg("house.png"),hs=36*k;if(!HI)return;x.globalAlpha=on||un?1:.35;x.drawImage(HI,hx-hs/2,hz-hs/2,hs,hs);x.globalAlpha=1;if(on){x.lineWidth=2*k;for(let q=0;q<8;q++){const a=q/8*6.283+.4;ln(hx+Math.cos(a)*hs*.62,hz+Math.sin(a)*hs*.62,hx+Math.cos(a)*hs*.86,hz+Math.sin(a)*hs*.86)}}})});
  if(!SP){gens.forEach(G=>{const on=gOn(c,G.w),gx=X(G.gx),gz=Z(G.gz);x.beginPath();x.arc(gx,gz,12*k,0,7);x.fillStyle=on?INK:"#e8d6a8";x.fill();x.lineWidth=2.2*k;x.stroke();emo("⚡",gx,gz+1,15*k)});
   let nxt=true;[["okk",-34.6,30,-75,3.5],["krou",30,105,-75,3.5],["aer",-105,105,3.5,75]].forEach(([w,xa,xb,za,zb])=>{if(isOpen(c,w))return;const fx0=X(xa),fy0=Z(Math.max(za,-66)),fw=X(xb)-fx0,fh=Z(Math.min(zb,66))-fy0;x.fillStyle="rgba(70,48,22,"+(nxt?.18:.4)+")";x.fillRect(fx0,fy0,fw,fh);nxt=false;x.fillStyle=INK;x.font="700 "+Math.round(34*k)+"px Georgia,serif";x.globalAlpha=.55;x.fillText("?",fx0+fw/2,fy0+fh/2);x.globalAlpha=1});
   x.fillStyle=INK;x.font="italic "+Math.round(15*k)+"px Georgia,serif";x.fillText("Πάρκο",X(70),Z(47));x.fillText("🏡 Χωριό".replace("🏡 ",""),X(-70),Z(.8));x.fillText("Ηλεκτρούπολη",X(-5),Z(.8));
   if(c.rq&&!c.rq.done)RPOS.forEach(([px,pz],i)=>{if(!c.rq.got[i])emo("🔩",X(px),Z(pz),28*k)});emo(c.launched?"✨":"🚀",X(PAD[0]),Z(PAD[1]),38*k)}
  if(mimg("compass.png")){const CI=mimg("compass.png"),cs=78*k;x.drawImage(CI,W-cs-18,Hh-cs-14,cs,cs)}
  const P=X(pl.x),Q=Z(pl.z);
  if(PN&&PN.w===WID){const qx=X(PN.x),qz=Z(PN.z);x.save();x.setLineDash([7*k,6*k]);x.strokeStyle=RED;x.lineWidth=2.4*k;ln(P,Q,qx,qz);x.restore();x.fillStyle=RED;x.beginPath();x.moveTo(qx,qz);x.lineTo(qx-8*k,qz-20*k);x.lineTo(qx+8*k,qz-20*k);x.closePath();x.fill();x.beginPath();x.arc(qx,qz-26*k,11*k,0,7);x.fill();x.fillStyle="#f3e4bf";x.beginPath();x.arc(qx,qz-26*k,4*k,0,7);x.fill()}
  x.save();x.translate(P,Q);x.rotate(-(pl.ry||0)+Math.PI);x.beginPath();x.moveTo(0,-19*k);x.lineTo(13*k,13*k);x.lineTo(0,7*k);x.lineTo(-13*k,13*k);x.closePath();x.fillStyle=INK;x.fill();x.lineWidth=2.4*k;x.strokeStyle="#f3e4bf";x.stroke();x.restore()};
 const setPin=p=>{PN=p;const c=get();if(p)c.pin=p;else delete c.pin;put(c);mdirty=true;if(pinm)pinm.visible=!!(p&&p.w===WID),p&&pinm&&pinm.position.set(p.x,30,p.z)};

 {const pd=document.createElement("div");pd.id="cpn";pd.style.cssText="position:absolute;left:calc(50% + 66px);top:calc(env(safe-area-inset-top,0px) + 30px);z-index:3;display:none;background:#0e403ccc;border:1.5px solid #8b1a1a;border-radius:14px;padding:4px 10px;color:#fff;font-weight:800;font-size:13px;text-align:center;pointer-events:none";pd.innerHTML='<div id="cpa" style="font-size:20px;line-height:1;color:#ff8f8f">▲</div><div id="cpd"></div>';root.appendChild(pd);
  pinm=add(new T.CylinderGeometry(.35,.35,60,8),new T.MeshBasicMaterial({color:0xff4d4d,transparent:true,opacity:.4,fog:false,depthWrite:false}),0,30,0);pinm.visible=!!(PN&&PN.w===WID);if(PN)pinm.position.set(PN.x,30,PN.z)}
 const drawMini=()=>{if(mdirty){mcv.width=880;mcv.height=Math.round(880*(MZ[1]-MZ[0])/220);drawMapTo(mcv,false,true);mdirty=false}
  const x=mp.getContext("2d"),D=mp.width,half=58*4;x.clearRect(0,0,D,D);x.save();x.beginPath();x.arc(D/2,D/2,D/2-3,0,7);x.clip();x.fillStyle="#08182a";x.fillRect(0,0,D,D);
  const sx=(pl.x+110)/220*mcv.width,sy=(pl.z-MZ[0])/(MZ[1]-MZ[0])*mcv.height;x.drawImage(mcv,sx-half,sy-half,half*2,half*2,0,0,D,D);x.restore();
  x.lineWidth=6;x.strokeStyle="#ffffffd9";x.beginPath();x.arc(D/2,D/2,D/2-3,0,7);x.stroke();
  x.save();x.translate(D/2,D/2);x.rotate(-(pl.ry||0)+Math.PI);x.beginPath();x.moveTo(0,-17);x.lineTo(12,12);x.lineTo(0,6);x.lineTo(-12,12);x.closePath();x.fillStyle="#ff5ca8";x.fill();x.lineWidth=3;x.strokeStyle="#fff";x.stroke();x.restore()};
 const drawMap=()=>{drawMini();if(bigc&&bigc.isConnected)drawInk(bigc)};MAPCB=()=>{if(bigc&&bigc.isConnected)drawInk(bigc)};
 mp.style.pointerEvents="auto";mp.onclick=()=>{if(root.querySelector("#cbig"))return;const o=document.createElement("div");o.id="cbig";o.style.cssText="position:absolute;inset:0;z-index:8;background:#d9bf8c;touch-action:none";
  o.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div style="position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);text-align:center;color:#3b2412;font:700 12px Georgia,serif;pointer-events:none">Πάτα στον χάρτη για να βάλεις 📍 πινέζα &nbsp;·&nbsp; Χάρτης: Kenney.nl (CC0)</div><button id="cbx" style="position:absolute;right:10px;top:calc(env(safe-area-inset-top,0px) + 8px);background:#3b2412;border:0;color:#f3e4bf;font:700 15px Georgia,serif;border-radius:10px;padding:8px 16px">✕ Κλείσιμο</button><button id="cbp" style="position:absolute;left:10px;top:calc(env(safe-area-inset-top,0px) + 8px);background:#8b1a1a;border:0;color:#f3e4bf;font:700 14px Georgia,serif;border-radius:10px;padding:8px 14px;display:none">🗑️ Σβήσε πινέζα</button>';
  root.appendChild(o);bigc=o.querySelector("canvas");const dpr=Math.min(2,devicePixelRatio||1),bw=Math.min(1800,Math.round(innerWidth*dpr));bigc.width=bw;bigc.height=Math.round(bw*innerHeight/innerWidth);
  const bp=o.querySelector("#cbp"),sync=()=>{bp.style.display=PN&&PN.w===WID?"block":"none";drawInk(bigc)};sync();
  o.querySelector("#cbx").onclick=()=>{o.remove();bigc=null};bp.onclick=()=>{setPin(null);sync()};
  bigc.onclick=e=>{const r=bigc.getBoundingClientRect(),cx=(e.clientX-r.left)/r.width*bigc.width,cz=(e.clientY-r.top)/r.height*bigc.height,G=bigG;let wx=(cx-G.ox)/G.sw*220-110,wz=(cz-G.oz)/G.sh*(G.zr[1]-G.zr[0])+G.zr[0];wx=Math.max(-104,Math.min(104,wx));wz=Math.max(G.zr[0]+2,Math.min(G.zr[1]-2,wz));if(PN&&PN.w===WID&&Math.hypot(PN.x-wx,PN.z-wz)<7){setPin(null)}else{setPin({w:WID,x:Math.round(wx),z:Math.round(wz)});snd("uok",.5)}sync()}};
 let mfc=0;
 /* οριζόντιος προσανατολισμός */
 const rt=root.querySelector("#crt");
 try{const o=screen.orientation;(root.requestFullscreen?root.requestFullscreen():Promise.reject()).catch(()=>{}).then(()=>o&&o.lock&&o.lock("landscape")).catch(()=>{})}catch(e){}
 /* βρόχος */
 const ck=new T.Clock();let sx=0,sz=0;
 function frame(){if(!C||C.root!==root)return;requestAnimationFrame(frame);
  const w=root.clientWidth,h=root.clientHeight;if(cv.width!==Math.round(w*R.getPixelRatio())||cv.height!==Math.round(h*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  const dt=Math.min(ck.getDelta(),.05);let ix=jy.x,iz=jy.y;if(key.a||key.arrowleft)ix-=1;if(key.d||key.arrowright)ix+=1;if(key.w||key.arrowup)iz-=1;if(key.s||key.arrowdown)iz+=1;
  if(key[" "]){jreq=true;delete key[" "]}const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}const busy=!!document.getElementById("cm");const sp=busy?0:(L>.12?1:0);
  const run=Math.min(1,L);const SPD=C.rd?13:8.5;pl.vx=ix*SPD*sp;pl.vz=iz*SPD*sp;
  if(sp){pl.x+=pl.vx*dt;pl.z+=pl.vz*dt;const a=Math.atan2(ix,iz);let d=a-pl.ry;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;pl.ry+=d*Math.min(1,dt*12)}
  if(!C.sit)solids.forEach(s=>{if(s[3]&&(pl.y>s[3]||C.rd&&s[2]<=3.3))return;const dx=pl.x-s[0],dz=pl.z-s[1],d=Math.hypot(dx,dz),r=s[2]+.9;if(d<r&&d>0){pl.x=s[0]+dx/d*r;pl.z=s[1]+dz/d*r}});
  if(!SP&&Math.abs(pl.z+32)<3.7&&Math.abs(Math.abs(pl.x)-32)>4){pl.z=pl.z<-32?-35.7:-28.3}
  if(!SP){const c3=get();let hit=0;if(!isOpen(c3,"okk")){if(pl.x>-35){pl.x=-35;hit=1}}else if(!isOpen(c3,"krou")){if(pl.x>29.5){pl.x=29.5;hit=1}}if(!isOpen(c3,"aer")&&pl.z>3){pl.z=3;hit=1}if(hit&&performance.now()-(C.bt||0)>3500){C.bt=performance.now();toast("🔒 Εκεί δεν έχει ρεύμα ακόμα. Ενεργοποίησε πρώτα τη γεννήτρια του δρόμου!")}}
  if(SP){pl.x=Math.max(LT?-100:-70,Math.min(LT?100:70,pl.x));pl.z=Math.max(-52,Math.min(7,pl.z))}else{pl.x=Math.max(-105,Math.min(105,pl.x));pl.z=Math.max(-75,Math.min(75,pl.z))}
  if(jreq&&!busy){if(pl.y<=(pl.gy||0)+.01){pl.vy=SP?7.6:9.6;pl.jc=1;C.sit=false;C.em=null;if(bot)bot.play("Jump",true);snd("usel",.45,1.5)}else if(pl.jc===1){pl.vy=SP?7:8.4;pl.jc=2;if(bot)bot.play("Jump",true);snd("usel",.45,1.9)}}jreq=false;pl.vy-=(SP?10:24)*dt;let gy=0;if(C.rd)solids.forEach(s=>{if(s[3]&&s[2]<=3.3){const d=Math.hypot(pl.x-s[0],pl.z-s[1]);if(d<s[2]){const hh=s[3]*Math.min(1,(s[2]-d)/(s[2]*.55));if(hh>gy)gy=hh}}});pl.gy=gy;pl.y=Math.max(gy,pl.y+pl.vy*dt);if(pl.y<=gy){pl.jc=0;if(pl.vy<0)pl.vy=0}
  if(bot){bot.obj.position.set(pl.x-(C.sit?Math.sin(pl.ry)*.12:0),pl.y+(C.sit?.42:0),pl.z-(C.sit?Math.cos(pl.ry)*.12:0));bot.obj.rotation.y=pl.ry+0;if(sp){C.sit=false;C.em=null}if(C.em&&performance.now()>C.em.until)C.em=null;if(pl.y<=(pl.gy||0)+.01&&!C.em){bot.play(C.sit?"Sitting":C.rd?"Idle":sp?(run>.8?"Running":"Walking"):"Idle")}bot.mx.update(dt)}
  sx+=(pl.x-sx)*Math.min(1,dt*5);sz+=(pl.z-sz)*Math.min(1,dt*5);const ls=w>h,ly=C.lk||0,kz=Math.max(0,Math.min(1,(36-Math.hypot(sx-PAD[0],sz-PAD[1]))/18));const zm=C.zm||1;cam.position.set(sx,(ls?15:19)*zm+ly*.35+kz*20,sz+((ls?17:22)*zm)+kz*14);cam.lookAt(sx,ly*.55+kz*17,sz-2);labs.forEach(l=>l.visible=false);
  if(C.tv){const V=C.tv;V.t+=dt;fd.style.opacity=Math.min(1,V.t/.9);if(cdn.textContent!=="🌌")cdn.textContent="🌌";if(V.t>1.1){window.__pimArr=2;const w=V.w;C.tv=null;cityClose();cityOpen(w);return}}if(arrT>=0){arrT+=dt;fd.style.opacity=Math.max(0,1-arrT/2.2);if(arrT>2.2){arrT=-1;fd.style.opacity=0}}if(C.launching){const L=C.launching;L.t+=dt;const cd=L.t<1.2?Math.ceil(3-L.t*2.5):0;const ct=cd>0?String(cd):L.t<1.9?"🚀":"";if(cdn.textContent!==ct)cdn.textContent=ct;if(L.t>4.6)fd.style.opacity=Math.min(1,(L.t-4.6)/1.8);const v=Math.max(0,L.t-1.2);rg.position.y=.5+v*v*9;flame.material.opacity=Math.min(1,L.t/.8);rg.rotation.y=Math.sin(L.t*40)*.01*Math.min(1,L.t);C.lk=rg.position.y;if(L.t>6.5){const c=get();c.launched=1;put(c);C.launching=null;window.__pimArr=1;C.lk=0;rg.position.y=.5;flame.material.opacity=0;rk();C.nk=null;cityClose();cityOpen("space");setTimeout(()=>{snd("field",.6);toast("🛰️ Καλώς ήρθες στον Διαστημικό Σταθμό!")},700);return}}
  {const pd=document.getElementById("cpn");if(pd){if(PN&&PN.w===WID){const dx=PN.x-pl.x,dz=PN.z-pl.z,dd=Math.hypot(dx,dz);if(dd<3.5){toast("📍 Έφτασες στην πινέζα!");setPin(null);pd.style.display="none"}else{pd.style.display="block";document.getElementById("cpa").style.transform="rotate("+Math.atan2(dx,-dz)+"rad)";document.getElementById("cpd").textContent=Math.round(dd)+" m"}}else if(pd.style.display!=="none")pd.style.display="none"}}
  {const cq=get().rq;RP.forEach(P=>{const vis=!!cq&&!cq.done&&!cq.got[P.i];if(P.g.visible!==vis)P.g.visible=vis;if(!vis)return;P.g.rotation.y+=dt*2.6;P.g.position.y=1.6+Math.sin(performance.now()/400+P.i)*.3;if(Math.hypot(pl.x-P.x,pl.z-P.z)<2.6&&pl.y<2.8){const c=get();c.rq.got[P.i]=1;put(c);P.g.visible=false;snd("uok",.7);const n=Object.keys(c.rq.got).length;toast("🔩 Εξάρτημα πυραύλου "+n+"/4"+(n>=4?" — γύρνα στον Στατικό!":""))}})}
  items.forEach(I=>{if(!I.g.visible)return;I.g.rotation.y+=dt*2.2;I.g.position.y=1.4+Math.sin(performance.now()/450+I.i)*.25;if(Math.hypot(pl.x-I.x,pl.z-I.z)<2.3&&pl.y<2.6){I.g.visible=false;const c=get();c.found=c.found||{};c.found[I.id]=1;const REW=["b3","b6","b9","r10","r20","r30","f10","f16","w","b4_5","r12","f6","f20","b12"],k=REW[(I.i*5+2)%REW.length];c.inv[k]=(c.inv[k]||0)+1;put(c);snd("uok",.6);toast("🎁 Βρήκες: "+NAMEOF(k)+" ("+Object.keys(c.found).length+"/"+items.length+")")}});
  skm.forEach(m=>m.update(dt));if(rboard){rboard.visible=!!C.rd;if(C.rd){rboard.position.set(pl.x,pl.y,pl.z);rboard.rotation.y=pl.ry;if(bot)bot.obj.position.y=pl.y+.32}}if(cdm){const v=C.rd?"block":"none";if(cdm.style.display!==v)cdm.style.display=v}lgdec.forEach(o=>{if(o.userData.sw)o.rotation.y+=Math.sin(performance.now()/1500)*dt*.3;else o.rotation.y+=dt*.7});if(!C.lbl){C.lbl=1;sc.traverse(o=>{if(o.isSprite&&o.material.map&&o.material.map.userData&&o.material.map.userData.lbl)o.visible=false})}if(SP&&!LT&&!get().spaceDone&&houses.length&&houses.every(H=>!H.hasP||get().lit[H.id])&&get().lit.gen_thm&&get().lit.gen_fld){const c=get();c.spaceDone=1;put(c);toast("🔦 Άνοιξε η Πόλη του Φωτός!");snd("field",.6)}if(tlb){const v=get().spaceDone?"":"none";if(tlb.style.display!==v)tlb.style.display=v}if(trb){const v=SP||get().launched?"":"none";if(trb.style.display!==v)trb.style.display=v}
  npcs.forEach(N=>{if(N.rb){const nr=Math.hypot(pl.x-N.x,pl.z-N.z)<8;if(nr){N.rb.play("Idle");N.rb.obj.rotation.y=Math.atan2(pl.x-N.x,pl.z-N.z)}else{const tg=N.path[N.pi],dx=tg[0]-N.x,dz=tg[1]-N.z,dd=Math.hypot(dx,dz);if(dd<.4)N.pi=1-N.pi;else{N.x+=dx/dd*2.2*dt;N.z+=dz/dd*2.2*dt;N.rb.obj.rotation.y=Math.atan2(dx,dz);N.rb.play("Walk")}}N.rb.obj.position.set(N.x,0,N.z);N.rb.mx.update(dt)}if(N.obj&&N.path){const nr=Math.hypot(pl.x-N.x,pl.z-N.z)<6;if(nr){N.obj.rotation.y=Math.atan2(pl.x-N.x,pl.z-N.z);if(N.cur!=="skate-stand"&&N.acts["skate-stand"]){if(N.acts.skate)N.acts.skate.fadeOut(.2);N.acts["skate-stand"].reset().fadeIn(.2).play();N.cur="skate-stand"}}else{const tg=N.path[N.pi],dx=tg[0]-N.x,dz=tg[1]-N.z,dd=Math.hypot(dx,dz);if(dd<.5)N.pi=1-N.pi;else{N.x+=dx/dd*6*dt;N.z+=dz/dd*6*dt;N.obj.rotation.y=Math.atan2(dx,dz)}if(N.cur!=="skate"&&N.acts.skate){if(N.acts["skate-stand"])N.acts["skate-stand"].fadeOut(.2);N.acts.skate.reset().fadeIn(.2).play();N.cur="skate"}}N.obj.position.set(N.x,0,N.z)}else if(N.obj){N.obj.rotation.y=Math.atan2(pl.x-N.x,pl.z-N.z);if(!N.sk)N.obj.position.y=Math.sin(performance.now()/700+N.x)*.12+.12}});ambUpdate(SP,pl,gens,get());
  /* κοντινό σπίτι */
  let best=null,bd=7.5;houses.forEach(H=>{const d=Math.hypot(pl.x-H.x,pl.z-H.z);if(d<bd){bd=d;best=H}});gens.forEach(G=>{const d=Math.hypot(pl.x-G.x,pl.z-G.z);if(d<bd){bd=d;best=G}});npcs.forEach(G=>{const d=Math.hypot(pl.x-G.x,pl.z-G.z)-1.5;if(d<bd){bd=d;best=G}});if(!C.sit&&!C.rd)benches.forEach(G=>{const d=Math.hypot(pl.x-G.x,pl.z-G.z)+(G.sb?-4:3);if(d<bd){bd=d;best=G}});
  const c2=get(),dp=Math.hypot(pl.x-PAD[0],pl.z-PAD[1]),onpad=dp<17&&!C.launching;const kk=onpad?"pad:"+built()+":"+(c2.launched?1:0):best?best.id+":"+(c2.lit[best.id]?1:0)+":"+stars(best.w)+":"+(best.gen?houses.filter(h=>h.w===best.w&&c2.lit[h.id]).length:""):"";
  if(kk!==C.nk){C.nk=kk;if(onpad){const ok=frac()>=.999&&!c2.launched;near={pad:1,ok:ok||!!c2.launched,travel:!!c2.launched};cgo.textContent=c2.launched?"🛰️ Στον Διαστημικό Σταθμό":ok?"🚀 Εκτόξευση!":"🚧 Ο πύραυλος χτίζεται";cgo.disabled=!(ok||c2.launched);cgo.style.opacity=(ok||c2.launched)?1:.55;chn.textContent=c2.launched?"Ο πύραυλος έφυγε. Ο Βολτ σε περιμένει στον σταθμό.":ok?"Όλα τα σπίτια έχουν φως. Ο πύραυλος είναι έτοιμος!":"Κομμάτια πυραύλου: "+built()+"/4. Άναψε σπίτια για να χτιστεί.";cac.style.display="block"}else if(!best){near=null;cac.style.display="none"}else{const need=best.k+1,s=stars(best.w);let ok=false,tx="",hn="";
    if(best.sb){ok=true;tx="🛹 Πάρε το skateboard";hn="Πιο γρήγορα! Για να κατέβεις, πάτα το κουμπί ⬇️"}else if(best.bench){ok=true;tx="🪑 Κάτσε στο παγκάκι";hn="Ξεκουράσου λίγο στο πάρκο"}else if(best.npc){ok=true;tx=best.bot?"💬 Μίλα με τον Στατικό":best.sk?"💬 Μίλα με "+(best.name==="Μάρκος"?"τον ":"την ")+best.name:"💬 Μίλα με τον αστροναύτη";hn=best.name+" έχει συμβουλές για σένα"}else if(best.gen){const rdy=houses.filter(h=>h.w===best.w).every(h=>c2.lit[h.id]);if(c2.lit[best.id]||gOn(c2,best.w)){tx="✅ Γεννήτρια ενεργή";hn="Ο δρόμος έχει ρεύμα!"}else if(!rdy){tx="🔒 Πρώτα τα 3 σπίτια";hn="Η γεννήτρια ξεκινά όταν και τα τρία σπίτια του δρόμου έχουν ρεύμα."}else{ok=true;tx="⚡ Ενεργοποίησε τη γεννήτρια";hn="Μία ερώτηση και ανάβει όλος ο δρόμος!"}}
    else if(!best.hasP){tx="🚧 Σύντομα";hn="Νέες αποστολές σε αυτή την περιοχή θα έρθουν σύντομα."}
    else if(c2.lit[best.id]){tx="✅ Αναμμένο";hn="Αυτό το σπίτι έχει ήδη ρεύμα. Πήγαινε στο επόμενο!"}
    else if(s<need){tx="🔒 Ο Βολτ δεν είναι έτοιμος";hn="Κέρδισε "+need+"★ στο κεφάλαιο «"+DIST.concat(LD).find(d=>d[0]===best.w)[1]+"» για να μάθει."}
    else{ok=true;tx="⚡ Άνοιξε τον γενικό";hn=PZ[best.w][best.k].t}
    near={H:best,ok};cgo.textContent=tx;cgo.disabled=!ok;cgo.style.opacity=ok?1:.55;chn.textContent=hn;cac.style.display="block"}}
  rt.style.display=(w<h)?"block":"none";if(++mfc%3===1)drawMap();
  R.render(sc,cam)}
 C={root,R,kd,ku,nk:null,refresh:()=>{refresh();C.nk=null;mdirty=true;drawMap()},fl};requestAnimationFrame(frame);
 if(got.length)setTimeout(()=>{try{toast("🎒 Νέα εξαρτήματα στο κιτ: "+got.length)}catch(e){}},900);
 window.__city={pl,houses,npcs,benches,items,get:()=>C};
}
const SNDC={};let SMUTE=false;try{SMUTE=localStorage.getItem("pimMute")==="1"}catch(e){}
function snd(n,v,rate){if(SMUTE)return;try{let a=SNDC[n];if(!a){a=SNDC[n]=new Audio("snd/"+n+".ogg")}const b=a.cloneNode();b.volume=v==null?.6:v;if(rate)b.playbackRate=rate;b.play().catch(()=>{});return b}catch(e){}}
let AMB=null;
function mkAmb(SP){const AC=new (window.AudioContext||window.webkitAudioContext)(),m=AC.createGain();m.gain.value=SMUTE?0:1;m.connect(AC.destination);
 const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const ns=AC.createBufferSource();ns.buffer=nb;ns.loop=true;const lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=SP?170:380;const wg=AC.createGain();wg.gain.value=SP?.05:.04;ns.connect(lp);lp.connect(wg);wg.connect(m);ns.start();
 const l1=AC.createOscillator(),lg=AC.createGain();l1.frequency.value=.12;lg.gain.value=SP?.03:.022;l1.connect(lg);lg.connect(wg.gain);l1.start();
 const A={AC,m,eg:null,hum:null,next:0};
 if(!SP){const o=AC.createOscillator();o.frequency.value=4300;const cg=AC.createGain();cg.gain.value=.5;const lf=AC.createOscillator();lf.type="square";lf.frequency.value=11;const lfg=AC.createGain();lfg.gain.value=.5;lf.connect(lfg);lfg.connect(cg.gain);const eg=AC.createGain();eg.gain.value=.01;const sl=AC.createOscillator();sl.frequency.value=.35;const sg=AC.createGain();sg.gain.value=.006;sl.connect(sg);sg.connect(eg.gain);o.connect(cg);cg.connect(eg);eg.connect(m);o.start();lf.start();sl.start();A.eg=eg}
 else{[55,82.4].forEach((f,i)=>{const o=AC.createOscillator();o.type="triangle";o.frequency.value=f;const g=AC.createGain();g.gain.value=.03-i*.01;o.connect(g);g.connect(m);o.start()})}
 A.hum=new Audio("snd/hum.ogg");A.hum.loop=true;A.hum.volume=0;A.hum.play().catch(()=>{});
 return A}
function ambUpdate(SP,pl,gens,c){if(!AMB)return;const t=AMB.AC.currentTime;let dm=99;if(!SP)gens.forEach(G=>{if(gOn(c,G.w)){const d=Math.hypot(pl.x-G.gx,pl.z-G.gz);if(d<dm)dm=d}});
 try{AMB.hum.volume=SMUTE?0:SP?.08:Math.max(0,1-dm/26)*.35;if(AMB.eg){const vil=pl.x<-35?1:.35;AMB.eg.gain.setTargetAtTime(.012*vil,t,.5)}}catch(e){}
 if(SP&&performance.now()>AMB.next){AMB.next=performance.now()+9000+Math.random()*8000;snd("blip",.22)}}
const MI={};let MAPCB=null;const RPOS=[[-92,-12],[2,-60],[88,-58],[-86,52]];let RP=[];
function rqLines(N){const c=get();c.rq=c.rq||null;if(!c.rq){c.rq={got:{}};put(c);C.nk=null;return["Bzzz! Ο πύραυλος χρειάζεται 4 ειδικά εξαρτήματα και έχουν πέσει σε διάφορα μέρη του χάρτη: στο χωριό, πάνω, δεξιά και κάτω αριστερά.","Ψάξε τα λαμπερά 🔩 στον χάρτη! Πάτα τον χάρτη για να δεις πού είναι. Ξέρεις γιατί σε ελκύω; Επειδή έχω φορτίο!"]}
 const n=Object.keys(c.rq.got).length;if(!c.rq.done){if(n<4)return["Έχεις "+n+"/4 εξαρτήματα. Συνέχισε το ψάξιμο, κοίτα τον χάρτη! 🔩"];c.rq.done=1;["b9","r30","f16","w"].forEach(k=>c.inv[k]=(c.inv[k]||0)+1);put(c);C.nk=null;snd("uok",.7);return["Μπράβο Βολτ! Έφερες και τα 4 εξαρτήματα! 🚀 Ο πύραυλος πετάει πιο σταθερά.","Δώρο στο κιτ σου: μπαταρία 9V, αντίσταση 30Ω, ασφάλεια 16A και ένα καλώδιο!"]}
 return null}
function talk(N){if(!C)return;if(N.name==="Στατικός"&&!C.root.classList.contains("ui-sp")){const L=rqLines(N);if(L)N=Object.assign({},N,{lines:L})}let o=document.getElementById("ctk");if(o)o.remove();o=document.createElement("div");o.id="ctk";o.style.cssText="position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);width:min(560px,78vw);z-index:9;background:#0e403cf2;border:2px solid var(--glow);border-radius:16px;padding:12px 14px;color:#fff;font-weight:600;font-size:14px;line-height:1.4";let i=0;
 const show=()=>{o.innerHTML='<b style="color:#ffe27a">'+(N.bot?"🤖":"🧑‍🚀")+' '+N.name+'</b><div style="margin:6px 0 10px">'+N.lines[i]+'</div><button style="background:#ff5ca8;border:0;color:#2a0b1a;font:inherit;font-weight:800;border-radius:12px;padding:8px 18px">'+(i<N.lines.length-1?"Επόμενο ›":"Εντάξει")+'</button>';o.querySelector("button").onclick=()=>{snd("tap",.4);if(i<N.lines.length-1){i++;show()}else o.remove()}};show();C.root.appendChild(o);snd("tap",.4)}
function cityClose(){if(!C)return;try{if(AMB){AMB.hum.pause();AMB.AC.close()}}catch(e){}AMB=null;const m=document.getElementById("cm");if(m)m.remove();removeEventListener("keydown",C.kd);removeEventListener("keyup",C.ku);try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();document.fullscreenElement&&document.exitFullscreen()}catch(e){}try{C.R.dispose();C.R.forceContextLoss&&C.R.forceContextLoss()}catch(e){}C.root.remove();C=null}
function toast(t){const d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:50%;top:70px;transform:translateX(-50%);background:#0e403cf0;color:#fff;border:1.5px solid var(--glow);border-radius:14px;padding:10px 14px;z-index:960;font-weight:700";(C&&C.root||document.body).appendChild(d);setTimeout(()=>d.remove(),2600)}
/* ---------- κιτ ---------- */
function kitSheet(){const c=get(),ks=Object.keys(c.inv).filter(k=>c.inv[k]>0).sort();const d=document.createElement("div");d.id="cm";
 d.innerHTML=`<div class="ccard"><div class="cmhd">🎒 Το κιτ του Βολτ</div><div class="cmbody"><div style="flex:1 1 100%"><p class="cmst">Κάθε ★ που κερδίζεις στα τεστάκια δίνει νέα εξαρτήματα. Τα χρησιμοποιείς στα σπίτια της πόλης.</p><div class="cmo">${ks.map(k=>`<button disabled style="opacity:1"><span style="font-size:22px">${ICO(k)}</span><br>${NAMEOF(k)}<small>× ${c.inv[k]}</small></button>`).join("")||"<p>Το κιτ είναι άδειο.</p>"}</div><button class="btn primary" id="cmx">Εντάξει</button></div></div></div>`;
 (C&&C.root||document.body).appendChild(d);snd("uopen",.5);d.querySelector("#cmx").onclick=()=>{snd("uclose",.5);d.remove()}}
/* ---------- σχεδίαση κυκλωμάτων ---------- */
function setup(cv){const dpr=Math.min(devicePixelRatio||1,2),W=320,H=180;cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);return x}
function lamp(x,cx,cy,state){const col={off:"#2a3b3b",dim:"#8d7b35",ok:"#ffe27a",burn:"#ffffff"}[state]||"#2a3b3b";
 if(state==="ok"||state==="burn"){const g=x.createRadialGradient(cx,cy,2,cx,cy,state==="burn"?46:38);g.addColorStop(0,state==="burn"?"rgba(255,255,255,.95)":"rgba(255,226,122,.8)");g.addColorStop(1,"rgba(255,226,122,0)");x.fillStyle=g;x.fillRect(cx-50,cy-50,100,100)}
 x.beginPath();x.arc(cx,cy,16,0,7);x.fillStyle=col;x.fill();x.lineWidth=2.5;x.strokeStyle="#cfe";x.stroke();
 x.beginPath();x.moveTo(cx-10,cy-10);x.lineTo(cx+10,cy+10);x.moveTo(cx+10,cy-10);x.lineTo(cx-10,cy+10);x.strokeStyle=state==="burn"?"#ff4f4f":"#4a5c5c";x.lineWidth=2;x.stroke()}
function wire(x,pts){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>x.lineTo(p[0],p[1]));x.strokeStyle="#9bc7bf";x.lineWidth=3;x.lineJoin="round";x.stroke()}
function battery(x,cx,cy,label){x.strokeStyle="#cfe";x.lineWidth=3;x.beginPath();x.moveTo(cx-14,cy-6);x.lineTo(cx+14,cy-6);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(cx-8,cy+6);x.lineTo(cx+8,cy+6);x.stroke();x.fillStyle="#ffe27a";x.font="700 13px system-ui";x.textAlign="center";x.fillText(label,cx,cy-14)}
function slotBox(x,cx,cy,w,h,txt,filled){x.setLineDash(filled?[]:[5,4]);x.lineWidth=2.2;x.strokeStyle=filled?"#b6ff5a":"#ff8fc4";x.fillStyle="#0e403c";x.beginPath();x.rect(cx-w/2,cy-h/2,w,h);x.fill();x.stroke();x.setLineDash([]);x.fillStyle=filled?"#fff":"#ff8fc4";x.font="700 13px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText(txt,cx,cy+1);x.textBaseline="alphabetic"}
function zig(x,cx,cy,w){x.beginPath();x.moveTo(cx-w/2,cy);for(let i=0;i<6;i++)x.lineTo(cx-w/2+(i+.5)*w/6,cy+(i%2?7:-7));x.lineTo(cx+w/2,cy);x.strokeStyle="#cfe";x.lineWidth=2.5;x.stroke()}
function draw(cv,m,state,chosen){const x=setup(cv);const two=m.k==="batt2";
 wire(x,[[70,38],[270,38],[270,142],[70,142],[70,38]]);
 if(m.k==="batt"||m.k==="batt2"){slotBox(x,70,90,76,30,chosen!=null?fx(chosen)+" V":"μπαταρία ;",chosen!=null);
  if(two){lamp(x,270,66,state);lamp(x,270,114,state)}else lamp(x,270,90,state)}
 else if(m.k==="res"){battery(x,70,90,fx(m.V)+" V");slotBox(x,170,38,76,26,chosen!=null?"":"αντίσταση ;",chosen!=null);if(chosen!=null){zig(x,170,38,56);x.fillStyle="#fff";x.font="700 12px system-ui";x.textAlign="center";x.fillText(fx(chosen)+" Ω",170,66)}lamp(x,270,90,state)}
 x.fillStyle="#9bc7bf";x.font="12px system-ui";x.textAlign="center";if(m.k!=="res")x.fillText(two?"2 λάμπες × 3 V / 0,3 A (σε σειρά)":"λάμπα "+fx(m.lamp.V)+" V",200,168);else x.fillText("λάμπα "+fx(m.lamp.V)+" V / "+fx(m.lamp.I)+" A",200,168)}
let PEND=0;
function ball(x,cx,cy,sign,col){x.beginPath();x.arc(cx,cy,20,0,7);x.fillStyle=col;x.fill();x.fillStyle="#fff";x.font="800 24px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText(sign,cx,cy+1);x.textBaseline="alphabetic"}
function arrow(x,x1,y,x2,col){x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.moveTo(x1,y);x.lineTo(x2,y);const d=x2>x1?-1:1;x.moveTo(x2,y);x.lineTo(x2+d*9,y-6);x.moveTo(x2,y);x.lineTo(x2+d*9,y+6);x.stroke()}
function drawMC(cv,m,pick){cancelAnimationFrame(PEND);const x=setup(cv);x.fillStyle="#9bc7bf";x.font="700 13px system-ui";x.textAlign="center";
 if(m.sc==="ch"){ball(x,90,90,"+","#e0407f");const q=pick==null?"?":(pick===0?"+":pick===1?"−":"0");ball(x,230,90,q,q==="+"?"#e0407f":q==="−"?"#1fbfa8":"#556");
  if(q==="+"){arrow(x,70,150,40,"#ffe27a");arrow(x,250,150,280,"#ffe27a");x.fillText("απωθούνται",160,160)}else if(q==="−"){arrow(x,125,90,150,"#ffe27a");arrow(x,195,90,170,"#ffe27a");x.fillText("έλκονται",160,140)}}
 else if(m.sc==="dist"||m.sc==="coul"){ball(x,70,70,"+","#e0407f");ball(x,250,70,"+","#e0407f");x.strokeStyle="#9bc7bf";x.lineWidth=2;x.beginPath();x.moveTo(70,125);x.lineTo(250,125);x.stroke();x.fillStyle="#ffe27a";x.fillText(m.sc==="coul"?"r = 0,3 m":"r  →  2r",160,148);x.fillStyle="#9bc7bf";if(m.sc==="coul")x.fillText("q₁ = q₂ = 2 μC",160,170)}
 else if(m.sc==="pend"){const t0=performance.now(),loop=()=>{if(!cv.isConnected)return;const x2=cv.getContext("2d"),a=.5*Math.sin(2*Math.PI*(performance.now()-t0)/1000/m.T),px=160+Math.sin(a)*100,py=20+Math.cos(a)*110;x2.clearRect(0,0,320,180);x2.fillStyle="#9bc7bf";x2.fillRect(120,12,80,8);x2.strokeStyle="#cfe";x2.lineWidth=2.5;x2.beginPath();x2.moveTo(160,20);x2.lineTo(px,py);x2.stroke();x2.beginPath();x2.arc(px,py,14,0,7);x2.fillStyle="#ff5ca8";x2.fill();x2.fillStyle="#9bc7bf";x2.font="700 13px system-ui";x2.textAlign="center";x2.fillText("εκκρεμές ρολογιού",160,172);PEND=requestAnimationFrame(loop)};loop()}
 else if(m.sc==="gen"){x.fillStyle="#26354d";x.fillRect(100,46,120,74);x.strokeStyle="#ffe27a";x.lineWidth=3;x.strokeRect(100,46,120,74);x.font="800 44px system-ui";x.fillStyle="#ffe27a";x.fillText("⚡",160,96);x.strokeStyle="#9bc7bf";x.beginPath();x.moveTo(30,83);x.lineTo(100,83);x.moveTo(220,83);x.lineTo(290,83);x.stroke();x.font="700 13px system-ui";x.fillStyle="#9bc7bf";x.fillText(m.cap||"",160,150)}
 else if(m.sc==="wave"){x.strokeStyle="#1fbfa8";x.lineWidth=3;x.beginPath();for(let i=0;i<=300;i++){const px=10+i,py=85-Math.sin(i/300*Math.PI*6)*35;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.strokeStyle="#ffe27a";x.lineWidth=2;x.beginPath();x.moveTo(10,150);x.lineTo(110,150);x.stroke();x.fillStyle="#ffe27a";x.fillText("λ = 2 m  ·  f = 50 Hz",160,172)}
 else if(m.sc==="thunder"){x.font="46px system-ui";x.fillText("⛈️",70,70);x.fillText("🏠",260,120);x.strokeStyle="#ffe27a";x.lineWidth=2.5;x.setLineDash([6,4]);x.beginPath();x.moveTo(70,130);x.lineTo(240,130);x.stroke();x.setLineDash([]);x.font="700 13px system-ui";x.fillStyle="#ffe27a";x.fillText("αστραπή → βροντή: 3 s",160,155)}
 else if(m.sc==="shadow"){x.fillStyle="#ffe27a";x.beginPath();x.arc(46,70,12,0,7);x.fill();x.fillStyle="#ffe27a33";x.beginPath();x.moveTo(46,70);x.lineTo(250,20);x.lineTo(250,150);x.fill();x.fillStyle="#2b3d57";x.fillRect(120,55,12,32);x.fillStyle="#9bc7bf";x.fillRect(250,15,6,140);x.fillStyle="#0a121d";x.fillRect(244,38,6,80);x.fillStyle="#9bc7bf";x.font="12px system-ui";x.fillText("φανάρι",46,100);x.fillText("Βολτ",126,106);x.fillText("σκιά",212,134)}
 else if(m.sc==="ray"){x.fillStyle="#ffe27a";x.beginPath();x.arc(46,80,18,0,7);x.fill();x.fillStyle="#2f6fb5";x.beginPath();x.arc(274,80,10,0,7);x.fill();x.strokeStyle="#ffe27a";x.lineWidth=3;x.setLineDash([8,5]);x.beginPath();x.moveTo(70,80);x.lineTo(258,80);x.stroke();x.setLineDash([]);x.fillStyle="#9bc7bf";x.font="700 13px system-ui";x.fillText("υ ≈ 300.000 km/s",160,66);x.fillText("s = υ · t",160,108)}
 else if(m.sc==="refl"){const A=m.A*Math.PI/180,cx=160,cy=120;x.strokeStyle="#cfe";x.lineWidth=5;x.beginPath();x.moveTo(40,cy);x.lineTo(280,cy);x.stroke();x.setLineDash([4,4]);x.lineWidth=1.5;x.strokeStyle="#9bc7bf";x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,24);x.stroke();x.setLineDash([]);x.strokeStyle="#ffe27a";x.lineWidth=3;x.beginPath();x.moveTo(cx-Math.sin(A)*100,cy-Math.cos(A)*100);x.lineTo(cx,cy);x.stroke();x.setLineDash([6,5]);x.strokeStyle="#ff8fc4";x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(A)*100,cy-Math.cos(A)*100);x.stroke();x.setLineDash([]);x.fillStyle="#ffe27a";x.font="700 13px system-ui";x.fillText("θπ = "+m.A+"°",cx-60,cy-60);x.fillStyle="#ff8fc4";x.fillText("θα = ;",cx+58,cy-60);x.fillStyle="#9bc7bf";x.font="11px system-ui";x.fillText("κάθετη",cx+22,32)}
 else if(m.sc==="mir"){x.fillStyle="#cfe";x.fillRect(158,30,5,120);x.font="34px system-ui";x.fillText("🧍",96,110);x.globalAlpha=.45;x.fillText("🧍",226,110);x.globalAlpha=1;x.strokeStyle="#ffe27a";x.lineWidth=2;x.beginPath();x.moveTo(96,160);x.lineTo(160,160);x.stroke();x.fillStyle="#ffe27a";x.font="700 13px system-ui";x.fillText("3 m",128,176);x.fillStyle="#9bc7bf";x.font="11px system-ui";x.fillText("είδωλο",226,128)}
 else if(m.sc==="refr"){x.fillStyle="#12315a";x.fillRect(40,100,240,70);x.fillStyle="#9bc7bf";x.font="12px system-ui";x.fillText("αέρας",70,30);x.fillText("νερό",70,150);x.strokeStyle="#cfe";x.lineWidth=2;x.beginPath();x.moveTo(40,100);x.lineTo(280,100);x.stroke();x.setLineDash([4,4]);x.lineWidth=1.5;x.strokeStyle="#9bc7bf";x.beginPath();x.moveTo(170,20);x.lineTo(170,170);x.stroke();x.setLineDash([]);x.strokeStyle="#ffe27a";x.lineWidth=3;x.beginPath();x.moveTo(90,24);x.lineTo(170,100);x.stroke();x.setLineDash([6,5]);x.strokeStyle="#ff8fc4";x.beginPath();x.moveTo(170,100);x.lineTo(200,166);x.stroke();x.setLineDash([]);x.fillStyle="#ff8fc4";x.font="700 13px system-ui";x.fillText(" ;",214,148)}
 else if(m.sc==="prism"){x.strokeStyle="#cfe";x.lineWidth=3;x.fillStyle="#9bc7bf22";x.beginPath();x.moveTo(160,34);x.lineTo(212,130);x.lineTo(108,130);x.closePath();x.fill();x.stroke();x.strokeStyle="#fff";x.lineWidth=4;x.beginPath();x.moveTo(30,98);x.lineTo(137,92);x.stroke();["#ff4f4f","#ff9f4f","#ffe24f","#4fd96a","#4fa8ff","#8f6bff"].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.moveTo(190,98);x.lineTo(300,92+i*11);x.stroke()});x.fillStyle="#fff";x.font="12px system-ui";x.fillText("λευκό φως",52,84)}
 else if(m.sc==="color"){x.font="52px system-ui";x.fillText("🍎",96,100);x.fillStyle="#4fa8ff";x.beginPath();x.moveTo(250,60);x.lineTo(150,96);x.lineTo(250,110);x.closePath();x.fill();x.fillStyle="#9bc7bf";x.font="12px system-ui";x.fillText("μπλε φως",244,50);x.fillText("κόκκινο μήλο",96,130)}
 else if(m.sc==="echo"){x.font="40px system-ui";x.fillText("🗣️",50,100);x.fillStyle="#6b7480";x.fillRect(260,40,14,110);arrow(x,85,75,250,"#1fbfa8");arrow(x,250,115,85,"#ff8fc4");x.fillStyle="#ffe27a";x.font="700 13px system-ui";x.fillText("πηγαίνει και γυρίζει σε 0,5 s",160,168)}}
function drawConn(cv,type,state){const x=setup(cv);cv.width=cv.width;const dpr=Math.min(devicePixelRatio||1,2);const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);
 const st=state||"off";
 if(type==="ser"){wire(c,[[40,40],[280,40],[280,140],[40,140],[40,40]]);battery(c,40,90,"6 V");lamp(c,120,40,st==="off"?"off":"dim");lamp(c,200,40,st==="off"?"off":"dim")}
 else{wire(c,[[40,30],[280,30],[280,150],[40,150],[40,30]]);wire(c,[[150,30],[150,150]]);battery(c,40,90,"6 V");lamp(c,215,60,st);lamp(c,215,120,st)}}
function drawFuse(cv,m,chosen,state){const x=setup(cv);x.fillStyle="#9bc7bf";x.font="700 13px system-ui";x.textAlign="left";m.devs.forEach((d,i)=>x.fillText("🔌 "+d,12,26+i*22));x.fillStyle="#ffe27a";x.fillText("Δίκτυο 230 V",12,26+m.devs.length*22+8);
 slotBox(x,246,60,96,60,chosen!=null?"🛡 "+fx(chosen)+" A":"ασφάλεια ;",chosen!=null);
 if(state==="blown"){x.fillStyle="#ff4f4f";x.font="800 26px system-ui";x.textAlign="center";x.fillText("💥",246,128);x.font="700 12px system-ui";x.fillText("έσπασε",246,150)}
 else if(state==="ok"){x.fillStyle="#b6ff5a";x.font="800 26px system-ui";x.textAlign="center";x.fillText("✅",246,128)}}
/* ---------- αποστολή ---------- */
function mission(H){const m=H.m||PZ[H.w][H.k],c=get();if(c.lit[H.id])return;
 const old=document.getElementById("cm");if(old)old.remove();const d=document.createElement("div");d.id="cm";
 /* εξασφάλιση σωστού εξαρτήματος */
 const need=m.k==="mc"?null:m.k==="fuse"?ik("f",m.ans):m.k==="res"?ik("r",m.ans):m.k==="batt"||m.k==="batt2"?ik("b",m.ans):null;let loan=false;
 if(need&&!(c.inv[need]>0)){c.inv[need]=1;loan=true;put(c)}
 let sel=null,done=false;const unit=m.k==="fuse"?"A":m.k==="res"?"Ω":"V";
 const optsHtml=()=>m.k==="mc"?`<div class="cmo">${m.opts.map((o,i)=>`<button data-o="${i}">${o[0]}</button>`).join("")}</div>`:m.k==="conn"?`<div class="cmo"><button data-o="ser"><canvas id="cs" width="160" height="90" style="margin:0;max-width:100%"></canvas>Σε σειρά</button><button data-o="par"><canvas id="cp" width="160" height="90" style="margin:0;max-width:100%"></canvas>Παράλληλα</button></div>`
  :`<div class="cmo">${m.opts.map(v=>{const id=ik(m.k==="fuse"?"f":m.k==="res"?"r":"b",v),n=(get().inv[id]||0);return`<button data-o="${v}" ${n>0?"":"disabled"}><span style="font-size:20px">${ICO(id)}</span><br>${fx(v)} ${unit}<small>× ${n}</small></button>`}).join("")}</div>`;
 d.innerHTML=`<div class="ccard"><div class="cmhd">${H.m?"⚡":"🏠"} ${m.t}</div><div class="cmbody"><div class="cmleft"><p class="cmst">${m.story}</p>${loan?`<p class="cmloan">📦 Το κέντρο ελέγχου σου έστειλε ένα εξάρτημα που έλειπε από το κιτ.</p>`:""}<canvas id="cvm" style="height:auto"></canvas></div><div class="cmright">${optsHtml()}<div id="cmfb"></div><button class="btn primary" id="cmgo" disabled>${m.k==="mc"?"Απάντησε":"Βάλε το εξάρτημα"}</button><button class="btn" id="cmx">‹ Πίσω</button></div></div></div>`;
 (C&&C.root||document.body).appendChild(d);const cvm=d.querySelector("#cvm"),fb=d.querySelector("#cmfb"),go=d.querySelector("#cmgo");
 const redraw=(state,ch)=>{if(m.k==="mc")drawMC(cvm,m,state==="sel"?ch:(state==="ok"?m.opts.findIndex(o=>o[1]):null));else if(m.k==="conn"){cvm.style.display="none";const s=d.querySelector("#cs"),p=d.querySelector("#cp");drawConn(s,"ser",state==="ser"?"dim":"off");drawConn(p,"par",state==="par"?"ok":"off")}else if(m.k==="fuse")drawFuse(cvm,m,ch,state);else draw(cvm,m,state,ch)};
 redraw("off",null);if(m.k==="mc")redraw("sel",null);if(m.k==="conn"){const s=d.querySelector("#cs"),p=d.querySelector("#cp");drawConn(s,"ser","off");drawConn(p,"par","off")}
 d.querySelectorAll(".cmo button").forEach(b=>b.onclick=()=>{if(done)return;snd("usel",.6);sel=b.dataset.o;d.querySelectorAll(".cmo button").forEach(x=>x.classList.toggle("on",x===b));go.disabled=false;fb.innerHTML="";if(m.k==="mc")redraw("sel",+sel);else if(m.k!=="conn")redraw("off",+sel)});
 d.querySelector("#cmx").onclick=()=>{snd("uclose",.5);d.remove()};snd("uopen",.5);
 go.onclick=()=>{if(done||sel==null)return;let state,msg,ok=false;
  if(m.k==="mc"){const o=m.opts[+sel];ok=!!o[1];msg=ok?m.why:"Δεν είναι σωστό. "+m.why;state="sel"}
  else if(m.k==="batt"||m.k==="batt2"){const v=+sel,need=m.k==="batt2"?6:m.lamp.V;const r=v/need;ok=Math.abs(v-need)<.01;state=ok?"ok":r<1?"dim":"burn";msg=ok?m.why:r<1?"Με "+fx(v)+" V δεν φτάνει: η λάμπα φέγγει αχνά. "+m.why:"Με "+fx(v)+" V η τάση είναι υπερβολική και η λάμπα κάηκε! "+m.why}
  else if(m.k==="res"){const v=+sel,Rl=m.lamp.V/m.lamp.I,I=m.V/(v+Rl),r=I/m.lamp.I;ok=Math.abs(v-m.ans)<.01;state=ok?"ok":r<1?"dim":"burn";msg=(ok?"":"Ρεύμα I = "+fx(m.V)+"/("+fx(v)+" + "+fx(Rl)+") ≈ "+fx(I)+" A αντί για "+fx(m.lamp.I)+" A. "+(r<1?"Η λάμπα είναι αχνή. ":"Η λάμπα κάηκε! "))+m.why}
  else if(m.k==="conn"){ok=sel===m.ans;state=sel;msg=(ok?"":"Σε σειρά κάθε λάμπα παίρνει 3 V, όχι 6 V, οπότε φέγγουν αχνά. ")+m.why;drawConn(d.querySelector("#cs"),"ser",sel==="ser"?"dim":"off");drawConn(d.querySelector("#cp"),"par",sel==="par"?"ok":"off")}
  else{const v=+sel,I=m.P/230;ok=Math.abs(v-m.ans)<.01;state=v<I?"blown":ok?"ok":"bad";msg=v<I?"Η ασφάλεια "+fx(v)+" A δεν αντέχει τα "+String(+I.toFixed(1)).replace(".",",")+" A και έσπασε. "+m.why:ok?m.why:"Η ασφάλεια "+fx(v)+" A είναι πολύ μεγάλη και δεν προστατεύει το καλώδιο. "+m.why}
  if(m.k==="mc")redraw("sel",+sel);else if(m.k!=="conn")redraw(state,+sel);
  fb.innerHTML=`<div class="cmf ${ok?"ok":"bad"}"><b>${ok?"Μπράβο! Έγινε φως!":"Δεν πέτυχε."}</b><br>${msg}</div>`;
  try{ok?sfx.done(3):sfx.wrong&&sfx.wrong()}catch(e){}snd(ok?"uok":"uerr",.55);
  if(ok){done=true;try{const cd=d.querySelector(".ccard");cd.classList.add("win");for(let q=0;q<14;q++){const sp=document.createElement("span");sp.className="spk";sp.textContent=["✨","⭐","💡"][q%3];sp.style.left=(10+Math.random()*80)+"%";sp.style.setProperty("--dx",(Math.random()*120-60)+"px");sp.style.animationDelay=(Math.random()*.4)+"s";cd.appendChild(sp)}}catch(e){}snd("lit",.7);setTimeout(()=>snd("door",.5),500);const c2=get();c2.lit[H.id]=1;if(need&&c2.inv[need]>0&&!loan)c2.inv[need]--;put(c2);
   try{st.set("bonus:"+P.code,bonusXP()+15)}catch(e){}
   go.textContent="Συνέχεια ⚡";go.disabled=false;go.onclick=()=>{d.remove();if(C){C.refresh();try{buzz(40)}catch(e){}if(H.m){const nx=NEXT(H.w);setTimeout(()=>toast(nx?"💡 Ο δρόμος φωτίστηκε! Άνοιξε νέα περιοχή: "+DIST.find(q=>q[0]===nx)[1]:"💡 Όλοι οι δρόμοι έχουν ρεύμα!"),300)}}}}
  else{go.disabled=true;setTimeout(()=>{if(!done)go.disabled=sel==null},700)}}}
window.cityToast=toast;window.cityOpen=cityOpen;window.cityClose=cityClose;
})();
