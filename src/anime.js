// Anime look: cel shading, a soft rim light, and ink outlines.
//  - Cel shading: every lit material bands its sunlight into a shadow tone, a lit tone and
//    a bright highlight, instead of a smooth gradient.
//  - Rim light: walls and characters catch a thin glow on their edges; floors do not.
//  - Ink outlines: a post-process traces silhouettes and creases from the depth buffer.
//    It uses the Laplacian of 1/depth, which is zero on any flat surface, so the ground
//    stays clean while edges get crisp lines.
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Patch Three's shader chunks once, before anything compiles.
let patched = false;
export function applyToonShading() {
  if (patched) return;
  patched = true;
  const C = THREE.ShaderChunk;
  C.common += `
float toonBand(float x) {
  float lit = smoothstep(0.0, 0.07, x);
  float hi = smoothstep(0.5, 0.56, x);
  return lit * 0.66 + hi * 0.34;
}`;
  const from = 'float dotNL = saturate( dot( geometryNormal, directLight.direction ) );';
  for (const k of Object.keys(C)) {
    if (typeof C[k] === 'string' && C[k].includes(from)) C[k] = C[k].split(from).join('float dotNL = toonBand( dot( geometryNormal, directLight.direction ) );');
  }
  C.lights_fragment_end += `
{
  // Rim light on surfaces that face sideways (characters, walls), never on the ground.
  vec3 upView = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float side = 1.0 - abs(dot(geometryNormal, upView));
  float rim = smoothstep(0.62, 0.9, 1.0 - saturate(dot(geometryNormal, geometryViewDir))) * side;
  reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * 0.55;
}`;
}

