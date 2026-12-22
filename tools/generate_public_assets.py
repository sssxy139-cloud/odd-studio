
import base64, random, io, json, math, pathlib
from PIL import Image,ImageDraw,ImageFont
P=pathlib.Path(__file__).resolve().parents[1]
random.seed(23)
palette=['#e7b63f','#2e6748','#d84c41','#f0e0ba','#4784b4','#c9a4bd','#20384b','#f3a4ab']
def rgb(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))
font='/System/Library/Fonts/Supplemental/Arial Bold.ttf'
def t(d,xy,s,size,color): d.text(xy,s,font=ImageFont.truetype(font,size),fill=color,anchor='mm')
def star(d,cx,cy,r,color):
 d.polygon([(cx+math.cos(-math.pi/2+i*math.pi/4)*r*(1 if i%2==0 else .28),cy+math.sin(-math.pi/2+i*math.pi/4)*r*(1 if i%2==0 else .28)) for i in range(8)],fill=color)
def tile(w,h,kind):
 im=Image.new('RGB',(w,h),palette[(kind+3)%8]);d=ImageDraw.Draw(im)
 for i in range(35):
  x=random.randrange(w); y=random.randrange(h);r=random.randint(10,55);d.ellipse((x-r,y-r,x+r,y+r),outline=palette[(kind+1)%8],width=2)
 d.rectangle((24,24,w-24,h-24),outline='#f7e9ca',width=6)
 for x in range(45,w-24,48): d.rectangle((x,35,x+22,56),fill=palette[(kind+2)%8])
 cx=w/2;cy=h*.48;r=min(w,h)*.32
 if kind==0: # CD
  d.ellipse((cx-r,cy-r,cx+r,cy+r),fill='#f1ddb8',outline='#5b637c',width=8)
  for a in range(0,360,30): d.arc((cx-r+10,cy-r+10,cx+r-10,cy+r-10),a,a+23,fill=palette[(a//30)%8],width=15)
  d.ellipse((cx-26,cy-26,cx+26,cy+26),fill='#283e52')
 elif kind==1: # abstract mountain sky not wallpaper
  d.ellipse((w*.64,h*.22,w*.82,h*.40),fill='#f2d569')
  d.polygon([(0,h*.75),(w*.3,h*.4),(w*.55,h*.76),(w*.8,h*.48),(w,h*.7),(w,h),(0,h)],fill='#315c68')
 elif kind==2: # train
  d.rectangle((35,cy-r*.6,w-35,cy+r*.6),fill='#f5c65b',outline='#283b3b',width=9)
  for x in range(50,w-90,100): d.rounded_rectangle((x,cy-r*.4,x+75,cy+r*.18),radius=10,fill='#194e62')
  for x in [w*.22,w*.76]:d.ellipse((x-30,cy+r*.45,x+30,cy+r*.8),fill='#322c30')
 elif kind==3 or kind==4:
  for x,y in [(cx-r*.3,cy),(cx+r*.3,cy+r*.1)]:
   d.ellipse((x-r*.54,y-r*.54,x+r*.54,y+r*.54),fill='#c53a35',outline='#f1a647',width=6)
   d.polygon([(x,y-r*.5),(x-r*.3,y-r*.72),(x+r*.36,y-r*.64)],fill='#426b38')
 elif kind==5 or kind==6:
  d.rounded_rectangle((cx-r,cy-r,cx+r,cy+r),radius=35,fill='#254e72',outline='#e5b94b',width=10)
  for x in range(int(cx-r*.7),int(cx+r*.7),27):d.line((x,cy-r*.7,x,cy+r*.7),fill='#d4d2c4',width=5)
 elif kind==7:
  d.rounded_rectangle((cx-r,cy-r*.65,cx+r,cy+r*.65),radius=28,fill='#373f50',outline='#ede7c6',width=12)
  d.rectangle((cx-r*.7,cy-r*.38,cx+r*.7,cy+r*.32),fill='#a8c6b3')
 else:
  for y in range(80,h-80,22):d.line((35,y,w-35,y),fill='#526d83',width=2)
  d.rounded_rectangle((cx-r,cy-r*.45,cx+r,cy+r),radius=40,outline='#dfac52',width=10)
 t(d,(cx,h*.15),['SIDE A','SKY CLUB','DAY TRIP','FRESH','MARKET','ODD MART','GRAB','PRESS','1999','POCKET'][kind],max(20,w//13),'#f7e9ca')
 star(d,w*.82,h*.82,35,'#f9cb50');return im
def mosaic(w,h,nx,ny,kinds):
 im=Image.new('RGB',(w,h),'#ece1c9')
 for k,kind in enumerate(kinds):
  x0=round(w*(k%nx)/nx);x1=round(w*(k%nx+1)/nx);y0=round(h*(k//nx)/ny);y1=round(h*(k//nx+1)/ny); im.paste(tile(x1-x0,y1-y0,kind),(x0,y0))
 return im
def sticker(n,i):
 im=Image.new('RGBA',(n,n),(0,0,0,0));d=ImageDraw.Draw(im);r=n*.31;cx=n/2;cy=n/2
 c=palette[i%8];d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=c,outline='#fff3d0',width=9)
 if i==8: # black cat
  d.ellipse((70,90,n-70,n-50),fill='#25242a'); d.polygon([(85,130),(85,43),(145,103)],fill='#25242a'); d.polygon([(n-85,130),(n-85,43),(n-145,103)],fill='#25242a')
  for x in (cx-45,cx+45):d.ellipse((x-20,cy-10,x+20,cy+15),fill='#d8b444');d.ellipse((x-4,cy-10,x+4,cy+15),fill='#15171c')
  d.polygon([(cx-8,cy+35),(cx+8,cy+35),(cx,cy+45)],fill='#d66355')
 elif i==1:
  d.ellipse((60,110,n-60,198),fill='#bd3034');d.line((65,155,n-65,155),fill='#fbc2a9',width=8)
 elif i==2:
  d.ellipse((45,95,n-45,220),fill='#f6ead0');d.ellipse((cx-48,cy-48,cx+48,cy+48),fill='#384852');d.ellipse((cx-14,cy-14,cx+14,cy+14),fill='#172329')
 elif i in (3,5,7,11):
  for a in range(0,360,60):
   x=cx+math.cos(math.radians(a))*r*.65;y=cy+math.sin(math.radians(a))*r*.65
   d.ellipse((x-r*.44,y-r*.44,x+r*.44,y+r*.44),fill=['#ec6f42','#cb414c','#e0ddb6','#b63146'][[3,5,7,11].index(i)],outline='#f8e6c7',width=3)
  d.ellipse((cx-20,cy-20,cx+20,cy+20),fill='#283c37')
 elif i in (6,14):
  d.ellipse((cx-76,cy-76,cx+76,cy+76),fill='#d9ad56');d.ellipse((cx-120,cy-40,cx+120,cy+40),outline='#f7eacd',width=12)
 elif i in (9,12,15):
  d.rounded_rectangle((60,72,n-60,n-70),radius=24,fill='#303e4f',outline='#e6c46b',width=10);d.rectangle((82,98,n-82,n-115),fill='#acd0bd')
 else:
  star(d,cx,cy,r*.8,'#f5e7bf')
 return im
def sprite(size,grid,start):
 im=Image.new('RGBA',(size,size),(0,0,0,0))
 for k in range(grid*grid):
  x0=round(size*(k%grid)/grid);y0=round(size*(k//grid)/grid)
  n=round(size/grid); a=sticker(n,k+start);im.paste(a,(x0,y0))
 return im
def webp(im):
 f=io.BytesIO();im.save(f,'WEBP',quality=88);return 'data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()
photos=[mosaic(1586,992,2,1,[0,1]),mosaic(1942,809,3,1,[2,3,4]),mosaic(1122,1402,2,2,[5,6,7,8]),mosaic(1122,1402,1,1,[9])]
(P/'photos.js').write_text('window.oddPhotos='+json.dumps([webp(im) for im in photos])+';\n')
(P/'stickers.js').write_text('window.oddPhotos.push('+','.join(json.dumps(webp(im)) for im in [sprite(1254,4,0),sprite(1254,3,16)])+');\n')

