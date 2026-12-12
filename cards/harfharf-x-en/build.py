import json
AR="letter-spacing:0;text-transform:none;font-family:'Geeza Pro','Noto Naskh Arabic','Amiri',serif"
def ar(x,y,s,txt,cls="lbl",anchor="middle"):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" direction="rtl" class="{cls}" style="{AR};font-size:{s}px">{txt}</text>'
def lb(x,y,t,cls="lbl lbl-sm lbl-muted",anchor="middle"):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" dy="0.35em" class="{cls}">{t}</text>'
O='<svg viewBox="0 0 1000 560">'
# card1
forms=[(810,"ب","ALONE",""),(590,"بـ","START","lbl-b"),(370,"ـبـ","MIDDLE",""),(150,"ـب","END","")]
s=O
for x,g,l,c in forms:
    s+=ar(x,250,230,g,("lbl "+c).strip())+lb(x,345,l,"lbl lbl-b" if c else "lbl")
s+='<path d="M880 430 H120" class="ln-thin st-muted" marker-end="url(#a1)"/>'+lb(500,490,"READ","lbl lbl-muted")
s=s.replace(O,O+'<defs><marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9 Z" class="fill-ink"/></marker></defs>')+'</svg>'
c1=s
s=O
for i,g in enumerate("بتثني"):
    s+=ar(820-i*165,260,200,g)
s+='<path d="M80 340 V370 H920 V340" class="ln st-b"/><path d="M500 370 V400" class="ln st-b"/>'
s+=lb(500,455,"ONE SKELETON","lbl lbl-b")
c2=s+'</svg>'
s=O
for i,g in enumerate("ادذرزو"):
    s+=ar(750-i*100,95,100,g,"lbl lbl-muted")
s+='<path d="M470 215 V455" class="ln dash st-b"/>'
s+=ar(720,400,230,"كتا")+ar(240,400,230,"ب","lbl lbl-b")
s+='<path d="M570 220 H880" class="ln st-a"/>'+lb(725,190,"JOINED","lbl lbl-a")
s+=lb(470,505,"BREAK","lbl lbl-b")
c3=s+'</svg>'
s=O+'<defs><marker id="a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L9 5 L1 9 Z" class="fill-ink"/></marker></defs>'
s+='<path d="M110 90 V440 H900" class="ln" marker-end="url(#a4)"/>'
s+=lb(110,50,"MEMORY","lbl")+lb(840,495,"TIME","lbl")
s+='<path d="M120 140 C200 140 260 250 310 300" class="ln st-muted dash"/><path d="M310 300 C420 400 640 430 880 430" class="ln-thin st-muted dash"/>'
s+='<path d="M120 140 C200 140 260 250 330 300 L330 180 C400 180 470 260 560 290 L560 140 C650 140 740 200 880 225" class="ln-bold st-a"/>'
for x,y in [(330,300),(560,290)]:
    s+=f'<circle cx="{x}" cy="{y}" r="16" class="ln fill-b"/>'
s+=lb(330,140,"REVIEW","lbl lbl-b")+lb(640,95,"REVIEW","lbl lbl-b")
c4=s+'</svg>'
deck={"theme":"field-notes","handle":"@cbsofyalioglu","numbered":True,"kicker":"In the Arabic script,","cards":[
{"title":"One Letter, Four Forms","body":"A letter changes shape with its place in the word: alone, at the start, in the middle or at the end. So you learn each one in **four forms**.","example":"Like cursive handwriting, where one letter looks different at the start and at the end of a word.","visual":{"svg":c1}},
{"title":"Dots Make the Letter","body":"Five letters share one skeleton, and the number and position of the **dots** tell them apart. Skip a dot and you read a different letter.","example":"Like the dot on an English i: take it away and what is left is just a stroke.","visual":{"svg":c2}},
{"title":"Six Letters That Stop","body":"Six letters never join to the letter after them. The word breaks there, and the next letter starts a new **piece**.","example":"Like a bookshop sign reading كتاب: after the alif, the ب stands apart from the rest.","visual":{"svg":c3}},
{"title":"Review in Time","kicker":"This course is built so that","body":"Across 8 sections and 51 lessons, every letter and word you learn comes back on a Today page **just before you would forget it**.","example":"Like a friend quizzing you on a word on the very day it starts to slip away.","visual":{"svg":c4}}]}
json.dump(deck,open("deck.json","w"),ensure_ascii=False,indent=1)
