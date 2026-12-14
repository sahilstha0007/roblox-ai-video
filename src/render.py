#!/usr/bin/env python3
"""Render a blocky Roblox-style animated video: hero escapes lava, beats the boss, saves the city.
Draws every frame with Pillow (no external assets), makes a chiptune track, encodes with ffmpeg."""
import argparse, math, os, random, shutil, struct, subprocess, sys, wave
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, DUR = 1280, 720, 24, 12
GROUND = 610
BOSS_X = 2770
random.seed(42)

def font(size):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

F_TITLE, F_BIG, F_MED, F_SMALL = font(64), font(48), font(30), font(22)

def lerp(a, b, t): return a + (b - a) * t
def clamp(v, lo=0.0, hi=1.0): return max(lo, min(hi, v))
def ease(t): t = clamp(t); return t * t * (3 - 2 * t)
def seg(t, a, b): return ease((t - a) / (b - a))

# Hero path: (time, world x, height above ground)
PATH = [(0,80,0),(2.0,760,0),(3.0,1080,150),(4.0,1420,150),(5.0,1760,0),(6.5,2260,0),(7.2,2560,0),(12,2560,0)]
def hero_pos(t):
    for (t0,x0,y0),(t1,x1,y1) in zip(PATH, PATH[1:]):
        if t <= t1:
            u = seg(t, t0, t1)
            jump = 0
            # hop arc while crossing gaps (between keyframe pairs 1-2 and 4-5)
            if (x0,x1,y0,y1) in ((760,1080,0,150),(1420,1760,150,0)):
                pass
            y = lerp(y0, y1, u)
            if y0 == y1 and x1 - x0 > 250:  # run bob handled in draw; small hops:
                y += abs(math.sin(t*9)) * 6
            return lerp(x0,x1,u), y
    return PATH[-1][1], PATH[-1][2]

def block(d, x, y, w, h, front, side=None, top=None, dep=14):
    """Fake-3D block: front face + top + side."""
    side = side or front; top = top or front
    d.polygon([(x,y),(x+dep,y-dep),(x+w+dep,y-dep),(x+w,y)], fill=top)
    d.polygon([(x+w,y),(x+w+dep,y-dep),(x+w+dep,y+h-dep),(x+w,y+h)], fill=side)
    d.rectangle([x,y,x+w,y+h], fill=front, outline=(0,0,0))
    d.rectangle([x+3,y+3,x+w-3,y+h-3], outline=tuple(max(0,c-28) for c in front))

def shade(c, f): return tuple(max(0,min(255,int(v*f))) for v in c)

