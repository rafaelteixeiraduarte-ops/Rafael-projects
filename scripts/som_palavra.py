# Instrumentos usados nas trilhas originais da série "Palavra" (20 s por padrão, 48 kHz).
import os, subprocess, wave
import numpy as np
R=48000; T=int(os.environ.get('TEMPO',20)); N=R*T; t=np.arange(N)/R; rng=np.random.default_rng(3)
m=np.zeros((N,2)); hz=lambda n:440*2**((n-69)/12)
def soma(s,x,pan=.5):
    i=int(s*R); x=x[:N-i]; m[i:i+len(x),0]+=x*np.cos(pan*np.pi/2); m[i:i+len(x),1]+=x*np.sin(pan*np.pi/2)
def nota(s,n,v=.2,d=3.0):
    k=np.arange(int(d*R))/R; f=hz(n)
    x=np.sin(2*np.pi*f*k)*np.exp(-k*1.7)+.28*np.sin(4*np.pi*f*k)*np.exp(-k*4)+.12*np.sin(2*np.pi*5.4*f*k)*np.exp(-k*16)
    soma(s,v*x*np.minimum(k/.004,1)*np.minimum((d-k)/.1,1),.36+(n%7)*.045)
def pad(s,d,ns,v=.045):
    k=np.arange(int(d*R))/R; e=np.clip(k/1.4,0,1)*np.clip((d-k)/1.4,0,1)
    for n in ns:
        for q in(-.05,.05): soma(s,v*e*(np.sin(2*np.pi*hz(n+q)*k)+.2*np.sin(4*np.pi*hz(n+q)*k)),.5+q*6)
def ruido(largura,v,env,pan=.5):
    soma(0,v*np.convolve(rng.normal(size=N),np.ones(largura)/largura,'same')*env,pan)
def clique(s,f=1800,v=.1,d=.05,pan=.5):
    k=np.arange(int(d*R))/R; soma(s,v*np.sin(2*np.pi*f*k)*np.exp(-k*110),pan)
def salva(nome):
    seco=m.copy()
    for d,g in[(.13,.26),(.23,.21),(.37,.16),(.55,.11)]:
        i=int(d*R); m[i:]+=g*seco[:-i,::-1]
    m[:]=m*np.clip((T-t)/.9,0,1)[:,None]; m[:]*=.7/np.abs(m).max()
    b=f'public/tmp-{nome}.wav'
    with wave.open(b,'wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
    med=subprocess.run(['ffmpeg','-i',b,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
    i=float([l for l in med.splitlines() if ' I:' in l][-1].split()[1])
    subprocess.run(['ffmpeg','-v','error','-y','-i',b,'-af',f'volume={-13.8-i}dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le',f'public/{nome}.wav'],check=True)
    os.remove(b)
