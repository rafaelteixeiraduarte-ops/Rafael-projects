import json,os,sys
from pathlib import Path
sys.path.insert(0,os.getcwd())
from tools.tool_registry import registry
P=Path('projects/curiosidades-capivara').resolve(); A=P/'assets'
F=json.loads((A/'audio/fala.json').read_text())['frases']; ini=lambda i:round(F[i]['inicio']-.12,2)
cap=[]
for f in F:   # tempo da frase é medido; o de cada palavra é estimado pelo tamanho
    w=f['texto'].split(); tot=sum(len(x)+1 for x in w); t=f['inicio']
    for i,x in enumerate(w):
        d=(f['fim']-f['inicio'])*(len(x)+1)/tot; cap.append(dict(word=x,startMs=round(t*1000),endMs=round((t+d)*1000),pageBreakAfter=i==len(w)-1)); t+=d
v=lambda n:str(A/'video'/n)
T=dict(primaryColor='#1C8A80',accentColor='#E0560B',backgroundColor='#FFF0C4',surfaceColor='#FFE3A3',textColor='#4A2B45',mutedTextColor='#7A4A6B',headingFont='Space Grotesk',bodyFont='Space Grotesk',monoFont='monospace',chartColors=['#35B7A6','#F98D52','#FFC928','#F59BB0','#83CDEC'],springConfig=dict(damping=14,stiffness=120,mass=1),transitionDuration=.3,captionHighlightColor='#FFD83D',captionBackgroundColor='rgba(74,43,69,0.92)')
ed=dict(renderer_family='explainer-data',themeConfig=T,tailPaddingSeconds=0,cuts=[
 dict(id='oi',source='',type='text_card',text=' ',backgroundVideo=v('c0.mp4'),backgroundOverlay=0,in_seconds=0,out_seconds=ini(2)),
 dict(id='maior',backgroundVideo=v('c1.mp4'),backgroundOverlay=0,source='',type='stat_card',stat='Nº 1',subtitle='o maior roedor do mundo',in_seconds=ini(2),out_seconds=ini(3)),
 dict(id='peso',backgroundVideo=v('c2.mp4'),backgroundOverlay=0,source='',type='stat_card',stat='+60 kg',subtitle='pode pesar uma capivara adulta',in_seconds=ini(3),out_seconds=ini(4)),
 dict(id='folego',backgroundVideo=v('c3.mp4'),backgroundOverlay=0,source='',type='stat_card',stat='5 min',subtitle='sem respirar debaixo d\'água',in_seconds=ini(4),out_seconds=ini(5)),
 dict(id='fim',source='',type='text_card',text=' ',backgroundVideo=v('c4.mp4'),backgroundOverlay=0,in_seconds=ini(5),out_seconds=ini(5)+3.4)],
 overlays=[],captions=cap,captionStyle=dict(wordsPerPage=5,fontSize=58,bottomOffset=36),captionProps=dict(color='#FFFFFF'),
 audio=dict(narration=dict(src=str(A/'audio/fala-alta.wav'),volume=1),music=dict(src=str(A/'music/trilha.wav'),volume=.13,loop=True,fadeInSeconds=.3,fadeOutSeconds=.8)))
(P/'artifacts').mkdir(exist_ok=True); (P/'artifacts/edit_decisions.json').write_text(json.dumps(ed,ensure_ascii=False,indent=1))
registry.discover()
r=registry.get('video_compose').execute(dict(operation='remotion_render',edit_decisions=ed,output_path=str(P/'renders/final.mp4'),remotion_concurrency=4,remotion_browser_executable=sys.argv[1]))
print(r.success,r.error,r.duration_seconds)
