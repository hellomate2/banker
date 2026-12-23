export const TW = 128
/** Everything a shader needs to know about lot i, by texel fetch. */
export const LOT = `
uniform highp sampler2D uState, uState2, uLot; uniform float uFlip, uT; uniform vec3 uEye;
#define TX(i) ivec2(int(mod(i, ${TW}.)), int((i) / ${TW}.))
vec4 st(float i){ return texelFetch(uState, TX(i), 0); }   // smoke, fire, present, highlight
vec4 st2(float i){ return texelFetch(uState2, TX(i), 0); } // char, dim, ghost
vec4 lot(float i){ return texelFetch(uLot, TX(i), 0); }     // x, z, height, width
float h1(float n){ return fract(sin(n * 127.1 + 11.7) * 43758.5453); }
float flick(float i){ return .78 + .14 * sin(uT * 7.3 + i) + .10 * sin(uT * 12.7 + i * 2.3) + .07 * sin(uT * 23.1 + i * 5.1); }
`
export const HASH = `
float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
`
/** Sky, moon, height fog and fire light. Shared by every surface so nothing has a seam. */
export const AIR = `
uniform vec3 uMoon, uSun; uniform vec2 uAir; uniform float uExt; uniform sampler2D uLight, uNoise;
const vec3 EMBER = vec3(1., .30, .055);
vec3 skym(vec3 n, float m){
  float e = max(n.y, 0.);
  vec3 c = mix(vec3(.0125, .0205, .0300), vec3(.0022, .0042, .0080), smoothstep(0., .30, e));
  c += vec3(.16, .24, .33) * pow(m, 7.) * .085 * exp(-e * 4.) + vec3(.34, .47, .60) * pow(m, 90.) * .085;
  float g = max(acos(min(m, 1.)) - .027, 0.); c += vec3(.42, .58, .74) * (.075 * exp(-g * 30.) + .030 * exp(-g * 7.));
  return c;
}
vec3 skyc(vec3 n){ return skym(n, max(dot(n, uMoon), 0.)); }
/** Fire light at a point: a blurred map of every fire in the city, with a height for each. */
float ember(vec3 p, vec3 n, float wrap){
  vec2 uv = p.xz / (2. * uExt) + .5, o = vec2(1.6 / 320., 0.);
  vec4 a = textureLod(uLight, uv, 0.); if(a.r < .002) return 0.;
  vec2 g = vec2(textureLod(uLight, uv + o.xy, 0.).r - textureLod(uLight, uv - o.xy, 0.).r, textureLod(uLight, uv + o.yx, 0.).r - textureLod(uLight, uv - o.yx, 0.).r);
  float dy = a.g / a.r - p.y; vec3 L = normalize(vec3(g / (length(g) + .02) * 1.6, clamp(dy * .28, -1.2, 1.2) + .12));
  return a.r / (1. + a.r * .30) / (1. + dy * dy * .05) * clamp((dot(n, L) + wrap) / (1. + wrap), 0., 1.);
}
vec3 air(vec3 c, vec3 p){
  vec3 v = p - uEye; float d = length(v); v /= max(d, 1e-3);
  float H = 3.4, a = exp(-max(uEye.y, 0.) / H), b = exp(-max(p.y, 0.) / H), dy = p.y - uEye.y;
  float col = abs(dy) > .02 ? H * (a - b) / dy : a; col = max(col, 0.);
  float n = textureLod(uNoise, p.xz * .011 + uT * .0012, 2.).g;
  float f = 1. - exp(-d * (uAir.x + uAir.y * col * (.35 + 1.5 * n)));
  f = mix(f, 1., smoothstep(420., 1500., d)); float dn = smoothstep(.12, .55, -v.y); f *= 1. - .72 * dn; vec3 s = skym(normalize(vec3(v.x, clamp(v.y, 0., .045), v.z)), max(dot(v, uMoon), 0.));
  float L = textureLod(uLight, p.xz / (2. * uExt) + .5, 0.).b;
  s = s * (1. + .35 * b * exp(-d * .006)) + EMBER * min(L, 3.) * .05 * (.25 + b);
  return mix(c, s, f);
}
`
export const SHADOW = `
uniform highp sampler2DShadow uShadow; uniform mat4 uSM;
float shade(vec3 p, vec3 n){
  vec4 s = uSM * vec4(p + n * .07, 1.); vec3 q = s.xyz * .5 + .5; if(any(lessThan(q, vec3(0.))) || any(greaterThan(q, vec3(1.)))) return 1.;
  float a = 0.; vec2 t = vec2(1. / 3072.); q.z -= .0009;
  a += texture(uShadow, vec3(q.xy + t * vec2(-.7, -.3), q.z)); a += texture(uShadow, vec3(q.xy + t * vec2(.3, -.7), q.z));
  a += texture(uShadow, vec3(q.xy + t * vec2(.7, .3), q.z)); a += texture(uShadow, vec3(q.xy + t * vec2(-.3, .7), q.z)); return a * .25;
}
`
// ---------------------------------------------------------------- noise, tiled, baked once
export const FSQ = `varying vec2 vU; void main(){ vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`
export const NOISE = `varying vec2 vU;
vec2 r2(vec2 p, float P){ p = mod(p, P); return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float vn(vec2 p, float P){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(r2(i, P).x, r2(i + vec2(1, 0), P).x, f.x), mix(r2(i + vec2(0, 1), P).x, r2(i + 1., P).x, f.x), f.y); }
float wo(vec2 p, float P){ vec2 i = floor(p), f = fract(p); float d = 1.; for(int x = -1; x <= 1; x++) for(int y = -1; y <= 1; y++){ vec2 o = vec2(x, y), q = o + r2(i + o, P) - f; d = min(d, dot(q, q)); } return 1. - sqrt(d); }
void main(){ vec2 p = vU; float a = 0., b = 0., c = 0., w = .5;
  for(int i = 0; i < 5; i++){ float P = 4. * exp2(float(i)); a += w * wo(p * P + float(i) * 7., P); b += w * vn(p * P + 3. * float(i), P); c += w * abs(vn(p * P + 11. + float(i), P) * 2. - 1.); w *= .5; }
  gl_FragColor = vec4(clamp((a - .28) * 1.75, 0., 1.), clamp((b - .22) * 1.8, 0., 1.), clamp(c * 1.35, 0., 1.), vn(p * 128., 128.)); }`

