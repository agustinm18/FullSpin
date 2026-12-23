// The whole sky and planet are drawn by this fragment shader at low resolution,
// then scaled up with hard pixels.

export const VERTEX = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0., 1.); }
`;

export const FRAGMENT = `
precision highp float;
uniform vec2 uRes;      // canvas size in scene pixels
uniform vec3 uPlanet;   // centre x, centre y (y up), radius
uniform float uTurn;    // surface rotation, radians
uniform float uAir;     // cloud and aurora rotation, radians
uniform float uTime;
uniform float uSky;     // sideways drift of the stars, scene pixels
uniform vec3 uSun;      // light direction
uniform vec2 uSunPos;   // where the sun sits on screen

float hash(vec3 p){
  p = fract(p * .1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 x){
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
const mat3 M = mat3(0., .8, .6, -.8, .36, -.48, -.6, -.48, .64);
float fbm4(vec3 p){
  float s = 0., a = .5;
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = M * p * 2.03; a *= .5; }
  return s / .9375;
}
float fbm7(vec3 p){
  float s = 0., a = .5;
  for (int i = 0; i < 7; i++) { s += a * noise(p); p = M * p * 2.03; a *= .52; }
  return s / 1.03;
}
vec2 turn(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }

float bayer(vec2 p){
  p = mod(p, 4.);
  vec2 a = mod(p, 2.), b = floor(p / 2.);
  float lo = 2. * a.x + 3. * a.y - 4. * a.x * a.y;
  float hi = 2. * b.x + 3. * b.y - 4. * b.x * b.y;
  return (4. * lo + hi) / 16.;
}

vec3 starColor(float h){
  return h < .3 ? vec3(.68, .82, 1.) : h < .75 ? vec3(1., .98, .95) : vec3(1., .82, .62);
}

vec3 sky(vec2 px){
  vec2 cell = floor(px) + vec2(floor(uSky), 0.);
  vec2 p = cell / uRes.y;

  // Milky Way: a tilted band of glow, cut by dust
  float across = dot(p - vec2(.75, .62), normalize(vec2(-.42, 1.)));
  float warp = fbm4(vec3(p * 2.2, 3.));
  float band = exp(-pow((across + (warp - .5) * .22) * 4.6, 2.));
  float gas = fbm4(vec3(p * 4.2 + warp * 1.6, 9.));
  float dust = smoothstep(.44, .7, fbm4(vec3(p * 5.5 + warp * 2.4, 21.)));

  vec3 c = mix(vec3(.010, .016, .040), vec3(.022, .040, .086), smoothstep(.2, .8, warp));
  c += band * gas * vec3(.17, .25, .43) * .95;
  c += pow(band, 3.) * gas * gas * vec3(.95, .74, .60) * .62;
  c += smoothstep(.58, .82, gas) * band * vec3(.62, .17, .30) * .55;
  c *= 1. - dust * band * .72;
  c = c * c * 2.6 / (c + .16) + vec3(.003, .005, .014); // deepen the blacks, keep the glow

  // Faint star dust, thicker inside the band
  float h = hash(vec3(cell, 1.));
  float thin = 1. - .0055 - band * .021 * (1. - dust * .8);
  if (h > thin) c += starColor(hash(vec3(cell, 2.))) * mix(.10, .62, pow(hash(vec3(cell, 3.)), 3.));

  // Brighter stars, a few with small flares
  vec2 grid = floor(cell / 34.);
  vec2 at = floor(vec2(hash(vec3(grid, 5.)), hash(vec3(grid, 6.))) * 28.) + 3.;
  vec2 d = abs(cell - grid * 34. - at);
  float power = hash(vec3(grid, 7.));
  float tw = .78 + .22 * sin(uTime * (1. + 2. * power) + power * 40.);
  float star = 0.;
  if (d.x + d.y < .5) star = .5 + .5 * power;
  if (power > .72 && d.x + d.y > .5 && min(d.x, d.y) < .5) star = max(0., .42 - .17 * (d.x + d.y - 1.)) * tw;
  c += starColor(hash(vec3(grid, 8.))) * star * tw;
  return c;
}

float land(vec3 q){
  vec3 w = q * 1.55 + 4.7;
  return fbm7(w + .55 * vec3(noise(w * 1.7), noise(w * 1.7 + 7.), noise(w * 1.7 + 13.)));
}

void main(){
  vec2 px = gl_FragCoord.xy;
  vec2 d = (px - uPlanet.xy) / uPlanet.z;
  float r = length(d);
  vec3 col;

  // The sun and its glow, hidden by the planet
  vec2 sd = (px - uSunPos) / uRes.y;
  float sr = length(sd);
  vec3 glare = vec3(1., .86, .66) * (.0016 / (sr * sr + .0014))
             + vec3(1., .62, .38) * .16 * exp(-sr * 4.5)
             + vec3(1., .80, .60) * .20 * exp(-abs(sd.y) * 260.) * exp(-abs(sd.x) * 7.);

  if (r < 1.) {
    vec3 n = vec3(d, sqrt(1. - r * r));
    float lit = dot(n, uSun);
    vec3 q = vec3(turn(n.xy, -uTurn), n.z);
    vec3 sunQ = vec3(turn(uSun.xy, -uTurn), uSun.z);

    float e = land(q);
    float shore = .515;
    float wet = fbm4(q * 3.1 + 20.);
    vec3 ground;
    float day = smoothstep(-.10, .42, lit);

    if (e > shore) {
      float up = (e - shore) / (1. - shore);
      float bump = clamp((e - land(q + sunQ * .012)) * 13., -.55, .6);
      vec3 green = mix(vec3(.20, .34, .14), vec3(.05, .20, .12), smoothstep(.4, .62, wet));
      vec3 dry = mix(vec3(.66, .50, .31), vec3(.50, .33, .21), smoothstep(.35, .6, fbm4(q * 9.)));
      ground = mix(dry, green, smoothstep(.42, .54, wet));
      ground = mix(vec3(.62, .60, .44), ground, smoothstep(-.012, .014, up));
      ground = mix(ground, vec3(.36, .32, .30), smoothstep(.22, .36, up));
      ground = mix(ground, vec3(.93, .96, 1.), smoothstep(.36, .46, up + (wet - .5) * .12));
      ground *= 1. + bump;
    } else {
      float deep = clamp((shore - e) / .16, 0., 1.);
      ground = mix(vec3(.10, .47, .52), vec3(.015, .11, .27), pow(deep, .55));
      vec3 hv = normalize(uSun + vec3(0., 0., 1.));
      ground += vec3(1., .84, .62) * pow(max(dot(n, hv), 0.), 26.) * .38 * day;
    }

    // Clouds ride on their own rotation
    vec3 a = vec3(turn(n.xy, -uAir), n.z);
    float swirl = fbm4(a * 2.6 + 30.);
    float cl = fbm7(a * vec3(3.4, 3.4, 5.) + swirl * 2.1);
    float cloud = smoothstep(.50, .74, cl);
    ground *= 1. - .42 * smoothstep(.44, .62, cl);
    vec3 warm = mix(vec3(1., .60, .38), vec3(1.), smoothstep(.02, .42, lit));
    col = mix(ground, vec3(.98, .99, 1.) * (.72 + .42 * cl), cloud * .92) * day * warm * 1.12;

    // Night side: moonlit blue, with town lights on land
    float night = 1. - smoothstep(-.12, .16, lit);
    col += night * mix(vec3(.010, .020, .050), vec3(.05, .07, .13), cloud);
    if (e > shore) {
      float grain = clamp(uPlanet.z * .62, 60., 330.);
      float town = smoothstep(.46, .74, noise(q * 15.)) * smoothstep(.66, .86, noise(q * grain));
      col += night * town * (1. - cloud * .85) * vec3(1., .74, .40) * 1.5;
    }

    // Air seen edge-on
    float edge = pow(1. - n.z, 2.6);
    col = mix(col, vec3(.36, .66, 1.) * (.25 + .85 * day), edge * .62 * smoothstep(-.25, .35, lit));
    col += vec3(.55, .82, 1.) * pow(1. - n.z, 9.) * .55 * smoothstep(-.2, .4, lit);
  } else {
    col = sky(px) + glare;
    float h = r - 1.;
    vec2 dir = d / r;
    float lit = dot(vec3(dir, 0.), uSun);
    float on = smoothstep(-.35, .45, lit);
    float t = mix(.055, .030, smoothstep(80., 500., uPlanet.z));

    // Blue air, whiter at the surface, orange towards the dark side
    vec3 air = mix(vec3(1., .47, .22), vec3(.26, .56, 1.), smoothstep(-.1, .45, lit));
    col *= 1. - .75 * exp(-h / (t * .5)) * on;
    col += air * exp(-h / t) * .62 * on;
    col += vec3(.72, .92, 1.) * exp(-h / (t * .20)) * .80 * on;

    // Aurora: curtains that turn with the air
    float ang = atan(dir.y, dir.x) - uAir;
    vec3 ring = vec3(cos(ang), sin(ang), 0.);
    float curtain = smoothstep(.46, .74, fbm4(ring * 5. + vec3(0., 0., uTime * .05)));
    float rays = .45 + .55 * noise(ring * 95. + uTime * .25);
    float rise = smoothstep(0., t * .5, h) * exp(-h / (t * (.55 + .9 * rays)));
    vec3 aur = mix(vec3(.16, 1., .62), vec3(.42, .42, 1.), smoothstep(t * .6, t * 2.4, h));
    col += aur * curtain * rays * rise * mix(.95, .22, on);
  }

  // Filmic curve, then a fine ordered dither for the pixel-art grain
  col = 1. - exp(-col * 1.55);
  col = pow(col, vec3(.88));
  col = floor(col * 40. + bayer(px)) / 40.;
  gl_FragColor = vec4(col, 1.);
}
`;
