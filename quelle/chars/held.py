# Helden als fertige Bilder: chars/hero3d.json -> heroes.json (gepacktes PNG mit 16 Farben + Lage jedes Bildes)
import asyncio,base64,io,json,subprocess,sys,time,os
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
D=24;W,H=130,96;ROOT='/home/claude/wikinger'
only=sys.argv[1] if len(sys.argv)>1 else None;peek=len(sys.argv)>2
def pack(F,pal):
    R=[];B=[]
    for f in F:
        ys=np.where(f.any(1))[0];xs=np.where(f.any(0))[0];y0,y1,x0,x1=ys[0],ys[-1]+1,xs[0],xs[-1]+1;B.append((x0,y0,x1-x0,y1-y0))
    o=sorted(range(len(F)),key=lambda i:-B[i][3]);SW=2048;x=y=rh=0;pos=[None]*len(F)
    for i in o:
        w,h=B[i][2:]
        if x+w>SW: x=0;y+=rh;rh=0
        pos[i]=(x,y);x+=w;rh=max(rh,h)
    A=np.zeros((y+rh,SW),np.uint8)
    for i,f in enumerate(F):
        x0,y0,w,h=B[i];px,py=pos[i];A[py:py+h,px:px+w]=f[y0:y0+h,x0:x0+w];R+=[int(px),int(py),int(w),int(h),int(x0),int(y0)]
    im=Image.fromarray(A,'P');P=[0,0,0,24,30,34]+pal;im.putpalette(P+[0]*(768-len(P)));b=io.BytesIO();im.save(b,'PNG',transparency=0,bits=8 if len(P)>48 else 4);return b.getvalue(),R,A.shape
async def main():
    srv=subprocess.Popen([sys.executable,'-m','http.server','8766','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    fn=ROOT+'/heroes.json';out=json.load(open(fn)) if os.path.exists(fn) else {}
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
            for id in ([only] if only else ['holz','jagd','skalde']):
                pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',e));await pg.goto('http://127.0.0.1:8766/chars/held.html');await pg.wait_for_function('window.ready');I=await pg.evaluate(f"load('{id}')");n=I['n'];print(id,n,I['N'])
                if peek:
                    pal=np.array([[60,74,72],[24,30,34]]+[I['P'][i:i+3] for i in range(0,len(I['P']),3)],np.uint8);S=[int(x) for x in sys.argv[2].split(',')];dirs=[0,3,6,9,12,18];sh=np.zeros((len(dirs)*H,len(S)*W),np.uint8)
                    for j,d in enumerate(dirs):
                        for i,s in enumerate(S): sh[j*H:(j+1)*H,i*W:(i+1)*W]=np.frombuffer(base64.b64decode(await pg.evaluate(f"bake({d*n+s},{d*n+s+1},{D})")),np.uint8).reshape(H,W)
                    im=Image.fromarray(pal[sh]);im.resize((im.width*2,im.height*2),0).save('/home/claude/shots/held.png');continue
                tot=n*D+20;F=[];t=time.time()
                for a in range(0,tot,60):
                    z=min(tot,a+60);F+=list(np.frombuffer(base64.b64decode(await pg.evaluate(f"bake({a},{z},{D})")),np.uint8).reshape(z-a,H,W))
                png,R,sz=pack(F,I['P']);out[id]=dict(png=base64.b64encode(png).decode(),r=R,n=n,d=D,s=I['N'],p=I['N2'],stride=I['stride'],idle=I['dur']['idle'],sieg=I['dur']['sieg'],tot=I['dur']['tot']);print(len(F),sz,len(png)//1024,'KB',round(time.time()-t),'s');await pg.close()
            await b.close()
    finally: srv.terminate()
    if not peek: json.dump(out,open(fn,'w'),separators=(',',':'));print(os.path.getsize(fn)//1024,'KB')
asyncio.run(main())