// ---------------------------------------------------------------- buildings
const RISE = `
attribute vec2 aY, aH; attribute vec4 aF; attribute float aId;
vec3 place(vec4 l, float pres, out vec3 n, out float rot){
  float s = h1(aId + 3.); rot = floor(s * 4.); vec3 p = position; n = normal;
  if(rot == 1.){ p.xz = vec2(-p.z, p.x); n.xz = vec2(-n.z, n.x); } else if(rot == 2.){ p.xz = -p.xz; n.xz = -n.xz; } else if(rot == 3.){ p.xz = vec2(p.z, -p.x); n.xz = vec2(n.z, -n.x); }
  return vec3(l.x + p.x * l.w, (aY.x * l.z + aY.y * l.w) * pres, l.y + p.z * l.w);
}`
export const bVert = `varying vec4 vF; varying vec3 vN, vW; varying float vI, vKind, vH, vWd; varying vec4 vS, vS2; ${LOT} ${RISE}
void main(){ vS = st(aId); vS2 = st2(aId); vec4 l = lot(aId); float rot; vec3 n, w = place(l, max(vS.b, .0), n, rot);
  if(aF.w > 2.5 && vS2.r > .35) w.y = min(w.y, l.z * .6);
  vI = aId; vN = n; vW = w; vKind = aF.w; vH = l.z * vS.b; vWd = l.w; float fw = aF.z * l.w, fh = aH.x * l.z + aH.y * l.w; vF = vec4(aF.x * fw, aF.y * fh, fw, fh);
  if(vS.b < .01){ gl_Position = vec4(2., 2., 2., 1.); return; }
  gl_Position = projectionMatrix * viewMatrix * vec4(w.x, w.y * uFlip, w.z, 1.); }`
