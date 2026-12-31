"""앱에 쓰는 모든 소리를 만들어 audio.js 한 파일로 묶는다 (Mac, 인터넷 필요).
영어는 Jenny, 한국어는 선희 (edge-tts 신경망 음성)를 KID배 높여 남자아이 음색으로 바꾼다.
기성 아이 음성(en-US-Ana)은 발음이 뭉개져 파닉스에 맞지 않았다.
사용: ~/french-voice/venv/bin/python tools/make_audio.py   (numpy, edge-tts, imageio-ffmpeg)"""
import asyncio,subprocess,json,tempfile,os,sys,base64,string,wave
import numpy as np,edge_tts,imageio_ffmpeg
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);T=tempfile.mkdtemp();FF=imageio_ffmpeg.get_ffmpeg_exe()
d=json.loads(subprocess.check_output(['node','-e',"const d=require(process.argv[1]);console.log(JSON.stringify(d))",R+'/data.js']))
subprocess.run([sys.executable,H+'/letter_sounds.py',T+'/ph'],check=True)
KID=1.17   # 1이면 어른 목소리
EN,KO='en-US-JennyNeural','ko-KR-SunHiNeural'
jobs=[('n_'+c,EN,c.upper()+'.','-32%','+0Hz') for c in string.ascii_lowercase]
jobs+=[('w_'+w,EN,w.capitalize()+'.','-18%','+0Hz') for w in sorted({x[0] for v in d['WORDS'].values() for x in v}|{x[0] for x in d['CVC']})]
for i,x in enumerate(d['PHRASES']):
    jobs+=[(f's_{i}',EN,x[0],'-10%','+0Hz'),(f'sl_{i}',EN,x[0],'-38%','+0Hz'),(f'sk_{i}',KO,x[2],'-4%','+0Hz')]
# 말하기 단계용은 v로 시작하고 audio-speak.js에 따로 담는다 (첫 화면이 빨리 뜨게)
for n,L in (('2',d['TWO']),('3',d['SENT'])):
    for i,x in enumerate(L):jobs+=[(f'v{n}_{i}',EN,x[0][0].upper()+x[0][1:]+('' if x[0][-1] in '.!?' else '.'),'-14%','+0Hz'),(f'vk{n}_{i}',KO,x[2],'-4%','+0Hz')]
for i,x in enumerate(d['TALK']):jobs+=[(f'v5q_{i}',EN,x[0],'-8%','+0Hz'),(f'v5a_{i}',EN,x[1],'-14%','+0Hz'),(f'vk5_{i}',KO,x[3],'-4%','+0Hz')]
# 글자마다 넷째 단어부터는 audio-speak.js에 담는다
LATE={'w_'+x[0] for v in d['WORDS'].values() for x in v[3:]}-{'w_'+x[0] for v in d['WORDS'].values() for x in v[:3]}-{'w_'+x[0] for x in d['CVC']}
import re
LATE|={k for k in ['k_'+x for x in d['SAY_KO']]+['e_'+x for x in d['SAY_EN']] if re.fullmatch(r'k_(c|v|go|love|dare|done|day|use|hear|schrep|pat|vin|run)\d+|k_run[a-z]+|k_again\d+|e_l\d+',k)}   # 칭찬 백 가지도 뒤에 받는다
jobs+=[(f'vs_{i}',EN,x[0].upper()+x[1:]+'.','-18%','+0Hz') for i,x in enumerate(d['NAMES'])]
jobs+=[('e_'+k,EN,t,'+0%','+0Hz') for k,t in d['SAY_EN'].items()]
jobs+=[('k_'+k,KO,t,'-4%','+0Hz') for k,t in d['SAY_KO'].items()]
def sino(n):  # 41 -> '사십일'. 숫자로 두면 목소리가 '한 장', '마흔한 장'으로 읽는다
    n=int(n);o='';D=' 일이삼사오육칠팔구'
    for u,w in ((100,'백'),(10,'십'),(1,'')):
        q,n=divmod(n,u)
        if q:o+=('' if q==1 and w else D[q])+w
    return o
