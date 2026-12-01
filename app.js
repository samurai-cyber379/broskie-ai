const $=id=>document.getElementById(id);
let current=null;
const pools={
creepypasta:[
["Der Account, der morgen postet","Ich habe einen Account gefunden, der Videos von meinem Zimmer hochlädt. Das Problem: Die Videos sind immer einen Tag voraus.","Zuerst dachte ich an einen schlechten Scherz. Der Account hatte keinen Namen, kein Profilbild und genau ein Video. Es zeigte mein Zimmer. Meine Lampe war an. Mein Bett war leer.","Am nächsten Morgen kam ein neues Video. Diesmal lag ich im Bett. Ich war zu diesem Zeitpunkt aber schon seit Stunden wach.","Ich schrieb einen Kommentar: Wer bist du? Die Antwort kam sofort: Dreh dich nicht um.","Dann hörte ich hinter mir mein Handy vibrieren. Auf dem Display stand: Neues Video veröffentlicht."],
["Die letzte Sprachnachricht","Um 03:17 Uhr bekam ich eine Sprachnachricht von meiner eigenen Nummer. Ich hatte sie nicht verschickt.","Die Aufnahme dauerte elf Sekunden. Man hörte nur schweres Atmen und dann meine Stimme: Mach die Tür nicht auf.","Ich wohnte allein. Trotzdem klopfte es genau in diesem Moment dreimal an meiner Wohnungstür.","Ich sah durch den Türspion. Niemand war da. Dann kam eine zweite Nachricht.","Diesmal flüsterte meine Stimme: Gut. Es steht noch draußen."] ],
paranormal:[
["Das Zimmer ohne Fenster","In unserem Haus gab es eine Tür, die auf keinem Bauplan stand. Dahinter lag ein kleines Zimmer ohne Fenster.","Meine Mutter sagte immer, ich solle sie nicht öffnen. Als Kind hielt ich das für eine Strafe. Mit 22 wollte ich endlich wissen, warum.","Hinter der Tür stand ein Kinderbett. Darauf lag ein altes Foto von mir. Auf der Rückseite stand das Datum von morgen.","In der Nacht hörte ich aus dem Zimmer ein leises Schlaflied. Die Tür war abgeschlossen.","Am Morgen war das Foto verschwunden. Dafür lag mein Schlüssel auf dem Kinderbett."],
["Der Fahrstuhl hält immer an","Seit Wochen hielt der Fahrstuhl nachts zwischen dem vierten und fünften Stock. Das Haus hatte aber nur vier Etagen.","Die Anzeige zeigte dann eine leere Zeile. Die Türen öffneten sich nicht, doch aus dem Lautsprecher kam ein leises Kratzen.","Eines Nachts drückte ich alle Knöpfe. Der Fahrstuhl fuhr nach oben – obwohl es kein fünftes Stockwerk gab.","Die Türen glitten auf. Dahinter stand ein Flur, der genauso aussah wie meiner. Nur waren alle Türen von innen vernagelt.","Am Ende des Flurs wartete ich selbst und hielt den Fahrstuhlknopf gedrückt."] ],
psychological:[
["Der Platz am Tisch","Jeden Morgen stand ein zusätzlicher Teller auf unserem Frühstückstisch. Mein Vater behauptete, er sei für niemanden.","Ich stellte ihn in den Schrank. Am nächsten Morgen stand er wieder da – diesmal mit einem nassen Fingerabdruck am Rand.","Ich fragte meine Schwester. Sie wurde blass und sagte, ich solle aufhören, so zu tun, als wäre ich allein.","Auf dem Familienfoto fehlte plötzlich mein Platz. Alle anderen lächelten in die Kamera.","Auf der Rückseite stand: Schön, dass du wieder mit uns isst."],
["Die Erinnerungslücke","Ich wachte auf und fand auf meinem Handy 37 Fotos von einer Straße, die ich nicht kannte.","Auf jedem Bild war dieselbe Laterne zu sehen. Jedes Foto war genau eine Minute später aufgenommen worden.","In der Galerie gab es ein Video. Darauf ging ich auf die Kamera zu und sagte: Wenn du das siehst, bist du wieder zurück.","Ich überprüfte den Standort. Die Straße lag nur zwei Kilometer entfernt.","Als ich dort ankam, machte mein Handy ein neues Foto. Darauf stand ich hinter mir."] ],
mystery:[
["Der Bahnhof um 00:04","Der letzte Zug war längst abgefahren, als auf der Anzeigetafel plötzlich ein weiterer auftauchte. Ziel: Zuhause.","Der Zug kam ohne Licht an. Im Inneren saßen Menschen, die alle auf ihre Schuhe starrten.","Ein Schaffner öffnete die Tür und fragte nach meinem Ticket. Ich hatte keines. Er lächelte: Das ist in Ordnung. Sie werden erwartet.","Ich stieg nicht ein. Der Zug fuhr ab – und auf der Anzeige erschien mein Name als nächstes Ziel.","Seitdem zeigt die Tafel jeden Abend um 00:04 nur eine Zeile: Noch nicht eingestiegen."],
["Die Karte im Wald","Ich fand im Wald eine Karte mit einem roten Punkt. Darunter stand: Du bist hier. Doch der Punkt bewegte sich.","Ich folgte dem Weg auf der Karte. Nach zehn Minuten zeigte sie eine kleine Hütte, die es dort nicht geben dürfte.","An der Hütte hing ein Foto von mir. Ich stand davor und hielt genau diese Karte in der Hand.","Hinter mir knackte ein Ast. Auf der Karte erschien ein zweiter roter Punkt – direkt hinter meinem.","Dann wurde die Karte schwarz. Nur ein Satz blieb sichtbar: Lauf nicht zu deiner Markierung."] ],
analog:[
["SIGNAL 06:12","Um 06:12 Uhr schaltete sich mein alter Fernseher von selbst ein. Auf dem Bildschirm stand: TESTBILD – BITTE WARTEN.","Ein tiefer Ton lief durch das Zimmer. Dann erschien eine Warnung: Wenn Sie Ihre Person sehen, nicht antworten.","Das Bild wechselte zu einer Live-Aufnahme meines Flurs. Am Ende stand eine Gestalt, die sich nicht bewegte.","Ich zog den Stecker. Der Fernseher blieb an. Die Gestalt hob langsam den Kopf.","Unter dem Bild erschien Text: Danke. Jetzt weiß ich, wo du wohnst."],
["Wartungshinweis 04","Auf einer alten Kassette fand ich eine Durchsage für ein Gebäude, das seit 30 Jahren leer stand.","Die Stimme zählte Regeln auf: Licht aus. Fenster geschlossen. Niemals auf die Durchsage antworten.","Bei Regel sieben stockte die Stimme: Falls Sie sich selbst im Kontrollraum sehen, verlassen Sie sofort das Gebäude.","Im Hintergrund hörte ich eine zweite Stimme. Sie sagte meinen Namen und zählte rückwärts.","Die Kassette stoppte. Aus dem Lautsprecher kam dieselbe Stimme – diesmal direkt hinter mir."] ]
};
const endings=["Wenn du bis hierhin zugehört hast, schreib in die Kommentare, ob du die Tür geöffnet hättest.","Folge für mehr Geschichten, die du nachts lieber nicht allein hörst.","Würdest du dort noch einmal hingehen? Schreib es in die Kommentare."];
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function makeStory(){
 const genre=$('genre').value,duration=+$('duration').value,topic=$('topic').value.trim();
 const item=pick(pools[genre]);const title=topic?topic:item[0];
 const all=item.slice(1);const count=duration===30?3:duration===90?5:4;
 const body=all.slice(0,count);
 if(body.length< count) body.push(...all.slice(0,count-body.length));
 const scenes=body.map((text,i)=>({text,visual:["Dunkler, leerer Flur – langsamer Zoom","Nahaufnahme eines vibrierenden Handys","Schwaches Licht, lange Schatten","Plötzlicher Schnitt auf völlige Dunkelheit","Langsame Kamerafahrt auf eine offene Tür"][i%5]}));
 current={title,hook:body[0],scenes,ending:pick(endings),genre,duration};
 $('storyTitle').textContent=title;$('storyHook').textContent=body[0];
 $('scenes').innerHTML=scenes.map((s,i)=>`<article class="scene"><div class="scene-head">SZENE ${String(i+1).padStart(2,'0')}</div><p>${escapeHtml(s.text)}</p><small>VISUAL: ${s.visual}</small></article>`).join('')+`<article class="scene"><div class="scene-head">CALL TO ACTION</div><p>${current.ending}</p></article>`;
 $('resultMeta').textContent=`${duration} SEKUNDEN · ${$('genre').selectedOptions[0].text}`;
 $('result').classList.remove('hidden');$('extras').classList.add('hidden');
 $('result').scrollIntoView({behavior:'smooth',block:'start'});
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function plain(){return `${current.title}\n\nHOOK:\n${current.hook}\n\n${current.scenes.map((s,i)=>`SZENE ${i+1}\n${s.text}\nVISUAL: ${s.visual}`).join('\n\n')}\n\n${current.ending}`;}
$('generate').onclick=makeStory;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(plain());toast('Skript kopiert!')}catch(e){toast('Kopieren wird von diesem Browser nicht unterstützt.')}};
$('speak').onclick=()=>{if(!current)return;if(!('speechSynthesis'in window)){toast('Sprachausgabe nicht verfügbar.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(plain());u.lang='de-DE';u.rate=.92;speechSynthesis.speak(u)};
$('stop').onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();toast('Wiedergabe gestoppt.')};
$('download').onclick=()=>{const blob=new Blob([plain()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='broskie-horror-story.txt';a.click();URL.revokeObjectURL(url);toast('Textdatei wird gespeichert.')};
$('hashtags').onclick=()=>{if(!current){toast('Erstelle zuerst eine Story.');return}showExtra('#Horror #Creepypasta #Gruselgeschichte #HorrorTok #Mystery #Shorts #DarkStories #Gänsehaut')};
$('caption').onclick=()=>{if(!current){toast('Erstelle zuerst eine Story.');return}showExtra(`${current.title} 👁️\nEine Geschichte, die dir vielleicht heute Nacht wieder einfällt...\n\n${current.ending}\n\n#Horror #Mystery #Shorts`)};
function showExtra(t){$('extras').textContent=t;$('extras').classList.remove('hidden');$('extras').scrollIntoView({behavior:'smooth',block:'nearest'})}
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