export const dVert = `uniform mat4 uSM; ${LOT} ${RISE}
void main(){ vec4 S = st(aId); float r; vec3 n, w = place(lot(aId), S.b, n, r); gl_Position = S.b < .01 ? vec4(2., 2., 2., 1.) : uSM * vec4(w, 1.); }`
export const bFrag = `varying vec4 vF; varying vec3 vN, vW; varying float vI, vKind, vH, vWd; varying vec4 vS, vS2;
${LOT} ${HASH} ${AIR} ${SHADOW}
uniform sampler2D uCanopy; uniform float uMirror;
/** One level of the window grid: rgb-free, returns lit amount and glass coverage. Coarser levels stand in for windows too small to draw. */
vec2 win(vec2 g, vec2 px, float l, vec4 m, float p, float face){
  float k = exp2(l); vec2 q = g / k, i = floor(q), f = fract(q), w = max(px / k, .02);
  vec2 a = smoothstep(m.xy - w, m.xy + w, f) * (1. - smoothstep(m.zw - w, m.zw + w, f));
  float r = hh(vec3(i, vI * 1.7 + face * 31. + l * 7.)), fl = hh(vec3(i.y, vI, 5. + l)), cl = textureLod(uNoise, vec2(i.x * .07 + face * .3, i.y * .05) * k + h1(vI), 0.).g;
  float P = p * (.25 + 2.2 * cl * cl); if(fl < .045 && l < 2.) P = .8; if(fl > .72) P *= .15;
  float on = step(1. - P, r) * (.22 + .78 * pow(hh(vec3(i.yx, vI + 9.)), 2.));
  return vec2(on, 1.) * a.x * a.y;
}
void main(){
  vec3 V = uEye - vW; float D = length(V); V /= D; vec3 n = normalize(vN), Vm = vec3(V.x, V.y, V.z);
  if(uMirror > .5) Vm = normalize(vec3(uEye.x, -uEye.y, uEye.z) - vW);
  bool inside = dot(n, Vm) < 0.; float ch = vS2.r, fire = vS.g, sm = vS.r, dim = vS2.g, seed = h1(vI + 21.), y = max(vW.y, 0.); // multisampling can read past the bottom edge of a wall seen edge-on
  float face = floor(atan(n.x, n.z) * 2. + 4.5), side = step(abs(n.y), .6);
  // Window grid. Sizes and shapes differ per building.
  float sty = h1(vI + 33.), cu = mix(.15, .30, h1(vI + 5.)), cv = mix(.20, .34, h1(vI + 6.));
  vec4 m = sty < .42 ? vec4(.24, .26, .76, .80) : sty < .62 ? vec4(-.2, .30, 1.2, .74) : sty < .82 ? vec4(.30, -.2, .72, 1.2) : vec4(.07, .10, .93, .90);
  vec2 g = vec2((vF.x - vF.z * .5) / cu + (mod(floor(vF.z / cu), 2.) > .5 ? .5 : 0.), y / cv), px = fwidth(g);
  // Dissolve towers standing between the camera and the subject.
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  if(vS2.b > .01 && y > .25 && ign < vS2.b * 1.02) discard;
  // Burnt husk: jagged top, blown-out windows you can see through.
  float gut = 0.;
  if(ch > .02){
    vec2 q = vec2(dot(vW.xz, vec2(.31, .27)) / vWd + vI * .13, y * .09);
    float j = texture2D(uNoise, q).b * .75 + texture2D(uNoise, q * 3.1).a * .35, cut = vH * (1. - ch * (1. - .92 * min(1., fire * 1.6)) * (.06 + .46 * j * j)) + .02 * fire;
    if(y > cut) discard;
    gut = smoothstep(vH * .55 + 1.2, 0., cut - y) * ch; if(cut > vH) cut = 1e5; vec2 f = fract(g), i = floor(g);
    if(side > .5 && vKind < .5 && max(px.x, px.y) < .9 && f.x > .16 && f.x < .84 && f.y > .2 && f.y < .86 && hh(vec3(i, vI)) < gut * .85) discard;
  }
  float can = texture2D(uCanopy, vW.xz / (2. * uExt) + .5).r * 9.;
  float ao = mix(.16, 1., smoothstep(-.1, 1., y / (can + .9))); if(side < .5) ao = max(ao, .35);
  float sh = shade(vW, n), nl = max(dot(n, uSun), 0.);
  vec3 moon = vec3(.62, .80, 1.) * 1.5, alb = mix(vec3(.030, .038, .048), vec3(.062, .066, .070), seed); if(side < .5) alb *= .8;
  float near = smoothstep(.16, .03, max(px.x, px.y)), grime = texture2D(uNoise, vec2(dot(vW.xz, vec2(.83, .71)) * .8 + seed, y * .10)).g; vec3 room = vec3(1.);
  alb *= .72 + .56 * grime; if(side > .5) alb *= 1. - .30 * smoothstep(.3, .8, texture2D(uNoise, vec2(dot(vW.xz, vec2(.9, .77)) * 2.6, y * .16 + seed)).b);
  float glass = 0., lit = 0.;
  if(side > .5 && (vKind < .5 || abs(vKind - 2.) < .4)){
    float l = max(0., log2(max(px.x, px.y) * 1.9)), a = floor(l); float p = .03 + .20 * pow(h1(vI + 8.), 2.2);
    vec2 w = mix(win(g, px, a, m, p, face), win(g, px, a + 1., m, p, face), fract(l));
    float mg = smoothstep(.0, .06, vF.y) * smoothstep(.0, .06, vF.w - vF.y); if(vKind < .5) mg *= smoothstep(.02, .07, min(vF.x, vF.z - vF.x));
    lit = w.x * mg * pow(.80, l); glass = w.y * mg;
    if(near > 0.){
      vec2 f = fract(g), id = floor(g), q = clamp((f - max(m.xy, 0.)) / (min(m.zw, 1.) - max(m.xy, 0.)), 0., 1.); float rr = hh(vec3(id, vI + 40.));
      float mul = 1. - near * .75 * (1. - smoothstep(.03, .03 + px.x * 1.5, abs(q.x - .5))) * step(.35, h1(vI + 60.)); float bl = smoothstep(0., px.y * 2. + .02, q.y - (1. - .7 * rr * rr));
      float in_ = (.45 + .75 * q.y) * mix(1., .55, bl) * (1. - .55 * smoothstep(.42, .30, q.y + .25 * texture2D(uNoise, vec2(q.x * .3 + rr, .3)).b)); lit *= mix(1., in_ * mul, near); glass *= mix(1., .7 + .3 * mul, near);
      // sills and floor lines catch a little light, recesses lose it
      float sill = (1. - smoothstep(.0, .05 + px.y, abs(f.y - max(m.y, 0.) + .04))), band = 1. - smoothstep(.0, .05 + px.y, f.y); alb *= 1. + near * (.9 * sill + .5 * band * step(.5, h1(vI + 71.)));
      alb *= 1. - near * .45 * (1. - smoothstep(0., .10, m.w - f.y)) * step(f.y, m.w) * glass;
    }
  }
  alb = mix(alb, alb * .35, glass); alb *= 1. - .82 * ch; alb *= 1. - .5 * sm;
  vec3 c = alb * (skyc(vec3(n.x, .25 + .5 * n.y, n.z)) * 3.2 * ao + vec3(.016, .022, .030) * ao + moon * nl * sh);
  // Glass picks up the sky at a grazing angle.
  float fr = pow(1. - clamp(dot(n, Vm), 0., 1.), 4.); vec3 R = reflect(-Vm, n); R.y = abs(R.y);
  R = normalize(R); c += skym(R, min(max(dot(R, uMoon), 0.), .95)) * (.05 + .55 * fr) * (.25 + glass) * ao * (1. - ch) * side;
  // Moonlit edges: bend the normal at the rim of every face.
  if(!inside && vKind < 1.5){
    float pw = fwidth(vF.x) + fwidth(vF.y), W = max(.011, pw * .8), str = min(1., .05 / max(pw, 1e-4)) * mix(.35, 1., smoothstep(.004, .03, pw)) * (.55 + .9 * grime); vec3 tx = normalize(vec3(n.z, 0., -n.x) + 1e-4);
    float t = 1. - smoothstep(W * .5, W, vF.w - vF.y), s0 = 1. - smoothstep(W * .5, W, vF.x), s1 = 1. - smoothstep(W * .5, W, vF.z - vF.x);
    float r = 0.; if(side > .5){ r = t * max(dot(normalize(n + vec3(0., 1.2, 0.)), uSun), 0.) * 1.3; r = max(r, s0 * max(dot(normalize(n - tx), uSun), 0.)); r = max(r, s1 * max(dot(normalize(n + tx), uSun), 0.)); }
    else r = max(max(t, 1. - smoothstep(W * .5, W, vF.y)), max(s0, s1)) * .16;
    float es = shade(vW + vec3(0., .05, 0.) + uSun * .12, n);
    c += moon * r * str * (.03 + .24 * es) * (.35 + .65 * ao) * (1. - .8 * ch) * (1. - .45 * dim);
  }
  // Windows, always pale and cold.
  vec3 wc = mix(vec3(.60, .78, 1.), vec3(.92, .95, .93), step(.5, h1(vI + 14.)));
  float burn = smoothstep(vH - (1.6 + .30 * vH), vH - .2 * vH, y);
  c += lit * wc * 1.15 * (1. - smoothstep(.05, .3, ch)) * (1. - .93 * dim) * (1. - min(1., fire * 1.5) * burn) * (1. - .75 * smoothstep(.3, 1., sm) * burn);
  c += (1. - ch) * side * (1. - dim) * vec3(.30, .42, .55) * .030 * exp(-y * 2.6);
  // Smouldering: heat behind the glass of the top floors only.
  float fk = flick(vI), tn = texture2D(uNoise, vec2(dot(vW.xz, vec2(.35, .29)) + seed, y * .22 - uT * .035)).g;
  float hot = sm * sm * (1. - .85 * dim);
  c += EMBER * hot * smoothstep(vH - (.5 + .11 * vH), vH, y) * (side * (.012 + 1.5 * glass * smoothstep(.42, .75, tn)) + (1. - side) * .035) * (.7 + .5 * tn);
  // Fire: floors alight, cracks of heat, soot.
  if(fire > .004){
    float f = fire * (1. - .8 * dim), fn = texture2D(uNoise, vec2(dot(vW.xz, vec2(.55, .47)) + seed * 3., y * .30 - uT * .42)).g, fz = burn * smoothstep(.0, .35, fn - .52 + burn * .42);
    c *= 1. - .6 * burn * fire;
    c += f * fk * (EMBER * fz * .9 * side + mix(EMBER * 2.2, vec3(3.4, 1.75, .55), smoothstep(.45, .85, fn)) * glass * fz * 1.5 + (1. - side) * EMBER * 1.6 * smoothstep(vH * .6, vH, y));
  }
  if(ch > .02){
    float e = texture2D(uNoise, vW.xz * .4 + vec2(y * .31, vI)).b, pul = .55 + .45 * sin(uT * .9 + e * 9. + vI);
    if(inside) c = c * .3 + EMBER * .05 * gut * (1. - .85 * dim);
    c += EMBER * pow(max(0., 1. - e * 2.6), 3.) * gut * pul * .75 * (1. - .85 * dim);
  }
  c += EMBER * ember(vW, inside ? -n : n, .18) * (.004 + alb * 2.5 + glass * .03) * 1.25 * (1. - .6 * dim) * mix(1., ao, .4);
  c *= 1. - .62 * dim;
  c += vS.a * (1. - .8 * ch) * vec3(.05, .075, .10) * (.04 + .6 * pow(1. - clamp(dot(n, Vm), 0., 1.), 2.) + .5 * smoothstep(.5, 1., y / max(vH, .1)) * .4);
  // the marked building is floodlit from the street, burnt or not
  c += vS.a * vec3(.40, .56, .72) * (.030 + .16 * exp(-y / (vH * .42 + .4))) * (.45 + .8 * grime) * (.35 + .65 * side) * (1. - .45 * ch) * (inside ? .3 : 1.) * (1. - .7 * fire);
  gl_FragColor = vec4(air(c, vW), 1.);
}`

