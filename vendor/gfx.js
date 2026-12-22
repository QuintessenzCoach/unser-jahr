/* =====================================================================
   gfx.js – Grafik-Schicht für "Julias Jahr" (Three.js 0.160)
   Toon-Material mit Rim-Light, Stimmungen (Licht-Presets), Himmel,
   Post-Processing (Bloom, Tilt-Shift, Vignette, Grading) in wenigen
   Fullscreen-Pässen, GPU-Partikel, Wasser, Rauch, Glitzern und eine
   automatische Qualitätsanpassung (hoch / mittel / niedrig).
   ===================================================================== */
import * as THREE from 'three';

const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

/* Tonwert-Kurve: linear bis 0.72, darüber weiche Schulter (nichts brennt aus) */
const TONE_GLSL = `
vec3 gfxShoulder( vec3 c ) { vec3 a = min( c, vec3( 0.72 ) ); vec3 b = max( c - 0.72, vec3( 0.0 ) ); return a + 0.28 * ( 1.0 - exp( - b / 0.28 ) ); }
`;
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  'vec3 CustomToneMapping( vec3 color ) { return color; }',
  TONE_GLSL + 'vec3 CustomToneMapping( vec3 color ) { return gfxShoulder( color * toneMappingExposure ); }');

/* ---------------------------------------------------------------------
   Stimmungen. Lichtstärken in "Albedo-Einheiten" (1.0 = Fläche erscheint
   in ihrer Eigenfarbe), intern mit PI multipliziert.
   --------------------------------------------------------------------- */
const MOODS = {
  tag: {
    sunC: 0xfff1dc, sunI: 0.57, sunDir: [-0.5, 1.0, 0.55], skyC: 0xdce9ff, gndC: 0xd9cfc0, hemiI: 0.50,
    rimC: 0xffffff, rimI: 0.34, mistI: 0.75, glow: 1.0, lamp: 1.15, exposure: 1.0, sat: 1.06, contrast: 1.04,
    shTint: 0xf6f4ff, hiTint: 0xfffdf6, bloom: 0.38, bloomTh: 1.0, vig: 0.26, vigC: 0x5a4a78, stars: 0,
    orbC: 0xfff6d8, orbSize: 0.05, orbGlow: 0.55, cloudC: 0xffffff, cloudI: 0.55, tilt: 0.7, puff: 0.7, ridge: 0.8, peak: 0.1, bokeh: 0
  },
  morgen: {
    sunC: 0xfff0dc, sunI: 0.64, sunDir: [-0.78, 0.74, 0.5], skyC: 0xc8d8ff, gndC: 0xdcdcf2, hemiI: 0.47,
    rimC: 0xffe9d2, rimI: 0.46, mistI: 0.85, glow: 1.5, lamp: 1.3, exposure: 1.0, sat: 1.05, contrast: 1.05,
    shTint: 0xeef1ff, hiTint: 0xfff6ea, bloom: 0.45, bloomTh: 1.0, vig: 0.3, vigC: 0x4a4f86, stars: 0,
    orbC: 0xffe6c0, orbSize: 0.055, orbGlow: 0.7, cloudC: 0xfff4ee, cloudI: 0.6, tilt: 0.7, puff: 0.8, ridge: 0.9, peak: 0.1, bokeh: 0
  },
  rosa: {
    sunC: 0xffe6cf, sunI: 0.58, sunDir: [-0.6, 0.85, 0.6], skyC: 0xdcd6ff, gndC: 0xf0dcea, hemiI: 0.49,
    rimC: 0xffe4ee, rimI: 0.5, mistI: 0.8, glow: 1.5, lamp: 1.6, exposure: 1.0, sat: 1.06, contrast: 1.04,
    shTint: 0xf8eeff, hiTint: 0xfff7f2, bloom: 0.45, bloomTh: 1.0, vig: 0.28, vigC: 0x8a4f80, stars: 0,
    orbC: 0xfff0e0, orbSize: 0.06, orbGlow: 0.75, cloudC: 0xffffff, cloudI: 0.4, tilt: 0.75, puff: 0.8, ridge: 0.7, peak: 0.25, bokeh: 0
  },
  innen: {
    sunC: 0xffe9cc, sunI: 0.40, sunDir: [0.42, 1.0, 0.42], skyC: 0xfff0dc, gndC: 0xf0d6bc, hemiI: 0.60,
    rimC: 0xfff0dc, rimI: 0.26, mistI: 0.8, glow: 1.6, lamp: 1.25, exposure: 1.0, sat: 1.05, contrast: 1.04,
    shTint: 0xfff2ea, hiTint: 0xfffaf0, bloom: 0.42, bloomTh: 1.0, vig: 0.34, vigC: 0x6a4030, stars: 0,
    orbC: 0xfff6d8, orbSize: 0.0, orbGlow: 0.0, cloudC: 0xffffff, cloudI: 0.45, tilt: 0.6, puff: 0, ridge: 0, peak: 0, bokeh: 0.8
  },
  alpin: {
    sunC: 0xfff6e6, sunI: 0.60, sunDir: [-0.55, 1.0, 0.35], skyC: 0xcfe2ff, gndC: 0xd6dce8, hemiI: 0.48,
    rimC: 0xffffff, rimI: 0.42, mistI: 0.9, glow: 1.0, lamp: 1.2, exposure: 1.0, sat: 1.08, contrast: 1.06,
    shTint: 0xf0f4ff, hiTint: 0xfffdf8, bloom: 0.45, bloomTh: 1.0, vig: 0.26, vigC: 0x3f5a90, stars: 0,
    orbC: 0xfffbe8, orbSize: 0.05, orbGlow: 0.7, cloudC: 0xffffff, cloudI: 0.7, tilt: 0.7, puff: 0.6, ridge: 1, peak: 1, bokeh: 0
  },
  abend: {
    sunC: 0xa9b8ff, sunI: 0.36, sunDir: [0.55, 0.95, 0.5], skyC: 0xb0b6f0, gndC: 0xb4a4d0, hemiI: 0.56,
    rimC: 0xffc998, rimI: 0.5, mistI: 0.9, glow: 2.6, lamp: 2.1, exposure: 1.04, sat: 1.08, contrast: 1.06,
    shTint: 0xeeeaff, hiTint: 0xfff4e4, bloom: 0.85, bloomTh: 0.8, vig: 0.42, vigC: 0x1d1a44, stars: 0.75,
    orbC: 0xfdf6e2, orbSize: 0.042, orbGlow: 0.6, cloudC: 0xb9a9dc, cloudI: 0.5, tilt: 0.7, puff: 0.8, ridge: 0.9, peak: 0.1, bokeh: 0
  },
  nacht: {
    sunC: 0x93a8ff, sunI: 0.32, sunDir: [0.5, 1.0, 0.4], skyC: 0x8c98e0, gndC: 0x8478b4, hemiI: 0.48,
    rimC: 0xbfd0ff, rimI: 0.5, mistI: 0.9, glow: 3.0, lamp: 2.4, exposure: 1.04, sat: 1.06, contrast: 1.07,
    shTint: 0xe8ecff, hiTint: 0xfff6ea, bloom: 0.95, bloomTh: 0.74, vig: 0.48, vigC: 0x0d0f30, stars: 1,
    orbC: 0xf6f6ff, orbSize: 0.045, orbGlow: 0.7, cloudC: 0x7f86c4, cloudI: 0.4, tilt: 0.7, puff: 0.8, ridge: 0.8, peak: 0.1, bokeh: 0
  }
};
const COLOR_KEYS = ['sunC', 'skyC', 'gndC', 'rimC', 'shTint', 'hiTint', 'vigC', 'orbC', 'cloudC'];
const NUM_KEYS = ['sunI', 'hemiI', 'rimI', 'mistI', 'glow', 'lamp', 'exposure', 'sat', 'contrast', 'bloom', 'bloomTh', 'vig', 'stars', 'orbSize', 'orbGlow', 'cloudI', 'tilt', 'puff', 'ridge', 'peak', 'bokeh'];
function resolveMood(def) {
  const base = MOODS.tag, m = {};
  COLOR_KEYS.forEach(k => { const v = def[k] ?? base[k]; m[k] = v && v.isColor ? v.clone() : new THREE.Color(v); });
  NUM_KEYS.forEach(k => { m[k] = def[k] ?? base[k]; });
  const d = def.sunDir ?? base.sunDir; m.sunDir = (d.isVector3 ? d.clone() : new THREE.Vector3(d[0], d[1], d[2])).normalize();
  return m;
}
function mixMood(out, a, b, k) {
  COLOR_KEYS.forEach(key => out[key].copy(a[key]).lerp(b[key], k));
  NUM_KEYS.forEach(key => { out[key] = lerp(a[key], b[key], k); });
  out.sunDir.copy(a.sunDir).lerp(b.sunDir, k).normalize();
  return out;
}

const QUALITY = {
  high: { dpr: 2, msaa: 4, shadow: 2048, shadowRadius: 3.2, post: true, tilt: true, mips: 4, fx: 1, ao: true },
  mid: { dpr: 1.5, msaa: 2, shadow: 1024, shadowRadius: 2.0, post: true, tilt: false, mips: 3, fx: 0.7 },
  low: { dpr: 1.25, msaa: 0, shadow: 512, shadowRadius: 1.2, post: false, tilt: false, mips: 0, fx: 0.45 }
};
const Q_ORDER = ['high', 'mid', 'low'];

