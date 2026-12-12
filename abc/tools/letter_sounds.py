"""Jenny 음성이 천천히 읽은 단어(tools/voice)에서 글자 소리(파닉스)만 잘라 만든다.
사용: letter_sounds.py <출력 폴더>   (구간은 ms, voice/*.mp3가 바뀌면 다시 재야 한다)"""
import wave,numpy as np,os,sys,subprocess,tempfile,imageio_ffmpeg
SR=22050
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def wr(f,x,g=.8):
    x=x/np.max(np.abs(x))*g
    x=np.concatenate([np.zeros(int(.03*SR)),x,np.zeros(int(.08*SR))])
    w=wave.open(f,'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
def fade(x,a,b):
    x=x.copy();a=int(a*SR/1000);b=int(b*SR/1000)
    x[:a]*=np.linspace(0,1,a);x[-b:]*=.5+.5*np.cos(np.linspace(0,np.pi,b));return x
def seg(f,a,b):x=rd(f'{SRC}/{f}.wav');return x[int(a*SR/1000):int(b*SR/1000)]
def noise(x,ms):
    rng=np.random.default_rng(3);g=int(.05*SR);h=g//2;n=int(ms*SR/1000);o=np.zeros(n+g);w=np.sin(np.linspace(0,np.pi,g,endpoint=False))
    for i in range(0,n,h):
        p=rng.integers(0,len(x)-g);o[i:i+g]+=x[p:p+g]*w
    return o[:n]
def stretch(x,ms):  # pitch-aligned overlap-add
    g=int(.03*SR);h=g//2;n=int(ms*SR/1000);o=np.zeros(n+2*g);w=np.hanning(g+1)[:g];prev=0;tol=int(.009*SR)
    o[:g]+=x[:g]*w
    span=len(x)-g-h-2*tol
    for k,i in enumerate(range(h,n,h)):
        t=i/n*2; t=t if t<1 else 2-t
        c=tol+int(t*max(span,0)); want=x[prev+h:prev+h+g]
        best=max(range(max(0,c-tol),min(len(x)-g,c+tol)),key=lambda p:np.dot(x[p:p+len(want)],want)/(np.linalg.norm(x[p:p+g])+1e-6))
        best=min(best,len(x)-g-h);o[i:i+g]+=x[best:best+g]*w;prev=best
    return o[h:n]
SRC=tempfile.mkdtemp();V=os.path.join(os.path.dirname(os.path.abspath(__file__)),'voice')
for f in os.listdir(V):subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-i',f'{V}/{f}','-ar',str(SR),'-ac','1',f'{SRC}/{f[:-4]}.wav'],check=True)
out=sys.argv[1];os.makedirs(out,exist_ok=True)
P={'s':fade(noise(seg('S1',1310,1550),650),60,160),'f':fade(noise(seg('F1',1220,1440),600),60,160),
'm':fade(stretch(seg('M1',300,620),650),40,160),'r':fade(stretch(seg('her',450,720),600),40,160),
'n':fade(stretch(seg('n',765,930),600),50,160),'l':fade(stretch(seg('l',308,396),550),50,150),'z':fade(stretch(seg('z',310,435),600),50,150)}
v=stretch(seg('V1',770,834),600);nz=noise(seg('love',830,970),600)
P['v']=fade(v/np.max(np.abs(v))+.15*nz[:len(v)]/np.max(np.abs(nz)),50,150)
for k,a,b,fo in [('a',302,640,110),('e',302,620,100),('i',283,490,60),('o',302,680,120),('u',302,488,60)]:P[k]=fade(seg(k,a,b),3,fo)
for k,a,b,fo in [('p',296,420,45),('t',288,418,45),('c',288,418,45),('d',296,420,70),('g',300,440,75),('b',314,430,70),('h',300,455,60),('j',284,430,70),('w',318,540,90),('y',292,500,90),('q',288,580,100),('x',805,1095,40)]:P[k]=fade(seg(k,a,b),3,fo)
P['k']=P['c']
for k,x in P.items():wr(f'{out}/{k}.wav',x,.45 if k in 'sfz' else .8)