// ---------------------------------------------------------------- sky, streets, water
export const skyVert = `varying vec3 vD; uniform float uFlip; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * vec3(position.x, position.y * uFlip, position.z), 1.); gl_Position = p.xyww; }`
export const skyFrag = `varying vec3 vD; ${LOT} ${HASH} ${AIR}
void main(){ vec3 n = normalize(vD); vec3 c = skyc(n); float e = max(n.y, 0.), a = atan(n.x, -n.z);
  // thin cloud, lit from behind near the moon
  vec2 q = n.xz / (e + .16) * .06; float k = texture2D(uNoise, q + uT * .0009).g * .65 + texture2D(uNoise, q * 2.7 - uT * .0013).g * .35; k = smoothstep(.42, .86, k) * smoothstep(.0, .12, e);
  float m = max(dot(n, uMoon), 0.), ang = acos(min(m, 1.));
  vec3 up = vec3(0., 1., 0.), mx = normalize(cross(up, uMoon)), my = cross(uMoon, mx); vec2 mu = vec2(dot(n, mx), dot(n, my)) / .027;
  float disc = 1. - smoothstep(.965, 1.02, length(mu)); if(m < .5) disc = 0.;
  float mar = texture2D(uNoise, mu * .095 + vec2(.62, .21)).g * .7 + texture2D(uNoise, mu * .21 + .1).g * .3, crat = texture2D(uNoise, mu * .55).r * .6 + texture2D(uNoise, mu * 1.3).r * .4;
  vec3 g = floor(n * 210.); float s = step(.9925, hh(g + 400.)) * smoothstep(.36, .08, length(fract(n * 210.) - .5)); c += s * vec3(.7, .85, 1.) * (.1 + .5 * hh(g + 77.)) * smoothstep(.06, .45, e) * (1. - k) * (1. - disc);
  c = mix(c, c * .8 + vec3(.30, .42, .54) * (.02 + .32 * pow(m, 30.) + .05 * pow(m, 5.)), k * .8);
  float band = smoothstep(.35, .75, texture2D(uNoise, vec2(n.x * .5 + n.z * .5 + uT * .0004, n.y * 3.4)).g) * .5;
  c += disc * (1. - band) * (1. - .5 * k) * vec3(.80, .91, 1.) * mix(.16, .92, smoothstep(.38, .62, mar)) * (.72 + .45 * crat) * mix(1., .55, pow(length(mu), 4.));
  gl_FragColor = vec4(c, 1.); }`