def ref(r):  # '시편 23:1' -> '시편, 이십삼 편, 일 절 말씀.'
    k,n=r.split();c,v=n.split(':');return f"{k}, {sino(c)} {'편' if k=='시편' else '장'}, "+'절부터 '.join(map(sino,v.split('-')))+'절 말씀.'
jobs+=[(f'b_{i}',KO,x[0]+' '+ref(x[1]),'-10%','+0Hz') for i,x in enumerate(d['VERSES'])]   # 성경 말씀은 audio-bible.js에 담는다
jobs+=[(f'bs_{n}',KO,f"우와, 루카스! {'이틀' if n==2 else '삼 일' if n==3 else str(n)+'일'} 연속으로 공부했어!",'-4%','+0Hz') for n in range(2,51)]   # 연속 기록
# 이미 있는 소리는 그대로 두고 없는 것만 만든다 (모두 다시: --all)
out={}
if '--all' not in sys.argv:
    out=json.loads(open(R+'/audio.js').read().strip()[len('window.AUDIO='):-1])
    if os.path.exists(R+'/audio-speak.js'):out.update(json.loads(open(R+'/audio-speak.js').read().strip()[len('Object.assign(AUDIO,'):-2]))
    if os.path.exists(R+'/audio-bible.js'):out.update(json.loads(open(R+'/audio-bible.js').read().strip()[len('Object.assign(AUDIO,'):-2]))
    jobs=[j for j in jobs if j[0] not in out]
async def fetch():
    sem=asyncio.Semaphore(4)
    async def one(k,v,t,r,p):
        async with sem:
            for a in range(5):
                try: return await edge_tts.Communicate(t,v,rate=f'{round(((1+int(r[:-1])/100)/KID-1)*100):+d}%',pitch=p).save(f'{T}/{k}.mp3')
                except Exception:
                    if a==4: raise
                    await asyncio.sleep(1+a)
    await asyncio.gather(*[one(*j) for j in jobs])
asyncio.run(fetch())
def tidy(k):  # 앞뒤 빈 소리를 잘라 바로 들리게 하고 크기를 맞춘다
    w=f'{T}/{k}.wav';subprocess.run([FF,'-y','-loglevel','error','-i',f'{T}/{k}.mp3','-ar','24000','-ac','1',w],check=True)
    f=wave.open(w);x=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(float);f.close()
    e=np.array([np.sqrt(np.mean(x[i:i+240]**2)) for i in range(0,len(x)-240,240)]);on=np.where(e>e.max()*.012)[0]
    x=x[max(0,on[0]-3)*240:(on[-1]+8)*240];x=x/np.abs(x).max()*26000;n=480;x[-n:]*=np.linspace(1,0,n)
    f=wave.open(w,'wb');f.setparams((1,2,24000,0,'NONE',''));f.writeframes(x.astype(np.int16).tobytes());f.close();return w
def add(k,w):
    f=wave.open(w);n,x=f.getframerate(),f.readframes(f.getnframes());f.close()   # 빨리 돌려 음색을 올린다 (말 빠르기는 위에서 미리 늦췄다)
    f=wave.open(w,'wb');f.setparams((1,2,round(n*KID),0,'NONE',''));f.writeframes(x);f.close()
    m=T+'/o.m4a';subprocess.run(['afconvert','-f','m4af','-d','aac@24000','-b','48000',w,m],check=True);out[k]=base64.b64encode(open(m,'rb').read()).decode()
for c in string.ascii_lowercase:'p_'+c in out or add('p_'+c,f'{T}/ph/{c}.wav')
for j in jobs:add(j[0],tidy(j[0]))
open(R+'/audio.js','w').write('window.AUDIO='+json.dumps({k:v for k,v in out.items() if k[0] not in 'vb' and k not in LATE})+';\n')
open(R+'/audio-speak.js','w').write('Object.assign(AUDIO,'+json.dumps({k:v for k,v in out.items() if k[0]=='v' or k in LATE})+');\n')
open(R+'/audio-bible.js','w').write('Object.assign(AUDIO,'+json.dumps({k:v for k,v in out.items() if k[0]=='b'})+');\n')
print(len(out),'sounds',os.path.getsize(R+'/audio.js')//1024,'KB')