def draw_city(d, cam, t, night=False):
    sky_top = (28,30,80) if night else (94,178,255)
    sky_bot = (90,60,120) if night else (190,230,255)
    for i in range(H):
        u = i / H
        d.line([(0,i),(W,i)], fill=tuple(int(lerp(sky_top[c], sky_bot[c], u)) for c in range(3)))
    # sun / moon
    if not night:
        d.ellipse([W-220,50,W-110,160], fill=(255,224,92), outline=(230,190,40))
    else:
        d.ellipse([W-200,50,W-110,140], fill=(240,240,220))
        for _ in range(40):
            sx, sy = random.randint(0,W), random.randint(0,300)
            d.point((sx,sy), fill=(255,255,255))
    # clouds (parallax 0.3)
    for i in range(6):
        cx = (i*340 - cam*0.3 + t*12) % (W+300) - 150
        cy = 70 + (i%3)*55
        for ox,oy,r in ((0,0,52),(55,-14,64),(115,0,48)):
            d.ellipse([cx+ox-r, cy+oy-r//2, cx+ox+r, cy+oy+r//2], fill=(255,255,255))
    # back buildings (parallax 0.5)
    cols = [(120,130,170),(140,120,160),(100,140,150),(160,140,110)]
    heights = [260,360,220,320,280,380,240,300,340,260]
    for i,hh in enumerate(heights):
        bx = i*210 - (cam*0.5 % 210) - 60
        if bx < -220 or bx > W+40: continue
        c = cols[i % len(cols)]
        block(d, bx, GROUND-hh, 150, hh, c, shade(c,0.75), shade(c,1.18), dep=18)
        for wy in range(int(GROUND-hh+26), GROUND-30, 46):
            for wx in range(int(bx+16), int(bx+135), 40):
                lit = night and ((wy//46 + wx//40 + i) % 3 == 0)
                d.rectangle([wx,wy,wx+22,wy+28], fill=(255,220,110) if lit else (225,240,255), outline=(40,40,60))

def draw_ground(d, cam, t):
    top_y = GROUND
    d.rectangle([0,top_y,W,H], fill=(96,180,72))
    d.rectangle([0,top_y,W,top_y+16], fill=(120,205,92))
    # studs scrolling with camera
    off = cam % 64
    for x in range(-64, W+64, 64):
        for y in range(top_y+8, H-18, 44):
            xx = x - off
            d.ellipse([xx+8,y,xx+40,y+20], fill=(110,195,84), outline=(70,150,55))
    d.rectangle([0,top_y,W,top_y+3], fill=(60,130,45))

PLATFORMS = [(1020, GROUND-165, 300), (1360, GROUND-165, 320), (1720, GROUND-120, 260)]
def draw_platforms(d, cam):
    for (px, py, pw) in PLATFORMS:
        sx = px - cam
        if -pw-80 < sx < W+80:
            block(d, sx, py, pw, 34, (165,105,55), (120,75,40), (195,130,70), dep=16)
            for i in range(0, int(pw), 48):
                d.ellipse([sx+i+10, py-16, sx+i+38, py-2], fill=(185,120,62), outline=(110,70,35))

GEMS = [(1150, GROUND-220), (1480, GROUND-220), (1980, GROUND-70), (2240, GROUND-70)]
def gem(d, cx, cy, s, spin):
    w = s * abs(math.cos(spin)) + s*0.25
    pts = [(cx,cy-s),(cx+w,cy),(cx,cy+s),(cx-w,cy)]
    d.polygon(pts, fill=(60,220,255), outline=(20,140,200))
    d.polygon([(cx,cy-s),(cx+w,cy),(cx,cy)], fill=(140,240,255))
    if math.sin(spin*2) > 0.6:
        d.line([(cx-s*1.4,cy),(cx+s*1.4,cy)], fill=(255,255,200), width=3)
        d.line([(cx,cy-s*1.4),(cx,cy+s*1.4)], fill=(255,255,200), width=3)

def draw_lava(d, cam, t):
    if t < 2.2: return
    rise = seg(t, 2.2, 6.0)  # 0..1
    lvl = lerp(H+40, GROUND-40, rise * seg(t,2.2,9.5) if t < 9.5 else 1.0)
    if t > 9.5: lvl = lerp(GROUND-40, H+60, seg(t,9.5,11.0))  # lava drains after boss falls
    bub_off = cam * 0.15
    pts_top = []
    for x in range(0, W+32, 32):
        pts_top.append((x, lvl + math.sin((x+bub_off)*0.03 + t*3)*7))
    poly = pts_top + [(W,H),(0,H)]
    d.polygon(poly, fill=(240,70,20))
    d.polygon(pts_top + [(W,lvl+36),(0,lvl+36)], fill=(255,120,25))
    for i in range(14):
        bx = (i*137 - bub_off*2) % (W+80) - 40
        by = lvl + 22 + (i%4)*26 + math.sin(t*4+i)*6
        d.ellipse([bx-16,by-10,bx+16,by+14], fill=(255,190,60))
    # wave line
    for a,b in zip(pts_top, pts_top[1:]):
        d.line([a,b], fill=(255,210,80), width=5)

def draw_hero(d, sx, ground_y, t, attacking=False, waving=False, boss_down=False):
    """Blocky avatar ~170px tall. ground_y = feet line."""
    run = not (attacking or waving) and t < 7.2
    ph = t * 11 if run else 0
    leg_swing = math.sin(ph) * (26 if run else 0)
    hip_y = ground_y - 62
    # legs
    for sgn, ph2 in ((1, ph), (-1, ph+math.pi)):
        lx = sx + (-16 if sgn<0 else 10)
        ly = hip_y + (abs(math.sin(ph2))*10 if run else 0)
        fx = lx + (math.sin(ph2)*24 if run else (10 if sgn>0 else -6))
        block(d, fx-11, ly, 22, ground_y-ly-4, (40,90,220) if sgn>0 else (32,72,190), dep=6)
    # torso (red blocky shirt)
    block(d, sx-30, hip_y-78, 62, 80, (225,45,45), (170,32,32), (245,90,90), dep=10)
    # arms
    arm_y = hip_y - 70
    if attacking:
        swing = math.sin(t*14) * 0.9
        ax, ay = sx+34, arm_y + int(swing*30)
        block(d, ax, ay, 20, 62, (245,200,130), (210,165,105), (255,220,160), dep=6)
        # sword
        d.line([(ax+10, ay+58),(ax+10+int(math.sin(t*14)*40), ay+118)], fill=(210,220,235), width=8)
        d.line([(ax+10, ay+58),(ax+10+int(math.sin(t*14)*40), ay+118)], fill=(255,255,255), width=3)
        block(d, sx-58, arm_y+8, 20, 58, (245,200,130), (210,165,105), (255,220,160), dep=6)
    elif waving:
        wv = math.sin(t*10)*14
        block(d, sx+36, arm_y-56+int(wv*0.3), 20, 58, (245,200,130), (210,165,105), (255,220,160), dep=6)
        block(d, sx-58, arm_y+6, 20, 58, (245,200,130), (210,165,105), (255,220,160), dep=6)
    else:
        for sgn in (1,-1):
            ax = sx + (34 if sgn>0 else -58)
            sw = int(math.sin(ph + (0 if sgn>0 else math.pi)) * 16) if run else 0
            block(d, ax, arm_y+sw, 20, 60, (245,200,130), (210,165,105), (255,220,160), dep=6)
    # head (yellow blocky, Roblox-style face)
    hy = hip_y - 78 - 66
    block(d, sx-32, hy, 64, 64, (250,205,85), (215,172,60), (255,222,120), dep=12)
    # eyes + smile (happy) / determined (attack) / wow (boss down)
    ex1, ex2, ey = sx-14, sx+10, hy+26
    if attacking:
        for ex in (ex1, ex2): d.rectangle([ex,ey,ex+10,ey+16], fill=(25,25,25))
        d.line([(ex1-4,ey-8),(ex1+14,ey-2)], fill=(25,25,25), width=4)
        d.line([(ex2+14,ey-8),(ex2-4,ey-2)], fill=(25,25,25), width=4)
    elif boss_down:
        for ex in (ex1, ex2): d.ellipse([ex,ey,ex+12,ey+14], fill=(25,25,25))
        d.ellipse([sx-8,hy+44,sx+10,hy+58], fill=(120,50,20))
    else:
        for ex in (ex1, ex2): d.ellipse([ex,ey,ex+10,ey+16], fill=(25,25,25))
        d.arc([sx-16,hy+34,sx+18,hy+58], start=15, end=165, fill=(25,25,25), width=4)
    # cap
    d.rectangle([sx-34,hy-12,sx+34,hy+2], fill=(30,90,220))
    d.rectangle([sx+18,hy-2,sx+52,hy+8], fill=(30,90,220))

def draw_boss(d, cam, t):
    if t < 5.2: return
    bx = BOSS_X - cam
    if bx < -400 or bx > W+400: return
    appear = seg(t, 5.2, 6.2)
    down = seg(t, 9.0, 10.0)
    scale = appear * (1 - down*0.55)
    shake = int(math.sin(t*30)* (6 if 6.2 < t < 9.0 else 0))
    bw, bh = int(300*scale), int(400*scale)
    if bw < 110 or bh < 220: return
    by = GROUND - bh
    bx += shake
    flash = 7.0 < t < 9.0 and math.sin(t*28) > 0.3
    body = (255,120,120) if flash else (70,60,95)
    # legs / feet
    block(d, bx+30, by+bh-70, 80, 70, shade(body,0.8), dep=16)
    block(d, bx+bw-110, by+bh-70, 80, 70, shade(body,0.8), dep=16)
    # torso
    block(d, bx+20, by+120, bw-40, bh-170, body, shade(body,0.7), shade(body,1.25), dep=22)
    # arms hanging
    block(d, bx-28, by+140, 52, 190, shade(body,0.85), dep=14)
    block(d, bx+bw-24, by+140, 52, 190, shade(body,0.85), dep=14)
    # head
    hs = int(bw*0.62)
    hx, hy = bx + (bw-hs)//2, by
    block(d, hx, hy, hs, hs*0.9, (95,85,125) if not flash else (255,150,150), shade(body,0.7), shade(body,1.2), dep=20)
    # crown
    cw = hs
    d.polygon([(hx,hy),(hx,hy-44),(hx+cw*0.25,hy-18),(hx+cw*0.5,hy-50),(hx+cw*0.75,hy-18),(hx+cw,hy-44),(hx+cw,hy)], fill=(250,200,40), outline=(150,110,20))
    for cx in (hx+cw*0.2, hx+cw*0.5, hx+cw*0.8):
        d.ellipse([cx-13,hy-66,cx+13,hy-40], fill=(255,80,120))
    # angry eyes + mouth; X eyes when down
    ey = hy + hs*0.38
    if down > 0.5:
        for ex in (hx+hs*0.22, hx+hs*0.62):
            d.line([(ex,ey),(ex+34,ey+34)], fill=(255,255,255), width=7)
            d.line([(ex+34,ey),(ex,ey+34)], fill=(255,255,255), width=7)
        d.arc([hx+hs*0.32,hy+hs*0.6,hx+hs*0.68,hy+hs*0.85], start=200, end=340, fill=(255,255,255), width=6)
    else:
        for ex in (hx+hs*0.22, hx+hs*0.62):
            d.rectangle([ex,ey,ex+36,ey+18], fill=(255,60,60))
            d.line([(ex-6,ey-16),(ex+42,ey-6)], fill=(255,255,255), width=7)
        d.rectangle([hx+hs*0.3,hy+hs*0.68,hx+hs*0.7,hy+hs*0.78], fill=(30,20,30))
        for tx in range(int(hx+hs*0.34), int(hx+hs*0.66), 22):
            d.rectangle([tx,hy+hs*0.68,tx+12,hy+hs*0.80], fill=(255,255,255))
    # HP bar
    if down < 1:
        hp = clamp(1 - seg(t,7.0,9.0))
        d.rectangle([bx, by-92, bx+bw, by-66], fill=(35,35,45), outline=(255,255,255), width=3)
        d.rectangle([bx+4, by-88, bx+4+int((bw-8)*hp), by-70], fill=(240,60,60) if hp>0.25 else (255,170,40))
        txt = "BLOCKY BOSS"
        tw = d.textlength(txt, font=F_SMALL)
        d.text((bx+(bw-tw)/2, by-122), txt, font=F_SMALL, fill=(255,255,255), stroke_width=2, stroke_fill=(0,0,0))

def slash_effect(d, cam, t):
    if not (7.0 < t < 9.2): return
    hx, hy = hero_pos(t)
    sx, sy = hx - cam + 90, (GROUND - hy) - 170
    ph = (t*2) % 1
    r = 60 + ph*90
    d.arc([sx-r, sy-r, sx+r, sy+r], start=int(ph*200), end=int(ph*200+140), fill=(160,230,255), width=10)
    d.arc([sx-r, sy-r, sx+r, sy+r], start=int(ph*200), end=int(ph*200+140), fill=(255,255,255), width=4)
    for i in range(6):
        a = t*9 + i*1.05
        px, py = sx+math.cos(a)*r, sy+math.sin(a)*r
        d.line([(px-12,py),(px+12,py)], fill=(255,230,90), width=5)
        d.line([(px,py-12),(px,py+12)], fill=(255,230,90), width=5)

STARS = [(random.uniform(0,3200), random.uniform(120,420)) for _ in range(26)]
def draw_particles(d, cam, t):
    # gem sparkles
    for (gx,gy) in GEMS:
        if t > 4.6 and gx < 2600:  # collected approx
            for i in range(3):
                px = gx-cam + math.sin(t*7+i*2)*26
                py = gy + math.cos(t*6+i)*18 - i*10
                d.ellipse([px-5,py-5,px+5,py+5], fill=(255,240,120))
    # boss hit stars
    if 7.0 < t < 9.2:
        for gx,gy in STARS:
            if abs(gx-BOSS_X) < 260:
                px, py = gx-cam, gy + math.sin(t*8+gx)*14
                d.polygon([(px,py-16),(px+5,py-5),(px+16,py-5),(px+7,py+3),(px+10,py+15),(px,py+8),(px-10,py+15),(px-7,py+3),(px-16,py-5),(px-5,py-5)], fill=(255,215,60))
    # confetti after win
    if t > 9.4:
        cols = [(240,60,60),(255,200,40),(60,200,90),(70,160,255),(200,100,240)]
        for i in range(90):
            seed = i*37.7
            px = (seed*13 + t*140*(1+i%3)) % (W+40) - 20
            py = ((seed*7 + t*(120+i%5*35)) % (H+40)) - 20
            c = cols[i % len(cols)]
            d.rectangle([px,py,px+12,py+7], fill=c)

def caption(d, text, t, t0, t1):
    a = seg(t, t0, t0+0.35) * (1 - seg(t, t1-0.3, t1))
    if a <= 0: return
    tw = d.textlength(text, font=F_MED)
    box = [ (W-tw)/2-26, 26, (W+tw)/2+26, 84 ]
    d.rounded_rectangle(box, radius=18, fill=(10,12,30,200))
    d.text(((W-tw)/2, 40), text, font=F_MED, fill=(255,255,255))

def render_frames(outdir, limit=None):
    os.makedirs(outdir, exist_ok=True)
    n = int(DUR*FPS) if limit is None else limit
    for f in range(n):
        t = f / FPS
        hx, hy = hero_pos(t)
        cam_target = clamp(hx - W*0.38, 0, 3200-W)
        cam = cam_target
        if t < 1.5: cam = seg(t,0,1.5) * cam_target * 0.4
        night = t > 9.2
        img = Image.new("RGB", (W,H))
        d = ImageDraw.Draw(img, "RGBA")
        draw_city(d, cam, t, night=night)
        draw_ground(d, cam, t)
        # gems (hide once collected ~ t>5 for later ones handled by sparkle)
        for (gx,gy) in GEMS:
            if t < 5.2 or gx > 2400:
                sx = gx - cam
                if -60 < sx < W+60: gem(d, sx, gy + math.sin(t*3+gx)*8, 24, t*2+gx)
        draw_platforms(d, cam)
        draw_lava(d, cam, t)
        draw_boss(d, cam, t)
        attacking = 7.0 < t < 9.2
        waving = t >= 9.2
        feet = GROUND - hy if not (hy>0 and t<7.2) else GROUND - hy
        # hero stands on platform when path height >0
        draw_hero(d, hx-cam, feet, t, attacking=attacking, waving=waving)
        slash_effect(d, cam, t)
        draw_particles(d, cam, t)
        # captions
        if t < 2.2: caption(d, "A normal day in Blocky City...", t, 0, 2.2)
        elif t < 5.2: caption(d, "LAVA! Run, grab the gems!", t, 2.2, 5.2)
        elif t < 7.0: caption(d, "The BLOCKY BOSS appears!", t, 5.2, 7.0)
        elif t < 9.2: caption(d, "Attack! Attack! Attack!", t, 7.0, 9.2)
        elif t < 10.4: caption(d, "The city is saved!", t, 9.2, 10.4)
        # vignette flash on hits
        if attacking and math.sin(t*28) > 0.92:
            d.rectangle([0,0,W,H], fill=(255,255,255,60))
        # end card
        if t > 10.3:
            a = seg(t, 10.3, 10.9)
            overlay = Image.new("RGBA", (W,H), (5,8,25,int(170*a)))
            img = Image.alpha_composite(img.convert("RGBA"), overlay)
            d = ImageDraw.Draw(img)
            title = "BLOCKY HERO"
            sub = "saves the city from the lava boss"
            tw = d.textlength(title, font=F_TITLE); sw = d.textlength(sub, font=F_MED)
            d.text(((W-tw)/2, 270), title, font=F_TITLE, fill=(255,210,60), stroke_width=3, stroke_fill=(0,0,0))
            d.text(((W-sw)/2, 350), sub, font=F_MED, fill=(255,255,255), stroke_width=2, stroke_fill=(0,0,0))
            small = "Made with roblox-ai-skills  •  Rendered by GitHub Actions"
            tw2 = d.textlength(small, font=F_SMALL)
            d.text(((W-tw2)/2, 410), small, font=F_SMALL, fill=(180,220,255))
        img.convert("RGB").save(os.path.join(outdir, f"frame_{f:05d}.png"))
        if f % 48 == 0: print(f"frame {f}/{n} t={t:.1f}s", flush=True)
    return n

def make_music(path):
    sr = 22050
    notes = {"C4":261.63,"D4":293.66,"E4":329.63,"F4":349.23,"G4":392.0,"A4":440.0,"B4":493.88,"C5":523.25,"E5":659.25,"G5":783.99,"A5":880.0}
    melody = ["C4","E4","G4","C5","B4","G4","A4","E4","F4","A4","C5","E5","D5","B4","G4","E4","A4","C5","E5","G5","A5","G5","E5","C5"]
    melody = [n if n in notes else "C4" for n in melody]
    bass = ["C4","G4","A4","F4"]*6
    total = int(sr*DUR)
    frames = bytearray()
    step = int(sr*0.5)  # 0.5s per note, 24 steps = 12s
    for i in range(total):
        s_idx = i // step
        local = (i % step) / step
        env = 1 - local*0.55
        f1 = notes[melody[min(s_idx, len(melody)-1)]]
        f2 = notes[bass[min(s_idx//2, len(bass)-1)]] / 2
        tsec = i / sr
        sq = 1 if math.sin(2*math.pi*f1*tsec) >= 0 else -1
        tri = 2*abs(2*((f2*tsec) % 1)-1)-1
        danger = 0.25 if 2.2 < (s_idx*0.5) < 9.0 else 0.0
        v = int((sq*0.16*env + tri*0.10*env + danger*math.sin(2*math.pi*110*tsec)) * 32767 * 0.8)
        frames += struct.pack("<h", max(-32767, min(32767, v)))
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(bytes(frames))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="out/blocky-hero.mp4")
    ap.add_argument("--frames", default="out/frames")
    ap.add_argument("--limit", type=int, default=None, help="render only N frames (preview)")
    args = ap.parse_args()
    n = render_frames(args.frames, args.limit)
    print(f"Rendered {n} frames to {args.frames}")
    if args.limit: return
    if not shutil.which("ffmpeg"):
        print("ffmpeg not found; frames only."); return
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    wav = os.path.join(os.path.dirname(args.frames), "music.wav")
    make_music(wav)
    cmd = ["ffmpeg","-y","-framerate",str(FPS),"-i",os.path.join(args.frames,"frame_%05d.png"),
           "-i",wav,"-c:v","libx264","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k",
           "-shortest", args.out]
    print(" ".join(cmd)); subprocess.run(cmd, check=True)
    print("Video:", args.out, os.path.getsize(args.out), "bytes")

if __name__ == "__main__":
    main()