export const gVert = `varying vec3 vW; void main(){ vW = vec3(position.x, 0., position.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`
export const gFrag = (N: number) => `varying vec3 vW; ${LOT} ${HASH} ${AIR} ${SHADOW}
uniform vec4 uD[${N}]; uniform float uS; uniform sampler2D uMir, uCanopy, uPlots; uniform vec2 uRes; uniform float uDim;
vec3 mir(vec2 uv, vec2 o){ return textureLod(uMir, clamp(uv + o, .002, .998), 0.).rgb; }
void main(){
  vec3 P = vW; vec2 p = P.xz, uv = gl_FragCoord.xy / uRes; vec3 V = P - uEye; float D = length(V); V /= D; float gz = clamp(-V.y, .004, 1.);
  float shore = length(max(abs(p) - (uS - 5.), 0.)) - 5. + .35 * (texture2D(uNoise, p * .02).g - .5);
  float sd = 1e5; vec2 dq = vec2(0.); float road = 1e5;
  if(shore < 0.) for(int i = 0; i < ${N}; i++){ vec2 c = uD[i].xy + uD[i].zw * .5, q = abs(p - c) - uD[i].zw * .5; float s = length(max(q, 0.)) + min(max(q.x, q.y), 0.); sd = min(sd, s); }
  float pxw = fwidth(p.x) + fwidth(p.y); vec3 c;
  if(shore > 0.){
    // Black water: long swells far off, fine chop near by.
    float t = uT, near = exp(-D * .018); vec2 a = texture2D(uNoise, p * .035 + vec2(t * .006, t * .004)).rg, b = texture2D(uNoise, p * vec2(.10, .13) - vec2(t * .011, -t * .007)).gr, f = texture2D(uNoise, p * .42 + vec2(-t * .03, t * .024)).rg;
    vec2 w = (a - .5) * .7 + (b - .5) * .75 * (.35 + .65 * near) + (f - .5) * .55 * near; vec3 N = normalize(vec3(w.x * .16, 1., w.y * .16));
    float F = .03 + .97 * pow(1. - gz, 5.); F = mix(F, 1., .10);
    // Ripples smear reflections up and down the screen far more than sideways.
    float am = .055 * (1. - exp(-D * .05)) + .012; vec2 o = vec2(w.x * .010, w.y * am); vec3 r = vec3(0.); float tw = 0.;
    float j = hh(vec3(gl_FragCoord.xy, 1.)) - .5;
    for(int i = 0; i < 6; i++){ float k = (float(i) + .5 + j) / 6. * 2. - 1., g = exp(-k * k * 1.6); r += mir(uv, o + vec2(k * w.y * .004, k * am * .55)) * g; tw += g; } r /= tw;
    c = r * F * 1.05 + vec3(.0016, .0030, .0046);
    vec2 az = normalize(uMoon.xz), vz = normalize(V.xz); float off = asin(clamp(az.x * vz.y - az.y * vz.x, -1., 1.)) * step(0., dot(az, vz)) + 9. * step(dot(az, vz), 0.);
    // Moon path: short bright dashes across the line of sight, thinning out sideways.
    // Moon path: short dashes that twinkle, laid out by bearing and log distance with random offsets so no grid shows.
    float wd = .022 + .15 * gz, gl = exp(-off * off / (wd * wd)), gs = 0.;
    for(int i = 0; i < 3; i++){
      float fi = float(i), v = log(D) * (46. + 31. * fi) + (w.x + w.y) * 1.1 + fi * .37, row = floor(v), u = off * (30. + 17. * fi) + hh(vec3(row, fi, 3.)) * 9. + w.y * .8, col = floor(u), h0 = hh(vec3(col, row, fi)), h2 = hh(vec3(row, col, fi + 5.));
      vec2 q = vec2(fract(u) - .5 - (h0 - .5) * .3, (fract(v) - .5 - (h2 - .5) * .4)) / vec2(.16 + .30 * h2, .16); float fw = fwidth(v), on = smoothstep(1. - .95 * gl, 1.05 - .75 * gl, h0 + .22 * sin(t * (.7 + 1.6 * h2) + h2 * 40.));
      gs += on * exp(-dot(q, q) * 1.4) * (1. - smoothstep(.35, 1., min(fw, 1.)));
    }
    c += vec3(.62, .80, 1.) * (gs * .34 * smoothstep(.004, .35, gl) + gl * .012) * step(abs(off), 1.) * smoothstep(.6, .10, gz);
    c += EMBER * textureLod(uLight, p / (2. * uExt) + .5, 0.).r * .012 * (.4 + b.x);
    float q = 1. - smoothstep(0., .5, shore); c *= 1. - .75 * q;
  } else {
    float cn = texture2D(uCanopy, p / (2. * uExt) + .5).r * 9.;
    float av = smoothstep(-.35, -.15, sd), wet = texture2D(uNoise, p * .055).g * .6 + texture2D(uNoise, p * .31).g * .4; wet = smoothstep(.30, .72, wet);
    vec3 alb = mix(vec3(.026, .029, .033), vec3(.017, .020, .024), av) * (.7 + .5 * texture2D(uNoise, p * .9).a);
    float plot = texture2D(uPlots, p / (2. * uExt) + .5).r; alb *= mix(mix(.50, 1.12, plot) * (.75 + .5 * hh(vec3(floor(p / 5.5), 2.))), 1., av); float dn = smoothstep(.25, .6, gz);
    float sh = shade(P, vec3(0., 1., 0.)), ao = mix(exp(-cn * .35), .8, av); c = alb * (vec3(.10, .15, .20) * ao * .5 + vec3(.62, .80, 1.) * 1.5 * uSun.y * sh);
    // cold street light pooled along the avenues
    float lampU = fract((abs(p.x) > 0. ? p.x + p.y : 0.) / 3.4) - .5; float pool = exp(-pow(max(sd - .1, 0.) * 1.1, 2.)) * av * (.5 + .5 * exp(-lampU * lampU * 26.));
    c += vec3(.62, .80, .95) * pool * (.045 + .10 * dn) * mix(.6, 1., wet) * (1. - .7 * uDim); c += vec3(.4, .52, .62) * .012 * (1. - smoothstep(.0, .05 + pxw, abs(sd + .28))) * min(1., .08 / pxw);
    c += vec3(.45, .62, .78) * (1. - av) * (1. - plot) * (.006 + (.034 + .05 * dn) * smoothstep(.50, .80, texture2D(uNoise, p * .13).g)) * (1. - .7 * uDim);
    vec2 w = (texture2D(uNoise, p * .7).ra - .5) * .5; vec3 r = vec3(0.); float tw = 0., j = hh(vec3(gl_FragCoord.xy, 1.)) - .5;
    for(int i = 0; i < 4; i++){ float k = (float(i) + .5 + j) / 4. * 2. - 1., g = exp(-k * k * 1.6); r += mir(uv, vec2(w.x * .004, w.y * .012 + k * .030)) * g; tw += g; } r /= tw;
    float F = .05 + .75 * pow(1. - gz, 3.); c += r * F * mix(.18, 1.1, wet) * (.75 + .25 * av) * mix(1., .45, plot * (1. - av));
    c += EMBER * ember(P + vec3(0., .1, 0.), vec3(0., 1., 0.), .55) * (.05 + .05 * wet) * (1. - .75 * uDim);
    c = mix(c, vec3(.012, .017, .022) + .6 * c, smoothstep(-.7, -.35, shore)); c += vec3(.5, .66, .8) * .05 * (1. - smoothstep(.0, .06 + pxw * .5, abs(shore + .12))) * min(1., .1 / pxw);
  }
  gl_FragColor = vec4(air(c, P), 1.); }`

// ---------------------------------------------------------------- lamps and traffic
export const lVert = (N: number) => `attribute vec4 aC; varying vec3 vC; varying vec2 vU; varying float vA; varying vec3 vP, vM; uniform vec4 uD[${N}]; uniform float uS, uPx, uDim; ${LOT}
// aC = loop index (last = waterfront), phase 0..1, lane offset, speed (0 = lamp)
void main(){ int k = int(aC.x); vec4 r = k < ${N} ? uD[k] : vec4(-uS + .5, -uS + .5, uS * 2. - 1., uS * 2. - 1.); r += vec4(-aC.z, -aC.z, aC.z * 2., aC.z * 2.);
  float L = 2. * (r.z + r.w), s = mod(aC.y * L + aC.w * uT, L); vec2 p, d;
  if(s < r.z){ p = r.xy + vec2(s, 0.); d = vec2(1., 0.); } else if(s < r.z + r.w){ p = r.xy + vec2(r.z, s - r.z); d = vec2(0., 1.); } else if(s < 2. * r.z + r.w){ p = r.xy + vec2(2. * r.z + r.w - s, r.w); d = vec2(-1., 0.); } else { p = r.xy + vec2(0., L - s); d = vec2(0., -1.); }
  bool lamp = aC.w == 0.; vec3 P = vec3(p.x, lamp ? .56 : .04, p.y); vec4 v = viewMatrix * vec4(P.x, P.y * uFlip, P.z, 1.); float px = -v.z * uPx; vec3 E = uEye - P; float gz = max(abs(E.y) / length(E), .12);
  if(lamp){ float sz = max(.030, px * .75); vA = min(1., .055 / (px * .75)); v.xy += position.xy * sz; vM = vec3(0.); }
  else { float ln = max(.55, px * 1.2), wd = max(.13, px * .8 / gz); vA = min(1., .11 / (px * .8 / gz)); P += vec3(d.x, 0., d.y) * position.x * ln + vec3(-d.y, 0., d.x) * position.y * wd; v = viewMatrix * vec4(P.x, P.y * uFlip, P.z, 1.); vM = vec3(position.x * ln, position.y * wd, 1. + smoothstep(.03, .10, px / gz)); }
  float hd = dot(vec3(d.x, 0., d.y), normalize(uEye - P)); vC = lamp ? vec3(.74, .88, 1.) * 1.35 : mix(vec3(.22, .30, .38), vec3(.95, 1., 1.05) * 2.1, smoothstep(-.2, .7, hd)); vC *= 1. - .8 * uDim;
  vU = position.xy; vP = P; gl_Position = projectionMatrix * v; }`
