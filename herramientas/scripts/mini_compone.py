import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/home/user/Videos explicativos/_horizontal/motor/fuentes/bricolage-700.ttf'
B='/home/user/Videos explicativos/personaje/imagenes-bolt/transparente/'
def caja(n, l1, l2, bolt, out, fondo):
    W,H=1280,720
    bg=Image.open(fondo).convert('RGB').resize((W,H))
    bg=bg.resize((int(W*1.08),int(H*1.08))).crop((int(W*0.08),int(H*0.04),int(W*1.08),int(H*1.04)))
    # oscurecer izquierda
    g=Image.new('L',(W,H)); d=ImageDraw.Draw(g)
    for x in range(W): d.line([(x,0),(x,H)],fill=int(max(0,min(240,330-x*0.33))))
    bg=Image.composite(Image.new('RGB',(W,H),(12,8,6)),bg,g)
    zona=bg.crop((0,120,820,450)).filter(ImageFilter.GaussianBlur(14)); m=Image.new('L',zona.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,zona.width,zona.height],radius=40,fill=255); m=m.filter(ImageFilter.GaussianBlur(30)); bg.paste(Image.blend(zona,Image.new('RGB',zona.size,(10,7,5)),0.45),(0,120),m)
    im=bg.convert('RGBA'); d=ImageDraw.Draw(im)
    # Bolt
    b=Image.open(B+bolt).convert('RGBA'); bb=b.getbbox(); b=b.crop(bb)
    h=640; b=b.resize((int(b.width*h/b.height),h))
    glow=Image.new('RGBA',im.size,(0,0,0,0)); gb=Image.new('RGBA',b.size,(255,80,170,255)); glow.paste(gb,(W-b.width-20,H-h+10),b); glow=glow.filter(ImageFilter.GaussianBlur(22))
    im=Image.alpha_composite(im,glow); im.paste(b,(W-b.width-20,H-h+10),b); d=ImageDraw.Draw(im)
    # chapa
    f1=ImageFont.truetype(F,34); t=f'GÉNESIS · EP. {n}'
    w=d.textlength(t,font=f1); d.rounded_rectangle([40,38,40+w+40,38+58],radius=14,fill=(192,139,255)); d.text((60,44),t,font=f1,fill=(20,10,30))
    # titulo
    def ajusta(txt,maxw,size):
        while size>40:
            f=ImageFont.truetype(F,size)
            if d.textlength(txt,font=f)<=maxw: return f
            size-=4
        return ImageFont.truetype(F,size)
    maxw=W-b.width-40-60
    fa=ajusta(l1,maxw,120); fb=ajusta(l2,maxw,130)
    y=170
    for txt,f,col in [(l1,fa,(255,255,255)),(l2,fb,(255,194,59))]:
        d.text((44,y),txt,font=f,fill=col,stroke_width=8,stroke_fill=(0,0,0)); y+=f.size+18
    f3=ImageFont.truetype(F,30); d.text((46,H-70),'LA BIBLIA EXPLICADA',font=f3,fill=(255,194,59),stroke_width=4,stroke_fill=(0,0,0))
    im.convert('RGB').save(out,quality=88)
L={'01':('LA CREACIÓN','¿DOS VECES?','bolt-07-sorpresa.png'),'02':('¿ERA UNA','MANZANA?','bolt-06-duda.png'),'03':('CAÍN Y ABEL','EL 1.er CRIMEN','bolt-08-enfadado.png'),
'04':('UN ARCA','ANTES QUE NOÉ','bolt-02-senala.png'),'05':('¿BABEL','EXISTIÓ?','bolt-04-investiga.png'),'06':('ABRAHAM','DEJA TODO','bolt-03-explica.png'),
'07':('¿QUÉ DESTRUYÓ','SODOMA?','bolt-07-sorpresa.png'),'08':('LA PRUEBA','MÁS DURA','bolt-06-duda.png'),'09':('GEMELOS','ENFRENTADOS','bolt-08-enfadado.png'),'10':('DE ESCLAVO','A GOBERNADOR','bolt-05-celebra.png')}
SP='/tmp/claude-0/s/810355616166/scratchpad/mini/'
for n,(a,b_,bo) in L.items(): caja(int(n),a,b_,bo,SP+f'mini{n}.jpg',SP+f'fondo{n}.png')
from PIL import Image as I
sh=I.new('RGB',(1280*2//2*1,720*5//2))
th=[I.open(SP+f'mini{n}.jpg').resize((640,360)) for n in L]
sh=I.new('RGB',(1280,1800))
for i,t in enumerate(th): sh.paste(t,((i%2)*640,(i//2)*360))
sh.save(SP+'hoja_minis.jpg',quality=80)
