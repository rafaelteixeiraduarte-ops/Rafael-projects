# Gera a trilha do vídeo Pezinho (música suave + zumbido da máquina). Uso: python3 scripts/pezinho-audio.py
import math, random, struct, wave
SR=44100; DUR=70; N=SR*DUR
b=[0.0]*N
def pluck(t,f,a,d=1.6):
    s=int(t*SR)
    for i in range(int(d*SR)):
        if s+i>=N: break
        x=i/SR
        b[s+i]+=a*min(1,i/200)*math.exp(-3.2*x)*(math.sin(6.2832*f*x)+.35*math.sin(12.566*f*x)*math.exp(-4*x))
def m(n): return 440*2**((n-69)/12)
ch=[[48,60,64,67,71],[45,57,60,64,67],[41,57,60,65,69],[43,59,62,65,67]]
beat=60/92; t=0; k=0
while t<DUR-3:
    c=ch[(k//8)%4]
    if k%8 in(0,5): pluck(t,m(c[0]),.22,1.4)
    if k%8!=5: pluck(t,m(c[1+[0,2,1,3,2,0,3,1][k%8]]+12),.085)
    t+=beat/2; k+=1
# zumbido: mesmos tempos das cenas (segundos)
for s,e in [(8.0,10.0),(19.7,24.0),(25.0,34.7),(37.0,44.4),(47.2,52.6),(58.3,61.1)]:
    for i in range(int(s*SR),int(e*SR)):
        x=i/SR; g=min(1,(x-s)*8,(e-x)*8)
        b[i]+=.03*g*sum(math.sin(6.2832*110*h*x)/h for h in(1,2,3,5))
for i in range(N):
    b[i]*=min(1,(N-i)/(SR*2.5))
p=max(map(abs,b))
with wave.open('public/pezinho-trilha.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
    w.writeframes(b''.join(struct.pack('<h',int(v/p*20000)) for v in b))