export function createGfx({ renderer, scene, camera, sun, hemi }) {
  const gl = renderer.getContext();
  const gfx = { MOODS, QUALITY, quality: 'high', auto: true, software: false, fx: 1 };

  /* ---------- gemeinsame Uniforms ---------- */
  const U = {
    uTime: { value: 0 }, uWind: { value: 1 },
    uRimColor: { value: new THREE.Color(1, 1, 1) }, uRimStr: { value: 0.35 },
    uMistColor: { value: new THREE.Color(1, 1, 1) }, uMist: { value: 0.8 },
    uGlow: { value: 1 }, uLamp: { value: 1.15 }, uPx: { value: 400 }
  };
  gfx.uniforms = U;

  /* ---------- kleine Texturen ---------- */
  function canvasTex(w, h, draw, srgb = true) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const softTex = canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (let i = 0; i <= 10; i++) { const x = i / 10; gr.addColorStop(x, 'rgba(255,255,255,' + (Math.exp(-x * x * 4.2) * (1 - x * x * x)).toFixed(3) + ')'); }
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  });
  const blobTex = canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.7)'); gr.addColorStop(.8, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  });
  const glintTex = canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    g.fillStyle = '#fff'; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 3.2 : 30; g.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); }
    g.closePath(); g.fill();
  });
  gfx.softTex = softTex; gfx.blobTex = blobTex; gfx.glintTex = glintTex;

  /* Toon-Verlauf: Schatten, Halbton, Licht mit weichen Übergängen */
  const toonGrad = (() => {
    const n = 64, d = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1);
      const v = 0.15 + 0.45 * smooth(0.40, 0.50, x) + 0.40 * smooth(0.66, 0.78, x);
      d[i] = Math.round(v * 255);
    }
    const t = new THREE.DataTexture(d, n, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
  })();
  gfx.toonGrad = toonGrad;

  /* ---------- Toon-Material: Rim-Light, Bodennebel, Wind, Wasser ---------- */
  function toonCompile(sh) {
    sh.uniforms.uTime = U.uTime; sh.uniforms.uWind = U.uWind; sh.uniforms.uRimColor = U.uRimColor; sh.uniforms.uRimStr = U.uRimStr;
    sh.uniforms.uMistColor = U.uMistColor; sh.uniforms.uMist = U.uMist; sh.uniforms.uGlow = U.uGlow;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGW;\nuniform float uTime;\nuniform float uWind;\n#if defined( GFX_WATER ) || defined( GFX_HAIR ) || defined( GFX_KNIT )\nvarying vec2 vGUv;\n#endif')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 gWP = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          gWP = instanceMatrix * gWP;
        #endif
        gWP = modelMatrix * gWP;
        #ifdef GFX_WIND
          float gH = max( gWP.y - 0.15, 0.0 );
          float gP = uTime * 1.7 + gWP.x * 0.45 + gWP.z * 0.35;
          gWP.xyz += vec3( sin( gP ) + 0.4 * sin( gP * 2.3 + 1.0 ), 0.0, cos( gP * 0.8 ) * 0.7 ) * ( uWind * float( GFX_WIND ) * gH );
          mvPosition = viewMatrix * gWP; gl_Position = projectionMatrix * mvPosition;
        #endif
        #if defined( GFX_WATER ) || defined( GFX_HAIR ) || defined( GFX_KNIT )
          vGUv = uv;
        #endif
        vGW = gWP.xyz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vGW;\nuniform float uTime;\nuniform vec3 uRimColor;\nuniform float uRimStr;\nuniform vec3 uMistColor;\nuniform float uMist;\nuniform float uGlow;\n#if defined( GFX_WATER ) || defined( GFX_HAIR ) || defined( GFX_KNIT )\nvarying vec2 vGUv;\n#endif
        float gH2( vec2 p ) { p = fract( p * vec2( 0.1031, 0.1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x ); }
        float gVN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); i += 137.0;
          return mix( mix( gH2( i ), gH2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gH2( i + vec2( 0.0, 1.0 ) ), gH2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        #ifdef GFX_HAIR
          // Strähnen: feine Längsstreifen in der Haarfarbe
          diffuseColor.rgb *= 0.90 + 0.24 * gVN( vec2( vGUv.x * 64.0, vGUv.y * 2.4 ) );
        #endif
        #ifdef GFX_KNIT
          // Strickmuster: kleine Maschen in V-Form
          { vec2 k = vGUv * vec2( float( GFX_KNIT ), float( GFX_KNIT ) * 0.42 ); float s = abs( fract( k.x ) - 0.5 ); float m = fract( k.y + s * 0.9 );
            diffuseColor.rgb *= mix( 0.80, 1.05, smoothstep( 0.0, 0.3, m ) * smoothstep( 1.0, 0.7, m ) ) * ( 1.0 - 0.16 * smoothstep( 0.36, 0.5, s ) ); }
        #endif
        #ifdef GFX_WATER
          float gSpark = 0.0;
          {
            vec2 p = vGW.xz; float t = uTime;
            float r = length( vGUv - 0.5 ) * 2.0;
            float n = sin( p.x * 2.1 + t * 0.9 + sin( p.y * 1.7 + t * 0.6 ) * 1.3 ) * 0.5 + sin( p.y * 2.7 - t * 0.7 + sin( p.x * 1.3 - t * 0.5 ) * 1.5 ) * 0.5;
            float n2 = sin( p.x * 3.1 - t * 0.9 + n * 1.8 ) * sin( p.y * 2.7 + t * 0.7 - n * 1.4 );
            diffuseColor.rgb = mix( diffuseColor.rgb * vec3( 0.80, 0.88, 0.96 ), diffuseColor.rgb * 1.08 + vec3( 0.02, 0.07, 0.06 ), smoothstep( 0.25, 1.0, r + n * 0.06 ) );
            diffuseColor.rgb += vec3( 0.1, 0.13, 0.13 ) * smoothstep( 0.62, 0.95, n2 );
            float foam = smoothstep( 0.9, 0.955, r + 0.035 * n + 0.012 * sin( atan( vGUv.y - 0.5, vGUv.x - 0.5 ) * 14.0 + t * 1.2 ) );
            float ring = smoothstep( 0.03, 0.0, abs( r + 0.03 * n - 0.8 - 0.03 * sin( t * 0.8 ) ) ) * 0.35;
            diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), max( foam * 0.9, ring ) );
            gSpark = pow( max( n2, 0.0 ), 30.0 ) * ( 1.0 - foam );
          }
        #endif`)
      .replace('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;', `
        vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance * uGlow;
        {
          vec3 gN = normalize( normal ); vec3 gV = normalize( vViewPosition );
          float gF = pow( 1.0 - saturate( dot( gN, gV ) ), 2.8 );
          float gUp = 0.5 + 0.5 * gN.y;
          outgoingLight += ( diffuseColor.rgb * 0.75 + 0.25 ) * uRimColor * ( gF * gUp * uRimStr );
          #ifdef GFX_WATER
            outgoingLight += vec3( 1.0, 0.98, 0.92 ) * gSpark * 1.1;
          #endif
          #if NUM_DIR_LIGHTS > 0
          {
            vec3 gL = directionalLights[ 0 ].direction; vec3 gH = normalize( gL + gV );
            float gLit = saturate( dot( reflectedLight.directDiffuse, vec3( 0.45 ) ) / max( dot( diffuseColor.rgb, vec3( 0.45 ) ), 0.05 ) );
            #ifdef GFX_HAIR
              // Glanzband quer über das Haar
              vec3 gT = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz - gN * dot( gN, ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) + 1e-4 );
              float gTH = dot( gT, gH ) + ( gVN( vec2( vGUv.x * 40.0, 1.0 ) ) - 0.5 ) * 0.16;
              float gBand = pow( max( 1.0 - gTH * gTH, 0.0 ), 26.0 ) * smoothstep( 0.0, 0.5, dot( gN, gH ) );
              outgoingLight += ( diffuseColor.rgb * 1.3 + 0.10 ) * gBand * ( 0.12 + 0.42 * gLit );
            #elif defined( GFX_SKIN )
              // Haut: warmer Übergang zwischen Licht und Schatten, zarter Glanz
              float gW = dot( gN, gL ); outgoingLight += vec3( 0.13, 0.030, 0.012 ) * smoothstep( -0.35, 0.15, gW ) * smoothstep( 0.75, 0.2, gW );
              outgoingLight += vec3( 0.09, 0.08, 0.07 ) * pow( saturate( dot( gN, gH ) ), 22.0 ) * gLit;
            #elif defined( GFX_KNIT )
              outgoingLight += diffuseColor.rgb * pow( 1.0 - saturate( dot( gN, gV ) ), 2.0 ) * 0.22;
            #else
              // weicher Lichtfleck auf runden Formen, damit sie Volumen bekommen
              vec3 gSp = pow( saturate( dot( gN, gH ) ), 30.0 ) * gLit * ( diffuseColor.rgb * 0.5 + 0.5 ) * 0.10;
              outgoingLight += gSp;
            #endif
            #ifdef GFX_SNOW
              // Schneekristalle, die beim Bewegen der Kamera aufblitzen
              vec2 gC = floor( vGW.xz * 30.0 ); float gR = gH2( gC + 7.0 ); vec2 gO = fract( vGW.xz * 30.0 ) - 0.5;
              float gTw = pow( 0.5 + 0.5 * sin( gR * 900.0 + dot( cameraPosition.xz, vec2( 2.3, 1.7 ) ) + uTime * ( 0.4 + gR ) ), 6.0 );
              outgoingLight += vec3( 0.95, 0.98, 1.0 ) * step( 0.955, gR ) * smoothstep( 0.42, 0.08, length( gO ) ) * gTw * ( 0.25 + 0.9 * gLit );
              outgoingLight *= mix( vec3( 0.93, 0.96, 1.03 ), vec3( 1.0 ), gLit );
            #endif
          }
          #endif
          #ifndef GFX_WATER
          {
            // gemalte Flächen: sanfte Farbwolken, am Boden stärker; unten an Wänden und Figuren ein weicher Bodenschatten
            vec3 gWN = inverseTransformDirection( gN, viewMatrix );
            vec2 gQ = vGW.xz + vGW.y * vec2( 0.37, 0.61 );
            float gNo = gVN( gQ * 0.62 ) * 0.62 + gVN( gQ * 2.7 + 9.0 ) * 0.38;
            float gGr = smoothstep( 0.86, 0.98, gWN.y ) * ( 1.0 - smoothstep( 0.12, 0.4, abs( vGW.y ) ) );
            outgoingLight *= mix( vec3( 0.965, 0.965, 0.985 ) + 0.06 * gNo, mix( vec3( 0.885, 0.915, 0.985 ), vec3( 1.045, 1.03, 1.0 ), smoothstep( 0.22, 0.74, gNo ) ), gGr );
            float gAo = ( 1.0 - smoothstep( 0.0, 0.75, vGW.y ) ) * smoothstep( -0.12, 0.04, vGW.y ) * ( 1.0 - smoothstep( 0.35, 0.85, gWN.y ) );
            outgoingLight *= mix( vec3( 1.0 ), vec3( 0.70, 0.66, 0.80 ), gAo * 0.55 );
          }
          #endif
          float gM = smoothstep( -1.0, -6.5, vGW.y ) * uMist;
          outgoingLight = mix( outgoingLight, uMistColor, gM );
        }`);
  }
  function patchToon(m, flags = {}) {
    m.defines = Object.assign(m.defines || {}, {});
    if (flags.wind) m.defines.GFX_WIND = Number(flags.wind).toFixed(4);
    if (flags.water) m.defines.GFX_WATER = '';
    if (flags.hair) m.defines.GFX_HAIR = '';
    if (flags.skin) m.defines.GFX_SKIN = '';
    if (flags.snow) m.defines.GFX_SNOW = '';
    if (flags.knit) m.defines.GFX_KNIT = Number(flags.knit).toFixed(1);
    m.onBeforeCompile = toonCompile;
    return m;
  }
  function toon(params = {}, flags = {}) {
    return patchToon(new THREE.MeshToonMaterial(Object.assign({ gradientMap: toonGrad }, params)), flags);
  }
  /* Leuchtende Basic-Materialien (Lämpchen, Sterne) bekommen eine stimmungsabhängige Helligkeit über 1 */
  function lampCompile(sh) {
    sh.uniforms.uLamp = U.uLamp;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLamp;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= uLamp;');
  }
  function patchLamp(m) { m.onBeforeCompile = lampCompile; return m; }
  Object.assign(gfx, { toon, patchToon, patchLamp, canvasTex });

  /* ---------- Himmel: bildschirmfester Verlauf mit Wolken, Sternen, Sonne/Mond ---------- */
  const skyU = {
    uTop: { value: new THREE.Color(0xfde2ec) }, uBot: { value: new THREE.Color(0xfff6e8) }, uTime: U.uTime,
    uAspect: { value: 1 }, uStars: { value: 0 }, uYaw: { value: 0 },
    uOrb: { value: new THREE.Vector4(0.76, 0.8, 0.05, 0.6) }, uOrbC: { value: new THREE.Color(1, 1, 1) },
    uCloudC: { value: new THREE.Color(1, 1, 1) }, uCloud: { value: 0.5 }, uRidge: { value: 0 }, uPeak: { value: 0 }, uBokeh: { value: 0 }
  };
  const fsGeo = new THREE.BufferGeometry();
  fsGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  fsGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyU, depthTest: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 1.0, 1.0 ); }',
    fragmentShader: `
      varying vec2 vUv; uniform vec3 uTop; uniform vec3 uBot; uniform float uTime; uniform float uAspect; uniform float uStars; uniform float uYaw;
      uniform vec4 uOrb; uniform vec3 uOrbC; uniform vec3 uCloudC; uniform float uCloud; uniform float uRidge; uniform float uPeak; uniform float uBokeh;
      float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
      float vn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
        return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), f.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), f.x ), f.y ); }
      float starLayer( vec2 uv, float n, float t ) {
        vec2 g = uv * n; vec2 id = floor( g ); vec2 f = fract( g ) - 0.5;
        float r = h21( id ); if ( r < 0.72 ) return 0.0;
        vec2 o = ( vec2( h21( id + 3.1 ), h21( id + 7.7 ) ) - 0.5 ) * 0.7;
        float d = length( f - o );
        float tw = 0.6 + 0.4 * sin( t * ( 1.0 + r * 3.0 ) + r * 40.0 );
        float b = pow( ( r - 0.72 ) / 0.28, 2.2 );
        return smoothstep( 0.11, 0.0, d ) * ( 0.25 + b * 1.6 ) * tw;
      }
      float ridgeH( float x, float s ) {
        float soft = vn( vec2( x * 6.5 + s, s ) ) * 0.72 + vn( vec2( x * 17.0 + s, s + 5.0 ) ) * 0.3;
        float a = 1.0 - abs( 2.0 * vn( vec2( x * 8.0 + s, s + 2.0 ) ) - 1.0 ), b = 1.0 - abs( 2.0 * vn( vec2( x * 21.0 + s, s + 8.0 ) ) - 1.0 );
        return mix( soft * 0.85, a * 0.75 + b * 0.25 + 0.04 * vn( vec2( x * 90.0, s ) ), uPeak );
      }
      void main() {
        vec2 uv = vUv; vec2 p = vec2( ( uv.x - 0.5 ) * uAspect, uv.y );
        vec3 col = mix( uBot, uTop, smoothstep( 0.0, 1.0, uv.y ) );
        // weiche Wolkenschleier
        vec2 cp = vec2( p.x * 1.6 + uTime * 0.012 + uYaw * 0.4, p.y * 4.2 );
        float c = vn( cp ) * 0.68 + vn( cp * 2.6 + 4.0 ) * 0.32;
        c = smoothstep( 0.5, 0.86, c ) * ( 0.35 + 0.65 * smoothstep( 0.0, 0.5, uv.y ) );
        col = mix( col, uCloudC, c * uCloud * 0.5 );
        // Sterne
        if ( uStars > 0.002 ) {
          vec2 sp = p + vec2( uYaw * 0.25, 0.0 );
          float s = starLayer( sp, 24.0, uTime ) + starLayer( sp + 13.7, 46.0, uTime * 1.3 ) * 0.6;
          col += vec3( 1.0, 0.97, 0.9 ) * s * uStars * smoothstep( 0.18, 0.75, uv.y ) * ( 1.0 - c * 0.8 );
        }
        // Sonne oder Mond
        if ( uOrb.z > 0.001 ) {
          vec2 op = vec2( ( uOrb.x - 0.5 ) * uAspect, uOrb.y );
          float d = length( p - op );
          float disc = smoothstep( uOrb.z, uOrb.z * 0.86, d );
          float halo = exp( - d * d / ( uOrb.z * uOrb.z * 14.0 ) ) * uOrb.w * 0.55 + exp( - d / ( uOrb.z * 9.0 ) ) * uOrb.w * 0.25;
          col = mix( col, uOrbC * 1.25, disc * 0.95 ) + uOrbC * halo * ( 1.0 - disc );
        }
        // ferne Höhenzüge in drei Ebenen, die aus dem Dunst steigen, darunter ein Wolkenmeer
        if ( uRidge > 0.002 ) {
          for ( int i = 0; i < 3; i++ ) {
            float k = float( i );
            float x = p.x + uYaw * ( 0.10 + 0.07 * k );
            float top = 0.80 - 0.06 * k + ( 0.13 + 0.06 * uPeak ) * ( ridgeH( x, 11.0 + k * 17.0 ) - 0.3 );
            // Tannenreihen auf den vorderen Hügeln
            if ( i > 0 ) { float q = x * ( 105.0 - 30.0 * k ); float tr = h21( vec2( floor( q ), k ) ); top += ( 1.0 - uPeak ) * step( 0.42, tr ) * ( 0.008 + 0.014 * tr ) * ( 0.55 + 0.45 * k ) * max( 0.0, 1.0 - abs( fract( q ) - 0.5 ) * 2.3 ); }
            float inside = smoothstep( 0.0, 0.0035, top - uv.y );
            vec3 base = mix( uBot, uTop, 0.62 + 0.1 * k ) * mix( vec3( 1.0 ), vec3( 0.70, 0.76, 0.90 ), 0.62 + 0.24 * k );
            float snow = uPeak * smoothstep( -0.006, 0.012, uv.y - ( 0.80 - 0.06 * k ) - 0.012 + 0.075 * ( vn( vec2( x * 34.0 + uv.y * 20.0, uv.y * 26.0 ) ) - 0.45 ) );
            base = mix( base, mix( uBot, vec3( 1.0 ), 0.6 ), snow * 0.75 );
            float mist = smoothstep( 0.02, 0.24, top - uv.y );
            col = mix( col, mix( base, uBot, mist * 0.94 ), inside * uRidge );
          }
          float cs = vn( vec2( p.x * 8.0 + uTime * 0.02 + uYaw * 0.35, uv.y * 13.0 ) ) * 0.6 + vn( vec2( p.x * 18.0 - uTime * 0.015 + uYaw * 0.35, uv.y * 30.0 + 3.0 ) ) * 0.4;
          float band = smoothstep( 0.66, 0.5, uv.y );
          col = mix( col, mix( uBot, uCloudC, 0.45 ), smoothstep( 0.42, 0.66, cs ) * band * 0.85 * uRidge );
          col *= mix( vec3( 1.0 ), vec3( 0.89, 0.91, 0.98 ), smoothstep( 0.55, 0.3, cs ) * band * uRidge );
        }
        // Innenräume: weiche warme Lichtkreise im Hintergrund
        if ( uBokeh > 0.002 ) {
          vec3 bk = vec3( 0.0 );
          for ( int L = 0; L < 2; L++ ) {
            float n = L == 0 ? 5.0 : 9.0; vec2 g = ( p + vec2( uYaw * 0.12, uTime * 0.004 * ( 1.0 + float( L ) ) ) ) * n; vec2 id = floor( g ); vec2 f = fract( g ) - 0.5; float r = h21( id + 5.0 * float( L ) );
            if ( r > 0.45 ) { vec2 o = ( vec2( h21( id + 2.3 ), h21( id + 6.1 ) ) - 0.5 ) * 0.4; float rad = 0.12 + 0.16 * fract( r * 7.3 ); float d = length( f - o );
              float disc = smoothstep( rad, rad * 0.82, d ) * ( 0.55 + 0.45 * smoothstep( rad * 0.5, rad, d ) );
              bk += mix( vec3( 1.0, 0.80, 0.50 ), vec3( 1.0, 0.68, 0.66 ), fract( r * 13.0 ) ) * disc * ( 0.5 + 0.5 * sin( uTime * 0.5 + r * 30.0 ) ); }
          }
          col = mix( col, col * vec3( 0.97, 0.93, 0.92 ) + bk * 0.16, uBokeh );
        }
        gl_FragColor = vec4( col, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const skyMesh = new THREE.Mesh(fsGeo, skyMat); skyMesh.frustumCulled = false; skyMesh.renderOrder = 10000; skyMesh.name = 'gfxSky'; // nach allem Deckenden gezeichnet: nur sichtbare Himmelspixel werden berechnet
  scene.add(skyMesh);
  const sky = { top: new THREE.Color(0xfde2ec), bot: new THREE.Color(0xfff6e8), lum: 0.9, ref: null };
  const hsl = {};
  function skyLum() { return sky.top.getHSL(hsl, THREE.SRGBColorSpace).l * 0.6 + sky.bot.getHSL(hsl, THREE.SRGBColorSpace).l * 0.4; }

  /* ---------- Stimmung ---------- */
  const mood = { name: 'tag', base: resolveMood(MOODS.tag), from: resolveMood(MOODS.tag), to: resolveMood(MOODS.tag), cur: resolveMood(MOODS.tag), t: 1, dur: 0, explicit: false, lightsManual: false, snap: null };
  // Orte, die keine Stimmung wählen (nur setSky), bekommen eine vorsichtige Variante: ihre Lichter sind für das alte Bild abgestimmt
  const SAFE = m => Object.assign({}, m, { glow: Math.min(m.glow, 1.35), lamp: Math.min(m.lamp, 1.35), bloom: Math.min(m.bloom, 0.48), bloomTh: 1.0, exposure: 1.0 });
  const NIGHT = resolveMood(MOODS.nacht), NIGHT_SAFE = resolveMood(SAFE(MOODS.nacht)), DAY = resolveMood(MOODS.tag);
  const sunDir = new THREE.Vector3(-0.5, 1, 0.55).normalize();
  const shadowFit = { cx: 0, cz: 0, half: 14 };
  function lightSnap() { return [sun.intensity, sun.color.getHex(), hemi.intensity, hemi.color.getHex(), hemi.groundColor.getHex()].join('|'); }
  function applyMood() {
    const m = mood.cur;
    // Himmel heller oder dunkler als beim Betreten des Ortes: Stimmung gleitet Richtung Nacht bzw. Tag
    let src = mood.base;
    if (sky.ref !== null) {
      if (sky.lum < sky.ref - 0.02) src = mixMood(m, mood.base, mood.explicit ? NIGHT : NIGHT_SAFE, clamp((sky.ref - sky.lum) / Math.max(sky.ref - 0.24, 0.08), 0, 1));
      else if (sky.lum > sky.ref + 0.02) src = mixMood(m, mood.base, DAY, clamp((sky.lum - sky.ref) / Math.max(0.86 - sky.ref, 0.08), 0, 1));
    }
    if (src !== m) mixMood(m, src, src, 0);
    // Hat ein Ort die Lichter selbst verstellt (E.sun / E.hemi), bleiben sie unangetastet, bis wieder eine Stimmung gesetzt wird
    if (!mood.lightsManual && mood.snap && mood.snap !== lightSnap()) mood.lightsManual = true;
    if (!mood.lightsManual) {
      sun.color.copy(m.sunC); sun.intensity = m.sunI * PI; sunDir.copy(m.sunDir);
      hemi.color.copy(m.skyC); hemi.groundColor.copy(m.gndC); hemi.intensity = m.hemiI * PI;
      mood.snap = lightSnap();
    }
    U.uRimColor.value.copy(m.rimC); U.uRimStr.value = m.rimI;
    U.uMist.value = m.mistI; U.uMistColor.value.copy(sky.bot).lerp(sky.top, 0.25);
    U.uGlow.value = m.glow; U.uLamp.value = m.lamp;
    renderer.toneMappingExposure = m.exposure;
    skyU.uStars.value = scene.fog ? 0 : m.stars; skyU.uOrb.value.z = scene.fog ? 0 : m.orbSize; skyU.uOrb.value.w = m.orbGlow; skyU.uOrbC.value.copy(m.orbC);
    skyU.uCloudC.value.copy(m.cloudC); skyU.uCloud.value = m.cloudI;
    const ind = gfx.indoor; skyU.uRidge.value = scene.fog || ind ? 0 : m.ridge; skyU.uPeak.value = m.peak; skyU.uBokeh.value = scene.fog ? 0 : ind ? 0.8 : m.bokeh; if (ind) skyU.uOrb.value.z = 0;
    puffs.opacity = m.puff;
    const f = finalMat.uniforms;
    f.uExposure.value = m.exposure; f.uSat.value = m.sat; f.uContrast.value = m.contrast; f.uShTint.value.copy(m.shTint); f.uHiTint.value.copy(m.hiTint);
    f.uBloom.value = m.bloom; f.uVig.value = m.vig; f.uVigC.value.copy(m.vigC); f.uTilt.value = m.tilt;
    brightMat.uniforms.uTh.value = m.bloomTh;
  }
  /** Stimmung setzen: Name ('tag','morgen','rosa','innen','alpin','abend','nacht') oder Objekt mit Feldern wie in MOODS (optional { base: 'abend', ... }). dur = Überblendzeit in Sekunden. */
  function setMood(def, dur = 0, keepLights = false) {
    let d = def;
    if (typeof def === 'string') { d = MOODS[def] || MOODS.tag; mood.name = MOODS[def] ? def : 'tag'; }
    else if (def && def.base) { d = Object.assign({}, MOODS[def.base] || MOODS.tag, def); mood.name = def.base; }
    else mood.name = 'custom';
    mood.explicit = true; mood.lightsManual = !!keepLights; if (!keepLights) mood.snap = null;
    mixMood(mood.from, mood.base, mood.base, 0);
    mood.to = resolveMood(d);
    if (dur > 0) { mood.t = 0; mood.dur = dur; }
    else { mood.t = 1; mixMood(mood.base, mood.to, mood.to, 0); applyMood(); }
    return mood.name;
  }
  function setSky(top, bot) {
    try { sky.top.set(top); sky.bot.set(bot); } catch (e) {}
    skyU.uTop.value.copy(sky.top); skyU.uBot.value.copy(sky.bot);
    sky.lum = skyLum();
    applyMood();
  }
  /** Vor dem Aufbau eines Ortes: alles auf neutralen Tag zurück */
  function beginWorld() {
    gfx.indoor = false; sky.ref = null; setMood('tag', 0); mood.explicit = false; mood.lightsManual = false; mood.snap = lightSnap();
    puffs.clear();
  }
  /** Nach dem Aufbau: Stimmung automatisch wählen, falls der Ort keine gesetzt hat; Schattenbereich anpassen */
  function endWorld(cfg = {}) {
    const manual = mood.snap !== lightSnap();
    if (!mood.explicit) {
      const l = skyLum();
      const name = l < 0.3 ? 'nacht' : l < 0.5 ? 'abend' : 'tag';
      setMood(SAFE(MOODS[name]), 0, manual); mood.explicit = false; mood.name = name + ' (auto)';
    }
    sky.ref = sky.lum;
    const b = cfg.bounds || { r: 8 };
    if (b.rect) { shadowFit.cx = (b.rect[0] + b.rect[1]) / 2; shadowFit.cz = (b.rect[2] + b.rect[3]) / 2; shadowFit.half = Math.max(13.5, Math.hypot(b.rect[1] - b.rect[0], b.rect[3] - b.rect[2]) / 2 + 4); }
    else { shadowFit.cx = b.cx || 0; shadowFit.cz = b.cz || 0; shadowFit.half = Math.max(13.5, (b.r || 8) + 5); }
    shadowFit.half = Math.min(shadowFit.half, 22);
    fitShadow();
    applyMood();
    adapt.grace = 3.5;
  }
  function fitShadow() {
    const c = sun.shadow.camera, h = shadowFit.half;
    c.left = -h; c.right = h; c.top = h; c.bottom = -h; c.near = 1; c.far = 70; c.updateProjectionMatrix();
  }
  /** Sonne steht fest über der Insel (stabile Schatten ohne Flimmern) */
  function updateSun() {
    sun.target.position.set(shadowFit.cx, 0, shadowFit.cz);
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 30);
  }
  /** Innenraum ohne eigene Stimmung: kein Horizont und keine Sonne hinter den Wänden */
  function setIndoor(on = true) { gfx.indoor = on; applyMood(); }
  Object.assign(gfx, { setIndoor, setMood, setSky, beginWorld, endWorld, updateSun, mood, sky });

  /* ---------- Post-Processing ---------- */
  const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const fsMesh = new THREE.Mesh(fsGeo, null); fsMesh.frustumCulled = false;
  const FS_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
  const mkPass = (uniforms, frag, extra = {}) => new THREE.ShaderMaterial(Object.assign({ uniforms, vertexShader: FS_VERT, fragmentShader: frag, depthTest: false, depthWrite: false, toneMapped: false }, extra));
  const downMat = mkPass({ tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } }, `
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel;
    void main(){ vec3 c = texture2D( tSrc, vUv + uTexel * vec2( -1.0, -1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, -1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( -1.0, 1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, 1.0 ) ).rgb;
      gl_FragColor = vec4( min( c * 0.25, vec3( 12.0 ) ), 1.0 ); }`);
  const brightMat = mkPass({ tSrc: { value: null }, uTh: { value: 0.95 }, uKnee: { value: 0.22 } }, `
    varying vec2 vUv; uniform sampler2D tSrc; uniform float uTh; uniform float uKnee;
    void main(){ vec3 c = texture2D( tSrc, vUv ).rgb; if ( !( c.r >= 0.0 && c.r < 64.0 ) ) c.r = 0.0; if ( !( c.g >= 0.0 && c.g < 64.0 ) ) c.g = 0.0; if ( !( c.b >= 0.0 && c.b < 64.0 ) ) c.b = 0.0; float br = max( c.r, max( c.g, c.b ) );
      float s = clamp( br - uTh + uKnee, 0.0, 2.0 * uKnee ); s = s * s / ( 4.0 * uKnee + 1e-4 );
      float k = max( s, br - uTh ) / max( br, 1e-4 );
      gl_FragColor = vec4( min( c * k, vec3( 2.5 ) ), 1.0 ); }`);
  const upMat = mkPass({ tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uW: { value: 1 } }, `
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW;
    void main(){ vec3 c = texture2D( tSrc, vUv + uTexel * vec2( -1.0, -1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, -1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( -1.0, 1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, 1.0 ) ).rgb;
      gl_FragColor = vec4( c * 0.25 * uW, 1.0 ); }`, { blending: THREE.AdditiveBlending, transparent: true });
  /* Tiefenschatten: aus dem Tiefenbild berechnete weiche Schatten in Ecken, unter Dächern, zwischen Figuren (halbe Auflösung, 8-Bit-Ziel) */
  const aoMat = mkPass({ tDepth: { value: null }, uP: { value: new THREE.Vector4() }, uT: { value: new THREE.Vector2() } }, `
    varying vec2 vUv; uniform highp sampler2D tDepth; uniform vec4 uP; uniform vec2 uT;
    vec3 vp( vec2 uv ) { float d = texture2D( tDepth, uv ).x; float z = uP.z * uP.w / ( ( uP.w - uP.z ) * d - uP.w ); return vec3( ( uv * 2.0 - 1.0 ) * uP.xy * - z, z ); }
    void main() {
      vec3 P = vp( vUv );
      if ( P.z < - 60.0 ) { gl_FragColor = vec4( 1.0 ); return; }
      vec3 r = vp( vUv + vec2( uT.x, 0.0 ) ) - P, l = P - vp( vUv - vec2( uT.x, 0.0 ) ), u = vp( vUv + vec2( 0.0, uT.y ) ) - P, d = P - vp( vUv - vec2( 0.0, uT.y ) );
      vec3 n = cross( abs( r.z ) < abs( l.z ) ? r : l, abs( u.z ) < abs( d.z ) ? u : d ); float nl = length( n );
      if ( !( nl > 1e-9 ) ) { gl_FragColor = vec4( 1.0 ); return; }
      n /= nl;
      const float R = 0.75; vec2 rad = R / ( - P.z * 2.0 * uP.xy );
      float a = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
      float sum = 0.0;
      for ( int i = 0; i < 11; i++ ) {
        float k = ( float( i ) + 0.3 + 0.7 * a ) / 11.0; float th = ( float( i ) * 2.39996 + a * 6.28318 );
        vec3 v = vp( vUv + vec2( cos( th ), sin( th ) ) * rad * k ) - P;
        float vv = dot( v, v ), vn = dot( v, n ) - 0.025 - 0.0012 * - P.z; float f = max( R * R - vv, 0.0 );
        sum += f * f * f * max( vn / ( vv + 0.012 ), 0.0 );
      }
      float ao = clamp( 1.0 - sum * 5.0 / ( R * R * R * R * R * R * 11.0 ) * 0.62, 0.0, 1.0 );
      gl_FragColor = vec4( ao, clamp( - P.z / 64.0, 0.0, 1.0 ), 0.0, 1.0 );
    }`);
  const aoBlur = mkPass({ tSrc: { value: null }, uT: { value: new THREE.Vector2() } }, `
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uT;
    void main() {
      vec2 c = texture2D( tSrc, vUv ).xy; float s = c.x, w = 1.0;
      for ( int y = -1; y <= 1; y++ ) for ( int x = -1; x <= 1; x++ ) { if ( x == 0 && y == 0 ) continue; vec2 q = texture2D( tSrc, vUv + vec2( float( x ), float( y ) ) * 1.5 * uT ).xy; float k = max( 0.0, 1.0 - abs( q.y - c.y ) * 90.0 ); s += q.x * k; w += k; }
      gl_FragColor = vec4( s / w, c.y, 0.0, 1.0 );
    }`);
  const finalMat = mkPass({
    tMain: { value: null }, tHalf: { value: null }, tQuarter: { value: null }, tBloom: { value: null }, uQTexel: { value: new THREE.Vector2() },
    uBloom: { value: 0.4 }, uTilt: { value: 0.9 }, uTiltOn: { value: 1 }, uFocusY: { value: 0.47 }, uExposure: { value: 1 }, uSat: { value: 1.05 }, uContrast: { value: 1.04 },
    uShTint: { value: new THREE.Color(1, 1, 1) }, uHiTint: { value: new THREE.Color(1, 1, 1) }, uVig: { value: 0.25 }, uVigC: { value: new THREE.Color(0x4a4a78) }, uAspect: { value: 1 }, uFx: { value: 0 }, uTx: { value: new THREE.Vector2() }, tAo: { value: null }, uAo: { value: 0 }
  }, `
    varying vec2 vUv; uniform sampler2D tMain; uniform sampler2D tHalf; uniform sampler2D tQuarter; uniform sampler2D tBloom; uniform vec2 uQTexel;
    uniform float uBloom; uniform float uTilt; uniform float uTiltOn; uniform float uFocusY; uniform float uExposure; uniform float uSat; uniform float uContrast;
    uniform vec3 uShTint; uniform vec3 uHiTint; uniform float uVig; uniform vec3 uVigC; uniform float uAspect; uniform float uFx; uniform vec2 uTx; uniform sampler2D tAo; uniform float uAo;
    ${TONE_GLSL}
    float gL( vec3 c ) { return sqrt( clamp( dot( c, vec3( 0.299, 0.587, 0.114 ) ), 0.0, 1.0 ) ); }
    vec3 gfxAA( vec3 c ) {
      float m = gL( c ), nw = gL( texture2D( tMain, vUv + uTx * vec2( -1.0, 1.0 ) ).rgb ), ne = gL( texture2D( tMain, vUv + uTx ).rgb ), sw = gL( texture2D( tMain, vUv - uTx ).rgb ), se = gL( texture2D( tMain, vUv + uTx * vec2( 1.0, -1.0 ) ).rgb );
      float lo = min( m, min( min( nw, ne ), min( sw, se ) ) ), hi = max( m, max( max( nw, ne ), max( sw, se ) ) );
      if ( hi - lo < max( 0.04, hi * 0.1 ) ) return c;
      vec2 d = vec2( ( sw + se ) - ( nw + ne ), ( nw + sw ) - ( ne + se ) );
      float rd = max( ( nw + ne + sw + se ) * 0.03125, 0.0078 ); d = clamp( d / ( min( abs( d.x ), abs( d.y ) ) + rd ), -8.0, 8.0 ) * uTx;
      vec3 a = 0.5 * ( texture2D( tMain, vUv - d * 0.16667 ).rgb + texture2D( tMain, vUv + d * 0.16667 ).rgb );
      vec3 b = a * 0.5 + 0.25 * ( texture2D( tMain, vUv - d * 0.5 ).rgb + texture2D( tMain, vUv + d * 0.5 ).rgb );
      float lb = gL( b ); return ( lb < lo || lb > hi ) ? a : b;
    }
    void main(){
      vec3 c = texture2D( tMain, vUv ).rgb;
      if ( uFx > 0.5 ) c = gfxAA( c );
      if ( uTiltOn > 0.5 ) {
        float d = abs( vUv.y - uFocusY );
        float k = smoothstep( 0.25, 0.62, d ) * uTilt;
        if ( k > 0.004 ) {
          vec3 h = texture2D( tHalf, vUv ).rgb;
          vec3 q = ( texture2D( tQuarter, vUv + uQTexel * vec2( -0.5, -0.5 ) ).rgb + texture2D( tQuarter, vUv + uQTexel * vec2( 0.5, -0.5 ) ).rgb + texture2D( tQuarter, vUv + uQTexel * vec2( -0.5, 0.5 ) ).rgb + texture2D( tQuarter, vUv + uQTexel * vec2( 0.5, 0.5 ) ).rgb ) * 0.25;
          c = mix( c, h, min( k * 2.0, 1.0 ) ); c = mix( c, q, clamp( k * 2.0 - 1.0, 0.0, 1.0 ) );
        }
      }
      if ( uAo > 0.0 ) { float ao = texture2D( tAo, vUv ).r; float lm = dot( c, vec3( 0.3, 0.59, 0.11 ) ); c *= mix( vec3( 1.0 ), vec3( 0.42, 0.36, 0.56 ), ( 1.0 - ao ) * uAo * ( 1.0 - smoothstep( 1.1, 1.9, lm ) ) ); }
      vec3 bl = texture2D( tBloom, vUv ).rgb; if ( !( bl.r >= 0.0 && bl.r < 64.0 ) ) bl.r = 0.0; if ( !( bl.g >= 0.0 && bl.g < 64.0 ) ) bl.g = 0.0; if ( !( bl.b >= 0.0 && bl.b < 64.0 ) ) bl.b = 0.0;
      c += bl * uBloom;
      if ( !( c.r >= 0.0 ) ) c.r = 0.0; if ( !( c.g >= 0.0 ) ) c.g = 0.0; if ( !( c.b >= 0.0 ) ) c.b = 0.0;
      c = gfxShoulder( c * uExposure );
      float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
      c = mix( vec3( l ), c, uSat );
      c = ( c - 0.5 ) * uContrast + 0.5;
      c *= mix( uShTint, uHiTint, smoothstep( 0.05, 0.85, l ) );
      vec2 v = ( vUv - 0.5 ) * vec2( min( uAspect, 1.0 ) * 1.15 + 0.25, 1.0 );
      float vg = smoothstep( 0.32, 0.86, length( v ) );
      c = mix( c, c * uVigC * 1.6, vg * uVig );
      c = clamp( c, 0.0, 1.0 );
      c = mix( c * 12.92, 1.055 * pow( c, vec3( 0.41666 ) ) - 0.055, step( 0.0031308, c ) );
      float n = fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
      gl_FragColor = vec4( c + ( n - 0.5 ) / 255.0, 1.0 );
    }`);
  const post = { ok: false, main: null, half: null, quarter: null, mips: [], w: 0, h: 0 };
  function floatOK() {
    if (!renderer.capabilities.isWebGL2) return false;
    return !!(renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'));
  }
  function disposePost() {
    if (post.main && post.main.depthTexture) post.main.depthTexture.dispose();
    [post.main, post.half, post.quarter, post.ao, post.ao2, ...post.mips].forEach(t => t && t.dispose()); post.ao = post.ao2 = null;
    post.main = post.half = post.quarter = null; post.mips = []; post.ok = false;
  }
  function buildPost(w, h) {
    disposePost();
    const q = QUALITY[gfx.quality];
    if (!q.post || !floatOK() || w < 8 || h < 8) return;
    const opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
    const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const samples = iOS ? 0 : Math.min(q.msaa, renderer.capabilities.maxSamples || 0); // iOS: MSAA auf Float-Zielen erzeugt Farbrauschen
    post.main = new THREE.WebGLRenderTarget(w, h, Object.assign({}, opt, { depthBuffer: true, samples }));
    const sz = d => [Math.max(2, Math.round(w / d)), Math.max(2, Math.round(h / d))];
    post.half = new THREE.WebGLRenderTarget(...sz(2), opt);
    post.quarter = new THREE.WebGLRenderTarget(...sz(4), opt);
    for (let i = 0; i < q.mips; i++) post.mips.push(new THREE.WebGLRenderTarget(...sz(4 << i), opt));
    if (q.ao && !gfx.noAo) {
      const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter; post.main.depthTexture = dt;
      const o8 = { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
      post.ao = new THREE.WebGLRenderTarget(...sz(2), o8); post.ao2 = new THREE.WebGLRenderTarget(...sz(2), o8);
    }
    post.w = w; post.h = h; finalMat.uniforms.uFx.value = samples ? 0 : 1; finalMat.uniforms.uTx.value.set(1 / w, 1 / h);
    // Prüfen, ob das Gerät in Float-Ziele rendern kann, sonst still auf "niedrig"
    try {
      renderer.setRenderTarget(post.main); renderer.clear();
      const okMain = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      renderer.setRenderTarget(post.half); renderer.clear();
      const okHalf = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      renderer.setRenderTarget(null);
      post.ok = okMain && okHalf;
    } catch (e) { post.ok = false; renderer.setRenderTarget(null); }
    // Klappt es nur mit dem Tiefenbild nicht, noch einmal ohne Tiefenschatten
    if (!post.ok && q.ao && !gfx.noAo) { gfx.noAo = true; return buildPost(w, h); }
    if (!post.ok) { disposePost(); gfx.postUnsupported = true; }
  }
  function pass(mat, target) { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsMesh, fsCam); }
  function down(src, dst) { downMat.uniforms.tSrc.value = src.texture; downMat.uniforms.uTexel.value.set(1 / src.width, 1 / src.height); pass(downMat, dst); }
  const focusV = new THREE.Vector3();
  function render(focus) {
    const q = QUALITY[gfx.quality];
    if (!q.post || !post.ok) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    renderer.setRenderTarget(post.main); renderer.render(scene, camera);
    gfx.lastInfo = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
    down(post.main, post.half); down(post.half, post.quarter);
    const mips = post.mips;
    brightMat.uniforms.tSrc.value = post.quarter.texture; pass(brightMat, mips[0]);
    for (let i = 1; i < mips.length; i++) down(mips[i - 1], mips[i]);
    renderer.autoClear = false;
    for (let i = mips.length - 1; i > 0; i--) {
      upMat.uniforms.tSrc.value = mips[i].texture; upMat.uniforms.uTexel.value.set(0.5 / mips[i].width, 0.5 / mips[i].height);
      upMat.uniforms.uW.value = 1.0; pass(upMat, mips[i - 1]);
    }
    renderer.autoClear = true;
    const f = finalMat.uniforms;
    if (post.ao) {
      const a = aoMat.uniforms, ty = 1 / camera.projectionMatrix.elements[5], tx = 1 / camera.projectionMatrix.elements[0];
      a.tDepth.value = post.main.depthTexture; a.uP.value.set(tx, ty, camera.near, camera.far); a.uT.value.set(1 / post.w, 1 / post.h).multiplyScalar(1.5); pass(aoMat, post.ao);
      aoBlur.uniforms.tSrc.value = post.ao.texture; aoBlur.uniforms.uT.value.set(1 / post.ao.width, 1 / post.ao.height); pass(aoBlur, post.ao2);
      f.tAo.value = post.ao2.texture; f.uAo.value = scene.fog ? 0.6 : 1.0;
    } else f.uAo.value = 0;
    f.tMain.value = post.main.texture; f.tHalf.value = post.half.texture; f.tQuarter.value = post.quarter.texture; f.tBloom.value = mips[0].texture;
    f.uQTexel.value.set(1 / post.quarter.width, 1 / post.quarter.height); f.uAspect.value = post.w / post.h; f.uTiltOn.value = q.tilt ? 1 : 0;
    if (focus) { focusV.copy(focus).project(camera); f.uFocusY.value = lerp(f.uFocusY.value, clamp(focusV.y * 0.5 + 0.5, 0.36, 0.6), 0.08); }
    pass(finalMat, null);
  }
  gfx.render = render; gfx.post = post;

  /* ---------- Qualität ---------- */
  let cssW = 1, cssH = 1;
  function applyQuality() {
    const q = QUALITY[gfx.quality];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.dpr));
    renderer.setSize(cssW, cssH, false);
    if (sun.shadow.mapSize.x !== q.shadow) { sun.shadow.mapSize.set(q.shadow, q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    sun.shadow.radius = q.shadowRadius;
    const s = renderer.getDrawingBufferSize(new THREE.Vector2());
    buildPost(s.x, s.y);
    if (q.post && !post.ok && gfx.quality !== 'low') { gfx.quality = 'low'; gfx.auto = false; return applyQuality(); }
    skyU.uAspect.value = cssW / cssH;
    U.uPx.value = s.y * 0.5;
    gfx.fx = q.fx;
    if (gfx.onQuality) try { gfx.onQuality(gfx.quality); } catch (e) {}
  }
  function setSize(w, h) { cssW = w; cssH = h; applyQuality(); }
  /** Qualitätsstufe 'high' | 'mid' | 'low' setzen. lock = true schaltet die Automatik ab. */
  function setQuality(name, lock = true) {
    if (!QUALITY[name]) return gfx.quality;
    gfx.quality = name; if (lock) gfx.auto = false; applyQuality(); return gfx.quality;
  }
  Object.assign(gfx, { setSize, setQuality });

  /* Automatik: mittlere Framezeit über 2-Sekunden-Fenster; zwei schlechte Fenster in Folge = eine Stufe runter */
  const adapt = { last: 0, acc: 0, n: 0, bad: 0, grace: 4, prevAvg: 0, capped: false };
  function frameStat(now) {
    const d = now - adapt.last; adapt.last = now;
    if (!gfx.auto || gfx.quality === 'low' || adapt.capped) return;
    if (d > 1000 || d <= 0 || document.hidden) { adapt.acc = 0; adapt.n = 0; return; }
    if (adapt.grace > 0) { adapt.grace -= d / 1000; adapt.acc = 0; adapt.n = 0; return; }
    adapt.acc += d; adapt.n++;
    if (adapt.acc < 2000) return;
    const avg = adapt.acc / adapt.n; adapt.acc = 0; adapt.n = 0;
    if (avg > 23.5) adapt.bad++; else adapt.bad = 0;
    if (adapt.bad >= 2) {
      // gleiche Framezeit um 33 ms vor und nach dem Absenken: der Browser drosselt (Stromsparmodus), weiteres Absenken hilft nicht
      if (adapt.prevAvg && Math.abs(avg - adapt.prevAvg) < avg * 0.08 && avg > 30 && avg < 37) { adapt.capped = true; return; }
      adapt.prevAvg = avg; adapt.bad = 0; adapt.grace = 2.5;
      if (gfx.quality === 'high' && post.ao) { gfx.noAo = true; applyQuality(); return; } // zuerst nur die Tiefenschatten weglassen, das Bild bleibt scharf
      gfx.quality = Q_ORDER[Math.min(Q_ORDER.indexOf(gfx.quality) + 1, 2)];
      applyQuality();
    }
  }
  gfx.frameStat = frameStat; gfx.adapt = adapt;

  /* ---------- GPU-Partikel (Schnee, Blätter, Herzen) ---------- */
  function particles(parent, n, area, opts = {}) {
    const cnt = Math.max(1, Math.round(n)); opts = Object.assign({ h: 8 }, opts);
    const pos = new Float32Array(cnt * 3), col = new Float32Array(cnt * 3), seed = new Float32Array(cnt * 4);
    const c = new THREE.Color(), colors = opts.colors && opts.colors.length ? opts.colors : [0xffffff];
    for (let i = 0; i < cnt; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * area; pos[i * 3 + 1] = Math.random() * opts.h; pos[i * 3 + 2] = (Math.random() * 2 - 1) * area;
      c.set(colors[i % colors.length]); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      seed[i * 4] = 0.6 + Math.random() * 0.6; seed[i * 4 + 1] = Math.random(); seed[i * 4 + 2] = 0.55 + Math.pow(Math.random(), 2.2) * 1.15; seed[i * 4 + 3] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (opts.h || 8) / 2, 0), area * 1.6 + (opts.h || 8));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPx: U.uPx, uH: { value: opts.h || 8 }, uArea: { value: area }, uSpeed: { value: opts.speed ?? 0.6 }, uDrift: { value: opts.drift ?? 0.3 }, uSize: { value: opts.size ?? 0.15 }, uGain: { value: opts.glow ?? 1 }, uSpin: { value: opts.spin ?? (opts.tex && opts.tex !== softTex ? 1 : 0) }, map: { value: opts.tex || softTex } },
      transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec4 aSeed; attribute vec3 color; varying vec3 vC; varying float vA; varying float vR;
        uniform float uTime; uniform float uPx; uniform float uH; uniform float uArea; uniform float uSpeed; uniform float uDrift; uniform float uSize;
        float h1( float x ) { return fract( sin( x * 12.9898 ) * 43758.5453 ); }
        void main() {
          float y0 = position.y - uTime * uSpeed * aSeed.x;
          float cyc = floor( y0 / uH );
          vec3 p = vec3( position.x, y0 - cyc * uH, position.z );
          if ( cyc != 0.0 ) { p.x = ( h1( cyc + aSeed.y * 31.0 ) * 2.0 - 1.0 ) * uArea; p.z = ( h1( cyc * 1.7 + aSeed.w * 57.0 ) * 2.0 - 1.0 ) * uArea; }
          float ph = uTime * 1.3 + aSeed.y * 6.283;
          p.x += sin( ph ) * uDrift * 0.75; p.z += cos( ph * 0.7 + aSeed.w * 6.283 ) * uDrift * 0.4;
          p.y += 0.05;
          vec4 mv = modelViewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * aSeed.z * 1.25 * uPx / max( - mv.z, 0.5 );
          vA = smoothstep( 0.0, 0.5, p.y ) * smoothstep( uH, uH - 1.2, p.y ) * ( 0.75 + 0.25 * sin( uTime * 2.0 + aSeed.w * 30.0 ) );
          vR = ( aSeed.w * 6.283 + uTime * ( aSeed.x - 0.9 ) * 2.5 );
          vC = color;
        }`,
      fragmentShader: `
        varying vec3 vC; varying float vA; varying float vR; uniform sampler2D map; uniform float uGain; uniform float uSpin;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          if ( uSpin > 0.5 ) { float s = sin( vR ), c = cos( vR ); uv = mat2( c, - s, s, c ) * uv; }
          vec4 t = texture2D( map, uv + 0.5 );
          float a = t.a * vA; if ( a < 0.02 ) discard;
          gl_FragColor = vec4( t.rgb * vC * uGain, a );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const pts = new THREE.Points(geo, mat); pts.name = 'gfxParticles'; if (parent) parent.add(pts);
    return pts;
  }

  /* ---------- Glitzern auf Schnee ---------- */
  function glitter(parent, radius, n = 80, opts = {}) {
    const cnt = Math.round(n * (0.5 + 0.5 * gfx.fx));
    const pos = new Float32Array(cnt * 3), seed = new Float32Array(cnt);
    for (let i = 0; i < cnt; i++) {
      const a = Math.random() * PI * 2, d = Math.sqrt(Math.random()) * radius;
      pos[i * 3] = Math.cos(a) * d; pos[i * 3 + 1] = opts.y ?? 0.06; pos[i * 3 + 2] = Math.sin(a) * d; seed[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), radius + 1);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPx: U.uPx, uSize: { value: opts.size ?? 0.22 }, uColor: { value: new THREE.Color(opts.color ?? 0xffffff) }, uGain: { value: opts.gain ?? 1.5 }, map: { value: glintTex } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSeed; varying float vA; uniform float uTime; uniform float uPx; uniform float uSize;
        void main() {
          vec4 mv = modelViewMatrix * vec4( position, 1.0 );
          gl_Position = projectionMatrix * mv;
          float ph = uTime * ( 0.5 + aSeed * 0.9 ) + aSeed * 50.0 + dot( cameraPosition.xz, vec2( 0.9, 0.7 ) ) * ( 0.6 + aSeed );
          float tw = pow( max( sin( ph ), 0.0 ), 14.0 );
          vA = tw;
          gl_PointSize = uSize * ( 0.5 + aSeed ) * ( 0.4 + tw ) * 1.25 * uPx / max( - mv.z, 0.5 );
        }`,
      fragmentShader: `
        varying float vA; uniform sampler2D map; uniform vec3 uColor; uniform float uGain;
        void main() {
          if ( vA < 0.02 ) discard;
          vec4 t = texture2D( map, gl_PointCoord );
          gl_FragColor = vec4( uColor * uGain * t.a * vA, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const pts = new THREE.Points(geo, mat); pts.name = 'gfxGlitter'; pts.renderOrder = 2; if (parent) parent.add(pts);
    return pts;
  }

  /* ---------- Rauch und Dampf ---------- */
  function smoke(parent, x, y, z, opts = {}) {
    const cnt = opts.n ?? 9;
    const pos = new Float32Array(cnt * 3), seed = new Float32Array(cnt);
    for (let i = 0; i < cnt; i++) seed[i] = i / cnt + Math.random() * 0.05;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (opts.rise ?? 2.2) / 2, 0), (opts.rise ?? 2.2) + 2);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPx: U.uPx, uRise: { value: opts.rise ?? 2.2 }, uSize: { value: opts.size ?? 0.7 }, uRate: { value: opts.rate ?? 0.16 }, uColor: { value: new THREE.Color(opts.color ?? 0xffffff) }, uOp: { value: opts.opacity ?? 0.55 }, uDrift: { value: new THREE.Vector2(opts.dx ?? 0.5, opts.dz ?? 0.15) }, map: { value: softTex }, uLit: U.uMistColor },
      transparent: true, depthWrite: false,
      vertexShader: `
        attribute float aSeed; varying float vA; uniform float uTime; uniform float uPx; uniform float uRise; uniform float uSize; uniform float uRate; uniform vec2 uDrift;
        void main() {
          float k = fract( uTime * uRate + aSeed );
          vec3 p = vec3( uDrift.x * k * k + sin( k * 7.0 + aSeed * 40.0 ) * 0.1 * k, k * uRise, uDrift.y * k * k + cos( k * 5.0 + aSeed * 23.0 ) * 0.1 * k );
          vec4 mv = modelViewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * ( 0.35 + k * 0.9 ) * 1.25 * uPx / max( - mv.z, 0.5 );
          vA = smoothstep( 0.0, 0.12, k ) * ( 1.0 - k ) * ( 1.0 - k );
        }`,
      fragmentShader: `
        varying float vA; uniform sampler2D map; uniform vec3 uColor; uniform float uOp; uniform vec3 uLit;
        void main() {
          vec4 t = texture2D( map, gl_PointCoord );
          float a = smoothstep( 0.08, 0.55, t.a ) * vA * uOp; if ( a < 0.01 ) discard;
          gl_FragColor = vec4( uColor * mix( vec3( 1.0 ), uLit, 0.45 ), a );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const pts = new THREE.Points(geo, mat); pts.position.set(x, y, z); pts.name = 'gfxSmoke'; if (parent) parent.add(pts);
    return pts;
  }

  /* ---------- Staub- und Schneewölkchen unter den Füßen (ein Draw Call für alle Figuren) ---------- */
  const puffs = (() => {
    const N = 40, start = new Float32Array(N * 3), info = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) info[i * 4] = -100;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(start, 3)); geo.setAttribute('aInfo', new THREE.BufferAttribute(info, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPx: U.uPx, map: { value: softTex }, uOp: { value: 0.7 }, uLit: U.uMistColor },
      transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec4 aInfo; varying float vA; uniform float uTime; uniform float uPx;
        void main() {
          float k = clamp( ( uTime - aInfo.x ) / 0.62, 0.0, 1.0 );
          vec3 p = position + vec3( aInfo.y, 0.0, aInfo.z ) * k * 0.4 + vec3( 0.0, 0.34 * k * ( 1.4 - k ), 0.0 );
          vec4 mv = modelViewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aInfo.w * ( 0.6 + k * 0.9 ) * projectionMatrix[1][1] * uPx / max( - mv.z, 0.5 );
          vA = ( 1.0 - k ) * ( 1.0 - k ) * step( 0.0, uTime - aInfo.x ) * step( k, 0.999 );
        }`,
      fragmentShader: `
        varying float vA; uniform sampler2D map; uniform float uOp; uniform vec3 uLit;
        void main() {
          vec4 t = texture2D( map, gl_PointCoord );
          float a = smoothstep( 0.1, 0.6, t.a ) * vA * uOp; if ( a < 0.01 ) discard;
          gl_FragColor = vec4( mix( vec3( 1.0 ), uLit, 0.35 ), a );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.name = 'gfxPuffs'; pts.renderOrder = 1; scene.add(pts);
    let head = 0;
    return {
      pts,
      set opacity(v) { mat.uniforms.uOp.value = v; pts.visible = v > 0.01; },
      emit(x, y, z, size = 0.3, n = 2) {
        for (let i = 0; i < n; i++) {
          const j = head; head = (head + 1) % N; const a = Math.random() * PI * 2;
          start[j * 3] = x + Math.cos(a) * 0.06; start[j * 3 + 1] = y + 0.05; start[j * 3 + 2] = z + Math.sin(a) * 0.06;
          info[j * 4] = U.uTime.value; info[j * 4 + 1] = Math.cos(a); info[j * 4 + 2] = Math.sin(a); info[j * 4 + 3] = size * (0.8 + Math.random() * 0.5);
        }
        geo.attributes.position.needsUpdate = true; geo.attributes.aInfo.needsUpdate = true;
      },
      clear() { for (let i = 0; i < N; i++) info[i * 4] = -100; geo.attributes.aInfo.needsUpdate = true; }
    };
  })();
  gfx.puff = (x, y, z, size, n) => puffs.emit(x, y, z, size, n);

  /* ---------- Kontaktschatten, Lichtflecken, Lichthöfe ---------- */
  const circleGeo = new THREE.CircleGeometry(1, 20); circleGeo.rotateX(-PI / 2);
  const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, color: 0x241c3c, transparent: true, opacity: 0.34, depthWrite: false, toneMapped: true });
  function blobShadow(parent, r = 0.5, opacity) {
    const m = new THREE.Mesh(circleGeo, opacity === undefined ? blobMat : Object.assign(blobMat.clone(), { opacity }));
    m.scale.set(r, 1, r); m.position.y = 0.025; m.renderOrder = 1; m.name = 'gfxBlob'; m.userData.gfxDeco = true; if (parent) parent.add(m);
    return m;
  }
  const poolMats = new Map();
  function glowMat(color, strength) {
    const key = color + ':' + strength;
    if (!poolMats.has(key)) {
      const m = new THREE.MeshBasicMaterial({ map: softTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      m.color.set(color).multiplyScalar(strength); poolMats.set(key, m);
    }
    return poolMats.get(key);
  }
  /** Warmer Lichtfleck auf dem Boden (unter Laternen, vor Fenstern) */
  function lightPool(parent, x, z, r = 1.6, color = 0xffc878, strength = 0.5, y = 0.04) {
    const m = new THREE.Mesh(circleGeo, glowMat(color, strength)); m.position.set(x, y, z); m.scale.set(r, 1, r); m.renderOrder = 2; m.name = 'gfxPool'; m.userData.gfxDeco = true;
    if (parent) parent.add(m); return m;
  }
  /** Weicher Lichthof um eine Lichtquelle (Sprite, wirkt auch ohne Bloom) */
  function halo(parent, x, y, z, size = 1.2, color = 0xffd9a0, strength = 0.6) {
    const sm = new THREE.SpriteMaterial({ map: softTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    sm.color.set(color).multiplyScalar(strength);
    const s = new THREE.Sprite(sm); s.position.set(x, y, z); s.scale.setScalar(size); s.name = 'gfxHalo'; s.renderOrder = 3; if (parent) parent.add(s);
    return s;
  }
  /** Lichtbahn aus einem Fenster: schräge, weich auslaufende Lichtflächen. Gruppe zeigt mit +z in den Raum. y = Fenstermitte, slant = seitliche Neigung */
  const shaftTex = canvasTex(64, 128, (g, w, h) => {
    const im = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / (w - 1), v = y / (h - 1), e = smooth(0, 0.2, u) * smooth(1, 0.8, u), st = 0.72 + 0.28 * Math.sin(u * 17 + Math.sin(u * 41) * 0.8);
      const k = e * st * Math.pow(1 - v, 1.35) * smooth(0, 0.05, v), i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.round(k * 255); im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  });
  function shaft(parent, x, y, z, ry, w, h, opts = {}) {
    const N = 4, slope = opts.slope ?? 0.75, slant = opts.slant ?? 0.25, floor = opts.floor ?? 0.12, pos = [], uv = [], idx = [];
    for (let i = 0; i < N; i++) {
      const y0 = h * ((i + 0.5) / N - 0.5), L = Math.min((y + y0 - floor) / slope, opts.max ?? 6), b = i * 4;
      pos.push(-w / 2, y0, 0, w / 2, y0, 0, -w / 2 + slant * L, y0 - slope * L, L, w / 2 + slant * L, y0 - slope * L, L); uv.push(0, 1, 1, 1, 0, 0, 1, 0); idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const mat = new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    mat.color.set(opts.color ?? 0xffe6b8).multiplyScalar((opts.strength ?? 0.12) * 2.6);
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 4; m.name = 'gfxShaft'; m.userData.gfxDeco = true; if (parent) parent.add(m);
    return m;
  }
  /** Wasserfläche (Ellipse rx, rz) mit sanften Wellen, Schaumrand und Glitzern */
  function water(parent, x, z, rx, rz, opts = {}) {
    const geo = new THREE.CircleGeometry(1, 48); geo.rotateX(-PI / 2);
    const m = new THREE.Mesh(geo, toon({ color: opts.color ?? 0x7fc4e8 }, { water: true }));
    m.position.set(x, opts.y ?? 0.06, z); m.scale.set(rx, 1, rz ?? rx); m.receiveShadow = true; m.name = 'gfxWater'; if (parent) parent.add(m);
    return m;
  }
  Object.assign(gfx, { particles, glitter, smoke, blobShadow, lightPool, halo, water, shaft, puffs });

  /* ---------- pro Frame ---------- */
  gfx.update = (dt, t, yaw = 0) => { U.uTime.value = t; skyU.uYaw.value = yaw; if (mood.t < 1) { mood.t = Math.min(1, mood.t + dt / mood.dur); const k = mood.t; mixMood(mood.base, mood.from, mood.to, k * k * (3 - 2 * k)); applyMood(); } };

  /* ---------- Start ---------- */
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.CustomToneMapping;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035;
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    gfx.rendererName = name;
    gfx.software = /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch (e) {}
  let qp = new URLSearchParams(location.search).get('q');
  try { qp = qp || localStorage.getItem('jj-q'); } catch (e) {}
  if (QUALITY[qp]) { gfx.quality = qp; gfx.auto = false; }
  else if (gfx.software) { gfx.quality = 'mid'; gfx.auto = false; }
  applyMood();
  return gfx;
}
