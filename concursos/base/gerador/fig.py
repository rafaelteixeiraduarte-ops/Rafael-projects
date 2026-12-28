import json,itertools,re
D=json.load(open('node_modules/@iconify-json/fluent-emoji/icons.json'));_n=itertools.count()
def fig(n,cl='f'):
    d=D['icons'].get(n) 
    if d is None:
        a=D.get('aliases',{}).get(n); assert a,('sem figura',n); d=D['icons'][a['parent']]
    b=d['body'];k=f'g{next(_n)}_'
    b=re.sub(r'id="([^"]+)"',lambda m:f'id="{k}{m[1]}"',b);b=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{k}{m[1]})',b);b=re.sub(r'href="#([^"]+)"',lambda m:f'href="#{k}{m[1]}"',b)
    return f'<svg aria-hidden="true" class="{cl}" viewBox="0 0 {d.get("width",32)} {d.get("height",32)}">{b}</svg>'
# centro | ramo: linhas
F='''input-latin-letters
plus: puzzle-piece cross-mark
test-tube: mans-shoe house right-arrow
alarm-clock: eight-oclock crescent-moon hourglass-not-done
prohibited: running-shoe footprints speech-balloon nesting-dolls
balance-scale: older-person identification-card chequered-flag
mouse-trap: house-with-garden five-oclock backhand-index-pointing-down
---
handshake
magnifying-glass-tilted-left: red-question-mark scissors crown
1st-place-medal: ghost hourglass-done steering
nesting-dolls: ticket house-with-garden spiral-calendar
left-right-arrow: student older-person backhand-index-pointing-up
chameleon: paperclip package folded-hands
moai: minus sleeping-face no-entry
---
fountain-pen
stop-sign: broken-chain cross-mark
scissors: puzzle-piece wastebasket
megaphone: waving-hand cityscape thought-balloon
counterclockwise-arrows-button: globe-showing-americas pinching-hand
construction: raised-hand link check-mark-button
bell: loudspeaker brick speech-balloon
---
magnet
bullseye: scroll popcorn star money-bag
broom: police-car-light red-heart calendar
brain: spiral-calendar memo ring-buoy
balance-scale: hot-beverage cross-mark
incoming-envelope: envelope loudspeaker credit-card
right-arrow-curving-left: necktie clapper-board open-book
---
performing-arts
left-arrow: no-entry link stopwatch nesting-dolls
right-arrow: speech-balloon seat
crystal-ball: calendar envelope cross-mark
butterfly: hammer eyes
mirror: hammer-and-wrench wrapped-gift handshake
eyes: key round-pushpin crown
---
classical-building
world-map: birthday-cake balance-scale houses
raising-hands: office-worker calendar ballot-box-with-ballot
pencil: raised-hand check-mark-button hourglass-done
judge: fifteen shushing-face cross-mark
necktie: spiral-calendar airplane-departure repeat
mouse-trap: magnifying-glass-tilted-left warning
---
identification-card
door: writing-hand briefcase seedling
counterclockwise-arrows-button: balance-scale older-person back-arrow
beach-with-umbrella: palm-tree scissors money-with-wings
baby-bottle: pregnant-woman teddy-bear trophy
warning: megaphone pause necktie
police-car-light: running calendar
---
mountain
compass: canoe horse sunrise-over-mountains
chart-increasing: church scroll cityscape
hot-beverage: seedling cow factory
broken-chain: national-park factory-worker cross-mark
world-map: beach-with-umbrella office-building cheese-wedge
station: locomotive bridge-at-night military-medal
---
shield
star: office-worker necktie national-park
sparkles: dove lifebuoy bicycle handshake balance-scale
clipboard: graduation-cap flexed-biceps check-mark-button
bar-chart: house-with-garden houses cityscape
magnifying-glass-tilted-left: detective ear balance-scale
scroll: glowing-star cross-mark railway-track'''
F=F.replace('steering','automobile').replace('chameleon','rainbow').replace('fifteen','spiral-calendar').replace('repeat','counterclockwise-arrows-button').replace('pause ','stop-sign ').replace('running calendar','dashing-away calendar').replace('lifebuoy','ring-buoy')
FIG=[]
for b in F.split('---'):
    l=b.strip().split('\n');FIG.append((l[0],[(x.split(': ')[0],x.split(': ')[1].split()) for x in l[1:]]))