const inkShader = {
  uniforms: {
    tColor: { value: null }, tDepth: { value: null }, uTexel: { value: new THREE.Vector2() },
    uNear: { value: 0.1 }, uFar: { value: 3000 }, uThick: { value: 1 }, uStrength: { value: 0.95 },
    // Atmosphere: height fog, aerial perspective and god rays, all from the same depth.
    uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 0.95, 0.85) },
    uFogCol: { value: new THREE.Color(0.8, 0.9, 1) }, uSunUv: { value: new THREE.Vector2(0.5, 0.8) },
    uSunOn: { value: 0 }, uFogK: { value: 0.0011 }, uRays: { value: 24 }, uAtmos: { value: 1 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D tColor, tDepth; uniform vec2 uTexel; uniform float uNear, uFar, uThick, uStrength; varying vec2 vUv;
    uniform mat4 uProjInv, uCamWorld; uniform vec3 uSunDir, uSunCol, uFogCol; uniform vec2 uSunUv;
    uniform float uSunOn, uFogK, uAtmos; uniform int uRays;
    vec3 worldAt(vec2 uv, float d) {
      vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      return (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
    }
    float invZ(vec2 uv) {
      float ndc = texture2D(tDepth, uv).x * 2.0 - 1.0;
      float z = 2.0 * uNear * uFar / (uFar + uNear - ndc * (uFar - uNear));
      return 1.0 / z;
    }
    void main() {
      vec4 c = texture2D(tColor, vUv);
      vec2 o = uTexel * uThick;
      float cz = invZ(vUv);
      float lap = invZ(vUv + vec2(o.x, 0.0)) + invZ(vUv - vec2(o.x, 0.0)) + invZ(vUv + vec2(0.0, o.y)) + invZ(vUv - vec2(0.0, o.y)) - 4.0 * cz;
      float edge = smoothstep(0.1, 0.32, abs(lap) / max(cz, 1e-6));
      // Lines fade out with distance so far hills stay soft.
      float fade = 1.0 - smoothstep(70.0, 200.0, 1.0 / cz);
      // Ink is a deep version of the surface color, like an anime line.
      vec3 ink = c.rgb * vec3(0.1, 0.09, 0.12);
      vec3 col = mix(c.rgb, ink, edge * fade * uStrength);
      float d = texture2D(tDepth, vUv).x;
      if (uAtmos > 0.0 && d < 0.99999) {
        // Mist that pools low in valleys and thins with height, warmer toward the sun.
        vec3 wp = worldAt(vUv, d), cp = uCamWorld[3].xyz;
        float dist = length(wp - cp);
        float low = exp(-max(wp.y - 1.5, 0.0) * 0.05);
        float fogA = (1.0 - exp(-dist * uFogK)) * mix(0.45, 1.0, low);
        float toSun = pow(max(dot((wp - cp) / dist, uSunDir), 0.0), 6.0);
        col = mix(col, mix(uFogCol, uSunCol, toSun * 0.55), clamp(fogA, 0.0, 0.7) * uAtmos);
      }
      if (uSunOn > 0.0) {
        // God rays: march toward the sun and gather the open sky between objects.
        vec2 stepUv = (uSunUv - vUv) / float(uRays);
        vec2 uv = vUv; float light = 0.0, decay = 1.0;
        for (int i = 0; i < 32; i++) {
          if (i >= uRays) break;
          uv += stepUv;
          light += step(0.99999, texture2D(tDepth, clamp(uv, 0.0, 1.0)).x) * decay;
          decay *= 0.93;
        }
        col += uSunCol * light / float(uRays) * uSunOn * 0.55;
      }
      gl_FragColor = vec4(col, c.a);
    }`,
};

const _sun = new THREE.Vector3(), _fwd = new THREE.Vector3();
// Renders the scene with depth, then writes it on with ink outlines. Use it in place of
// RenderPass as the first pass of the composer.
export class InkScenePass extends Pass {
  constructor(scene, camera) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1) });
    this.material = new THREE.ShaderMaterial({ ...inkShader, uniforms: THREE.UniformsUtils.clone(inkShader.uniforms), depthTest: false, depthWrite: false });
    this.quad = new FullScreenQuad(this.material);
  }
  // Multisampling for the scene: 4 on High, none on Medium. The target is rebuilt on change.
  setSamples(n) {
    if (this.rt.samples === n) return;
    this.rt.samples = n;
    this.rt.dispose();
  }
  setSize(w, h) {
    this.rt.setSize(w, h);
    this.material.uniforms.uTexel.value.set(1 / w, 1 / h);
    this.material.uniforms.uThick.value = Math.max(1.5, h / 520);
  }
  render(renderer, writeBuffer) {
    const u = this.material.uniforms;
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(this.scene, this.camera);
    u.tColor.value = this.rt.texture;
    u.tDepth.value = this.rt.depthTexture;
    u.uNear.value = this.camera.near;
    u.uFar.value = this.camera.far;
    u.uProjInv.value.copy(this.camera.projectionMatrixInverse);
    u.uCamWorld.value.copy(this.camera.matrixWorld);
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.quad.render(renderer);
  }
  // Fog color, sun color and direction for this frame; `rays` is the god-ray sample count
  // (fewer when the game is struggling, 0 for none), `indoors` turns the sky effects off.
  setAtmosphere({ sunDir, sunColor, fogColor, rays, indoors }) {
    const u = this.material.uniforms, cam = this.camera;
    u.uSunDir.value.copy(sunDir);
    u.uSunCol.value.copy(sunColor);
    u.uFogCol.value.copy(fogColor);
    u.uRays.value = Math.max(1, rays);
    u.uAtmos.value = indoors ? 0 : 1;
    // Where the sun is on screen, and how strongly its rays show.
    const p = _sun.copy(cam.position).addScaledVector(sunDir, 1000).project(cam);
    const facing = cam.getWorldDirection(_fwd).dot(sunDir);
    const onScreen = 1 - Math.min(1, Math.max(0, Math.hypot(p.x, p.y) - 0.9) / 1.2);
    u.uSunUv.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
    u.uSunOn.value = indoors || rays === 0 || p.z > 1 ? 0 : Math.max(0, facing) * onScreen;
  }
  dispose() { this.rt.dispose(); this.material.dispose(); this.quad.dispose(); }
}