export const lFrag = `varying vec3 vC; varying vec2 vU; varying float vA; varying vec3 vP, vM; ${LOT} ${AIR}
void main(){ float r = dot(vU, vU); if(r > 1.) discard; float a = pow(1. - r, 1.5) * vA;
  if(vM.z > .5){ vec2 q = vec2(vM.x + .12, abs(vM.y) - .042); float hl = exp(-dot(q, q) * 2600.) * 1.6, cone = smoothstep(-.12, .02, vM.x) * exp(-max(vM.x + .1, 0.) * 5.) * exp(-pow(vM.y / (.05 + .16 * max(vM.x + .12, 0.)), 2.)) * .16; a = mix((hl + cone) * (1. - r), a, vM.z - 1.); } vec3 f = air(vC, vP); gl_FragColor = vec4(f * a, 0.); }`

// ---------------------------------------------------------------- fire light map
export const mVert = `attribute float aI; varying vec2 vU; varying vec3 vK; uniform float uExt; ${LOT}
void main(){ vec4 s = st(aI), l = lot(aI); float d = 1. - .85 * st2(aI).g, f = s.g * s.b * d * flick(aI), k = pow(s.r, 3.) * s.b * d * .05 * (1. - s.g), R = f > .01 ? 26. : 7.;
  vK = vec3((f * (1.5 + .22 * l.w) + k) , l.z * .9 + .8, f > .01 ? 1. : 0.); vU = position.xy * R; vec2 p = (l.xy + position.xy * R) / uExt; gl_Position = f + k < .004 ? vec4(2., 2., 2., 1.) : vec4(p, 0., 1.); }`
export const mFrag = `varying vec2 vU; varying vec3 vK; void main(){ float d = length(vU), R = vK.z > .5 ? 26. : 7., a = vK.x * 1.25 / (1. + d * d * .16) * pow(max(0., 1. - d / R), 1.5); gl_FragColor = vec4(a, a * vK.y, vK.x * exp(-d * d * .012) * pow(max(0., 1. - d / R), 1.), 1.); }`

// ---------------------------------------------------------------- flames and sparks
export const fVert = `attribute vec2 aI; varying vec2 vU; varying vec3 vK, vP; uniform vec3 uRight; uniform float uPx; ${LOT}
void main(){ vec4 s = st(aI.x), l = lot(aI.x); float f = s.g * s.b * (1. - .9 * st2(aI.x).g), a = h1(aI.x * 3.1 + aI.y * 17.), b = h1(aI.x + aI.y * 5.3), c = h1(aI.x * 1.7 + aI.y * 9.1); if(f < .01){ gl_Position = vec4(2., 2., 2., 1.); return; }
  float g = smoothstep(0., 1., s.g * s.b); vec3 p; float H, W;
  if(aI.y < 6.){ float o = aI.y < 1. ? 0. : 1.; p = vec3(l.x + (a - .5) * l.w * .78 * o, l.z * .985, l.y + (b - .5) * l.w * .78 * o); H = (1.05 + 1.05 * l.w + .035 * l.z) * mix(.55, 1.15, c) * (o < .5 ? 1.35 : 1.); W = H * mix(.34, .5, a) + l.w * .16; }
  else { float q = floor(a * 4.), z = (b - .5) * .8 * l.w, o = .5 * l.w; vec2 e = q < 1. ? vec2(o, z) : q < 2. ? vec2(-o, z) : q < 3. ? vec2(z, o) : vec2(z, -o); p = vec3(l.x + e.x, l.z - pow(c, 1.5) * (.35 + .24 * l.z), l.y + e.y); p.y = max(p.y - .25 * l.w, .15); H = (.75 + .55 * l.w) * mix(.6, 1.2, b); W = H * .42; }
  p.y *= s.b; H *= g; W *= mix(.5, 1., g); vec3 P = p + uRight * position.x * W + vec3(0., (position.y * .5 + .46) * H, 0.); vP = P; vU = vec2(position.x, position.y * .5 + .5); vK = vec3(f, a * 7. + aI.x * .37, b);
  gl_Position = projectionMatrix * viewMatrix * vec4(P.x, P.y * uFlip, P.z, 1.); }`
export const fFrag = `varying vec2 vU; varying vec3 vK, vP; ${LOT} ${AIR}
void main(){ float x = vU.x, y = vU.y, s = vK.y, t = uT * (.85 + .3 * vK.z);
  float n = texture2D(uNoise, vec2(x * .16 + s, y * .24 - t * .42)).g - .5, n2 = texture2D(uNoise, vec2(x * .34 + s * 2., y * .46 - t * .78)).r - .5, n3 = texture2D(uNoise, vec2(x * .8 + s * 3., y * .9 - t * 1.25)).g - .5;
  x += (n * 1.35 + n3 * .35) * y * 1.1 + .12 * y; float w = .60 * pow(max(0., 1. - y), .75) * smoothstep(-.12, .22, y) + .02;
  float d = w - abs(x) + n2 * .62 * (.25 + y) + n3 * .22, a = smoothstep(.0, .16, d) * smoothstep(1., .72, y) * smoothstep(1., .8, abs(vU.x)) * smoothstep(0., .06, y);
  float T = clamp(d * 1.9 + (1. - y) * .30 - .12, 0., 1.); vec3 c = mix(vec3(.85, .07, .006), vec3(2.3, .55, .05), smoothstep(.05, .42, T)); c = mix(c, vec3(4.2, 2.1, .60), smoothstep(.42, .95, T));
  a *= min(1., vK.x * 1.6); gl_FragColor = vec4(air(c, vP) * a, a * .55); }`
