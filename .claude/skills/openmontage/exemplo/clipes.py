import json,wave,numpy as np,subprocess,sys
A='openmontage/projects/curiosidades-capivara/assets/'
F=json.load(open(A+'audio/fala.json'))['frases'];ini=lambda i:round(F[i]['inicio']-.12,2);fim=ini(5)+3.4
subprocess.run(['ffmpeg','-v','error','-y','-i',A+'audio/fala.wav','-af','loudnorm=I=-14.5:TP=-1.5','-ar','48000',A+'audio/fala-alta.wav'],check=True)
with wave.open(A+'audio/fala.wav') as w: x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
n=round(fim*30)+6;x=np.pad(x,(0,n*1600))[:n*1600].reshape(n,1600);q=np.sqrt((x**2).mean(1));q=np.clip(q/np.percentile(q[q>.02],85),0,1)
json.dump(dict(boca=[round(float(v),2) for v in q],quadro=[round(ini(2)*30),round(ini(5)*30)],trocas=[round(ini(i)*30) for i in (2,3,4)]),open(sys.argv[1]+'/narra.json','w'))
if len(sys.argv)>2:
    c=[0,ini(2),ini(3),ini(4),ini(5),fim]
    ps=[subprocess.Popen(['ffmpeg','-v','error','-y','-ss',str(c[i]),'-t',str(c[i+1]-c[i]+.15),'-i',sys.argv[2],'-an','-crf','16','-preset','veryfast',f'{A}video/c{i}.mp4']) for i in range(5)]
    [p.wait() for p in ps]
