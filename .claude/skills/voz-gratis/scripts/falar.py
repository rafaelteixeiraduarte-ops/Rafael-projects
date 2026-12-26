#!/usr/bin/env python3
"""Fala em português do Brasil com o Kokoro, grátis e sem internet depois de instalado.
Uso: python3 falar.py "Texto" -o saida.wav [--voz galocha|dora|alex|santa] [--velocidade 1.0]
     python3 falar.py --arquivo roteiro.txt -o saida.wav
Gera também saida.json com o início e o fim de cada frase (para legendas e boca)."""
import os, sys
DIR=os.environ.get("KOKORO_VOZ_DIR",os.path.expanduser("~/.cache/kokoro-voz"))
PY=f"{DIR}/venv/bin/python"
if not os.path.exists(f"{DIR}/kokoro-multi-lang-v1_0/.ok"):
    sys.exit("Kokoro não instalado. Rode: bash "+os.path.join(os.path.dirname(os.path.abspath(__file__)),"instalar.sh"))
if os.path.realpath(sys.prefix)!=os.path.realpath(f"{DIR}/venv"): os.execv(PY,[PY,*sys.argv])
import argparse, json, re, wave
import numpy as np, onnxruntime as ort, espeakng_loader, pyworld as pw
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
from scipy.signal import resample_poly
FS=24000; M=f"{DIR}/kokoro-multi-lang-v1_0"
# voz: (número no modelo, tom médio em Hz ou None, timbre, vivacidade)
VOZES={"dora":(42,None,1,1),"alex":(43,None,1,1),"santa":(44,None,1,1),"galocha":(42,240,1.15,1.25)}

def personagem(x,tom,timbre,viva):
    x=x.astype(float); f,t=pw.harvest(x,FS); sp=pw.cheaptrick(x,f,t,FS); ap=pw.d4c(x,f,t,FS); n=sp.shape[1]
    if not (f>0).any(): return x
    p=np.clip(np.arange(n)/timbre,0,n-1); i=p.astype(int); r=p-i
    w=lambda A:np.ascontiguousarray(A[:,i]*(1-r)+A[:,np.minimum(i+1,n-1)]*r)
    m=171.0  # tom médio natural da Dora; fixo para o tom não variar de frase em frase
    return pw.synthesize(np.where(f>0,tom*(np.maximum(f,1)/m)**viva,0),np.exp(w(np.log(sp+1e-16))),w(ap),FS)

class Kokoro:
    def __init__(s):
        EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        s.g=EspeakBackend("pt-br",preserve_punctuation=True,with_stress=True,tie="^",language_switch="remove-flags")
        s.tok={}
        for l in open(f"{M}/tokens.txt",encoding="utf8"):
            k,v=l.rstrip("\n").rsplit(" ",1); s.tok[k or " "]=int(v)
        s.s=ort.InferenceSession(f"{M}/model.onnx"); s.v=np.fromfile(f"{M}/voices.bin","<f4").reshape(-1,510,256)
    def frase(s,txt,voz,vel):
        n,tom,tb,vv=VOZES[voz]; p=s.g.phonemize([txt])[0].strip()
        for a,b in (("t^ʃ","ʧ"),("d^ʒ","ʤ"),("t^s","ʦ"),("d^z","ʣ"),("^","")): p=p.replace(a,b)
        fora={c for c in p if c not in s.tok}
        if fora: print("aviso: sons ignorados:",fora,file=sys.stderr)
        ids=[s.tok[c] for c in p if c in s.tok]
        if not ids: return np.zeros(0)
        if len(ids)>500: sys.exit(f"Frase longa demais, divida com ponto: {txt[:60]}...")
        x=s.s.run(None,{"tokens":np.array([[0,*ids,0]],"int64"),"style":s.v[n][len(ids)][None],"speed":np.array([vel],"f4")})[0].ravel()
        a=np.where(np.abs(x)>.01)[0]; x=x[max(0,a[0]-480):a[-1]+1200]   # tira silêncio das pontas
        return personagem(x,tom,tb,vv) if tom else x

def main():
    a=argparse.ArgumentParser(); a.add_argument("texto",nargs="?"); a.add_argument("--arquivo"); a.add_argument("-o","--saida",required=True)
    a.add_argument("--voz",choices=VOZES,default="dora"); a.add_argument("--velocidade",type=float,default=1.0); a.add_argument("--pausa",type=float,default=.28)
    o=a.parse_args(); txt=open(o.arquivo,encoding="utf8").read() if o.arquivo else o.texto
    if not txt or not txt.strip(): a.error("faltou o texto")
    fr=[f.strip() for f in re.split(r"(?<=[.!?…])\s+|\n+",txt) if re.search(r"\w",f)]
    k=Kokoro(); pcs=[];tempos=[];t=0
    for f in fr:
        x=k.frase(f,o.voz,o.velocidade); d=len(x)/FS; tempos.append({"texto":f,"inicio":round(t,3),"fim":round(t+d,3)})
        pcs+=[x,np.zeros(int(o.pausa*FS))]; t+=d+int(o.pausa*FS)/FS
    y=np.concatenate(pcs[:-1]); y=resample_poly(y,2,1); y*=.89/np.abs(y).max()
    os.makedirs(os.path.dirname(os.path.abspath(o.saida)),exist_ok=True)
    with wave.open(o.saida,"wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes((y*32767).astype("<i2").tobytes())
    json.dump({"voz":o.voz,"duracao":round(len(y)/48000,3),"frases":tempos},open(os.path.splitext(o.saida)[0]+".json","w"),ensure_ascii=False,indent=1)
    print(f"{o.saida}: {len(y)/48000:.1f} s, {len(fr)} frases, voz {o.voz}")
main()