export const sVert = `attribute vec2 aI; varying vec2 vU; varying float vA; uniform float uPx; ${LOT}
void main(){ vec4 s = st(aI.x), l = lot(aI.x); float f = s.g * s.b * (1. - .9 * st2(aI.x).g), a = h1(aI.x * 3.1 + aI.y * 1.37), b = h1(aI.x + aI.y * 5.3), L = fract(b + uT * (.16 + .20 * a)), c = h1(floor(b + uT * (.16 + .20 * a)) * 3.3 + aI.y); if(f < .02){ gl_Position = vec4(2., 2., 2., 1.); return; }
  float R = 2.5 + 3.2 * l.w + 4. * c * c; 
  #define PATH(q) vec3(l.x + (a - .5) * l.w + pow(q, 1.4) * R * .55 + sin(q * 9. + a * 30.) * .35 * q * (1. + l.w), l.z + .2 + R * q * (1.25 - .35 * q), l.y + (c - .5) * l.w + pow(q, 1.4) * R * .16 + cos(q * 11. + b * 30.) * .35 * q * (1. + l.w))
  vec3 p = PATH(L), q = PATH(L + .02); vec4 v = viewMatrix * vec4(p.x, p.y * uFlip, p.z, 1.), v2 = viewMatrix * vec4(q.x, q.y * uFlip, q.z, 1.); float px = -v.z * uPx, z = max(.020, px * .7);
  vec2 d = v2.xy - v.xy; d = length(d) > 1e-4 ? normalize(d) : vec2(0., 1.); v.xy += d * position.x * max(z, .055) + vec2(-d.y, d.x) * position.y * z;
  vA = f * (1. - L) * smoothstep(0., .05, L) * min(1., .034 / (px * .7)) * (.4 + .6 * step(.3, fract(L * 9. + a * 5.))); vU = position.xy; gl_Position = projectionMatrix * v; }`
export const sFrag = `varying vec2 vU; varying float vA; void main(){ float r = dot(vU, vU); if(r > 1.) discard; gl_FragColor = vec4(vec3(4.6, 1.5, .28) * (1. - r) * vA, 0.); }`

// ---------------------------------------------------------------- smoke
/** One continuous ribbon per column. Texture space follows log(width), so billows keep their shape as the column widens. */
export const kVert = `attribute float aI; varying vec2 vQ; varying vec4 vK; varying vec3 vP; varying float vS, vT, vA, vWd, vWm, vHi; uniform vec3 uRight; uniform float uPx; ${LOT}
void main(){ vec4 s = st(aI), l = lot(aI), s2 = st2(aI); float d = 1. - .88 * s2.g, k = s.r * s.b, f = s.g * s.b, e = max(k, f * .92); if(e < .01){ gl_Position = vec4(2., 2., 2., 1.); return; }
  float c = e * e * e, t = position.y, s1 = h1(aI + 2.), H = (1.1 + 3.2 * e + 25. * pow(e, 5.)) * (.75 + .5 * s1) + l.w * 1.2 * c;
  float a = .08 + l.w * mix(.08, .34, c), b = .20 + .5 * e + 5.6 * pow(e, 5.) * (.8 + .4 * s1), W = a + b * t; float D = H * (.24 + .32 * s1);
  #define CEN(q) vec3(l.x + D * pow(q, 1.75) + sin(q * 5. - uT * .22 + aI) * .22 * b * q, l.z * s.b * (1. - .16 * s2.r * (1. - f)) - .12 + H * (q - .16 * q * q), l.y + D * .34 * pow(q, 1.75) + cos(q * 4. - uT * .19 + aI * 2.) * .16 * b * q)
  vec3 p = CEN(t), T = normalize(CEN(.75) - CEN(0.)), V = normalize(uEye - CEN(.4)), S = cross(T, V); float sl = length(S); S = normalize(mix(uRight, S / max(sl, .001), smoothstep(.15, .55, sl)));
  float px = distance(uEye, p) * uPx, Wm = max(W * 1.42, px * 1.6); p += S * position.x * Wm; vP = p; vHi = s.a; vS = position.x * Wm; vWm = Wm; vT = t; vWd = W; vA = min(1., W * 1.42 / Wm) * d;
  vQ = vec2(position.x, H / b * log(1. + b * t / a)); vK = vec4(k, f, s1 * 17., c); gl_Position = projectionMatrix * viewMatrix * vec4(p.x, p.y * uFlip, p.z, 1.); }`
export const kFrag = `varying vec2 vQ; varying vec4 vK; varying vec3 vP; varying float vS, vT, vA, vWd, vWm, vHi; uniform sampler2D uDepth; uniform vec2 uRes, uNF; uniform float uSoft; uniform vec3 uRight; ${LOT} ${AIR}
void main(){ float lat = vS / vWm, so = 1.; float vd = distance(uEye, vP);
  if(uSoft > .5){ float z = texelFetch(uDepth, ivec2(gl_FragCoord.xy / uRes * vec2(textureSize(uDepth, 0))), 0).r, zn = z * 2. - 1., ze = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - zn * (uNF.y - uNF.x)), me = 1. / gl_FragCoord.w; so = clamp((ze - me) / (.15 + vWd * .5), 0., 1.); if(so <= 0.) discard; }
  float up = uT * mix(.16, .30, vK.w); vec2 q = vec2(lat * .5, vQ.y * .5 - up) * .30 + vK.z;
  vec2 w = texture2D(uNoise, q * .55 + 3.1).gb - .5; vec2 r = q + w * .16;
  float n = texture2D(uNoise, r).r * .62 + texture2D(uNoise, r * 2.3 + .3).r * .38, lo = texture2D(uNoise, q * .42 + .7).g;
  float x = lat * 1.42 + (w.x * 1.15 + (lo - .5) * .7) * smoothstep(0., .10, vT), e = 1. - x * x; float body = e * 1.35 - (1. - n) * mix(.55, 1.12, smoothstep(0., .8, vT)) - (1. - lo) * .30 * vT + .20;
  float den = smoothstep(.0, mix(.40, .85, vT), body) * smoothstep(1., .82, abs(lat));
  float a = den * smoothstep(0., .035, vT) * pow(1. - vT, .85) * min(1., mix(.30, 1., smoothstep(.0, .5, max(vK.w, vK.y))) + vHi * .35) * vA * so * smoothstep(1.2, 6., vd); if(a < .003) discard;
  // Moonlight from one side, found by comparing density toward the moon.
  vec2 md = vec2(dot(uSun, uRight), .55) * .05; float n2 = texture2D(uNoise, r + md).r * .62 + texture2D(uNoise, (r + md) * 2.3 + .3).r * .38, li = clamp(.5 + (n - n2) * 1.9 + dot(uSun, uRight) * x * .45, 0., 1.);
  float back = pow(max(dot(normalize(vP - uEye), uMoon), 0.), 6.);
  vec3 c = mix(vec3(.010, .013, .017), vec3(.135, .168, .200), li * li) * (1. - .45 * vK.y); c += vec3(.30, .42, .54) * back * (1. - den * .75) * .30;
  // Ember light from below.
  float h = vT * 9. * (.4 + vK.w), g = exp(-h * mix(3., 1.35, vK.y)); c += mix(EMBER * .8, vec3(1.6, .55, .12), vK.y * .4) * g * (vK.x * vK.x * .75 + vK.y * 2.1 * flick(vK.z)) * (.25 + 1.1 * n * n);
  c += EMBER * min(textureLod(uLight, vP.xz / (2. * uExt) + .5, 0.).r, 2.) * .06 * exp(-max(vP.y - 12., 0.) * .06) * (.4 + n);
  gl_FragColor = vec4(air(c, vP) * a, a); }`

// ---------------------------------------------------------------- marker beam
export const kBeamV = `varying vec2 vU; uniform vec4 uB; uniform vec3 uRight; uniform float uPx, uFlip; void main(){ vU = position.xy; vec3 p = vec3(uB.x, uB.y + (position.y * .5 + .5) * uB.w, uB.z); float d = distance(cameraPosition, p) * uPx; p += uRight * position.x * max(.035, d * 1.3); p.y *= uFlip; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`
export const kBeamF = `varying vec2 vU; uniform float uOn; void main(){ float y = vU.y * .5 + .5, a = (1. - abs(vU.x)) * pow(clamp(1. - y, 0., 1.), 1.6) * uOn; gl_FragColor = vec4(vec3(.72, .90, 1.) * 1.7 * a, 0.); }`

// ---------------------------------------------------------------- the word behind the skyline
export const tVert = `varying vec2 vU; varying vec3 vP; uniform vec4 uTP; uniform vec4 uTS; ${LOT}
void main(){ vU = position.xy * .5 + .5; vP = uTP.xyz + vec3(uTS.x, 0., uTS.y) * position.x * uTS.z + vec3(0., vU.y * uTS.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(vP.x, vP.y * uFlip, vP.z, 1.); }`
export const tFrag = `varying vec2 vU; varying vec3 vP; uniform sampler2D uWord; uniform vec4 uTP; uniform float uMirror; ${LOT} ${AIR}
void main(){ if(vP.y < 0.) discard; float a = texture2D(uWord, vU).r * uTP.w * smoothstep(-2., 26., vP.y) * (1. - .55 * uMirror); if(a < .003) discard;
  float n = texture2D(uNoise, vec2(vU.x * .9 - uT * .0035, vU.y * .42 - uT * .002)).g, y = clamp(vU.y, 0., 1.);
  vec3 c = mix(vec3(.30, .37, .44), vec3(.70, .79, .87), smoothstep(.05, .95, y + (n - .5) * .35)); vec2 q = vP.xz * .5;
  c += EMBER * min(textureLod(uLight, q / (2. * uExt) + .5, 0.).r, 1.5) * .35 * exp(-vP.y * .035);
  float haze = (1. - smoothstep(0., .5, y)) * .50 + smoothstep(.45, .9, n) * .16; vec3 v = normalize(vP - uEye);
  c = mix(c, skyc(vec3(v.x, max(v.y, 0.), v.z)) * 1.5, haze); gl_FragColor = vec4(c * a, a); }`

// ---------------------------------------------------------------- post
export const MERGE = `varying vec2 vU; uniform sampler2D uA, uB, uDepth; uniform vec2 uNF; 
void main(){ vec3 c = texture2D(uA, vU).rgb; vec4 s = texture2D(uB, vU); c = c * (1. - s.a) + s.rgb; bvec3 ok = greaterThanEqual(c, vec3(0.)); gl_FragColor = vec4(all(ok) ? min(c, vec3(40.)) : vec3(0.), 1.); }`
export const DOWN = `varying vec2 vU; uniform sampler2D uA; uniform vec2 uP; uniform float uFirst;
vec3 s(vec2 o){ vec3 c = texture2D(uA, vU + o * uP).rgb; if(uFirst > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.4, l) / (1. + l * .12); } return c; }
void main(){ vec3 a = s(vec2(-1, -1)) + s(vec2(1, -1)) + s(vec2(-1, 1)) + s(vec2(1, 1)), b = s(vec2(-2, 0)) + s(vec2(2, 0)) + s(vec2(0, -2)) + s(vec2(0, 2)), c = s(vec2(-2, -2)) + s(vec2(2, -2)) + s(vec2(-2, 2)) + s(vec2(2, 2));
  gl_FragColor = vec4(a * .125 + b * .0625 + c * .03125 + s(vec2(0.)) * .125, 1.); }`
export const UP = `varying vec2 vU; uniform sampler2D uA; uniform vec2 uP; uniform float uK;
void main(){ vec3 c = texture2D(uA, vU).rgb * 4.; vec4 o = vec4(uP, -uP.x, 0.);
  c += (texture2D(uA, vU + o.xw).rgb + texture2D(uA, vU + o.zw).rgb + texture2D(uA, vU + o.wy).rgb + texture2D(uA, vU - o.wy).rgb) * 2.; c += texture2D(uA, vU + o.xy).rgb + texture2D(uA, vU + o.zy).rgb + texture2D(uA, vU - o.xy).rgb + texture2D(uA, vU - o.zy).rgb;
  gl_FragColor = vec4(c / 16. * uK, 1.); }`
export const FINAL = `varying vec2 vU; uniform sampler2D uA, uB; uniform float uT, uAsp;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main(){ vec3 c = texture2D(uA, vU).rgb + texture2D(uB, vU).rgb * .16; c *= 1.35;
  vec2 q = (vU - .5) * vec2(min(uAsp, 1.6) / 1.6, 1.); c *= 1. - .55 * smoothstep(.28, .85, length(q) * 1.15);
  c = aces(c); float l = dot(c, vec3(.2126, .7152, .0722)); float warm = smoothstep(0., .12, c.r - c.b); c = mix(c, mix(vec3(l), c, 1.08), 1.); c = mix(c * vec3(.94, 1., 1.05), c, warm);
  c = pow(c, vec3(1. / 2.2)); c += (h(gl_FragCoord.xy + fract(uT) * 61.) + h(gl_FragCoord.xy * 1.3 + 7. + fract(uT) * 37.) - 1.) * .014; gl_FragColor = vec4(c, 1.); }`
