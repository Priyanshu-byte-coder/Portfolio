/**
 * The ink tray: a stable-fluids simulation behind the hero. The pointer stirs
 * Prussian-blue cyanotype ink into bone paper (or pale light into navy, in the
 * darkroom). Ink lingers, spreads, and fades back to paper.
 */

const VERT = `#version 300 es
precision highp float;
in vec2 aPos;
uniform vec2 texelSize;
out vec2 vUv; out vec2 vL; out vec2 vR; out vec2 vT; out vec2 vB;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
out vec4 o;
`;

const FRAG = {
  clear: `${HEAD}
uniform sampler2D uTexture; uniform float value;
void main() { o = value * texture(uTexture, vUv); }`,

  splat: `${HEAD}
uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;
void main() {
  vec2 p = vUv - point; p.x *= aspectRatio;
  vec3 s = exp(-dot(p, p) / radius) * color;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`,

  advection: `${HEAD}
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texelSize; uniform float dt; uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  o = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,

  divergence: `${HEAD}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x; float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y; float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,

  curl: `${HEAD}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y; float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x; float B = texture(uVelocity, vB).x;
  o = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,

  vorticity: `${HEAD}
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main() {
  float L = texture(uCurl, vL).x; float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x; float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C; force.y *= -1.0;
  vec2 v = texture(uVelocity, vUv).xy + force * dt;
  o = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`,

  pressure: `${HEAD}
uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  float d = texture(uDivergence, vUv).x;
  o = vec4((L + R + B + T - d) * 0.25, 0.0, 0.0, 1.0);
}`,

  gradient: `${HEAD}
uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  vec2 v = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  o = vec4(v, 0.0, 1.0);
}`,

  display: `${HEAD}
uniform sampler2D uDye; uniform sampler2D uVel; uniform vec2 res; uniform float time; uniform float dark;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec3 d = texture(uDye, uv).rgb;
  float ink = clamp(d.r, 0.0, 1.0);
  float core = clamp(d.g, 0.0, 1.0);
  float speed = clamp(length(texture(uVel, uv).xy) * 0.002, 0.0, 1.0);
  // daylight: Prussian ink blooming into bone paper
  vec3 paper = vec3(0.945, 0.925, 0.89);
  vec3 blue = vec3(0.114, 0.306, 0.62);
  vec3 deep = vec3(0.059, 0.173, 0.349);
  vec3 dayInk = mix(blue, deep, core);
  vec3 day = mix(paper, dayInk, smoothstep(0.0, 1.0, ink) * 0.9);
  day += vec3(0.5, 0.6, 0.75) * speed * 0.06;
  // darkroom: pale blue light drifting on navy
  vec3 navy = vec3(0.043, 0.071, 0.125);
  vec3 glow = mix(vec3(0.35, 0.5, 0.75), vec3(0.75, 0.85, 1.0), core);
  vec3 night = navy + glow * smoothstep(0.0, 1.0, ink) * 0.55;
  vec3 col = mix(day, night, dark);
  col += (hash(gl_FragCoord.xy + fract(time) * 91.0) - 0.5) * 0.025;
  o = vec4(col, 1.0);
}`,
};

type Prog = { program: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
type FBO = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number; texel: [number, number] };
type Double = { read: FBO; write: FBO; swap: () => void };

export class InkTray {
  private gl: WebGL2RenderingContext;
  private canvas: HTMLCanvasElement;
  private p!: Record<keyof typeof FRAG, Prog>;
  private vel!: Double; private dye!: Double; private pres!: Double;
  private div!: FBO; private curlF!: FBO;
  private raf = 0;
  private last = 0;
  private t0 = performance.now();
  private running = false;
  private pointer = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, moved: false };
  private lastInput = 0;
  private frame = 0;
  private dark = 0;
  private darkTarget = 0;
  private mobile = false;
  private intro = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) throw new Error('webgl2 unavailable');
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) {
      throw new Error('float render targets unavailable');
    }
    this.gl = gl;
    this.mobile = window.matchMedia('(max-width: 820px)').matches;
    this.compile();
    this.quad();
    this.resize();
  }

  private compile() {
    const gl = this.gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT);
    const out = {} as Record<keyof typeof FRAG, Prog>;
    for (const k of Object.keys(FRAG) as (keyof typeof FRAG)[]) {
      const program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, sh(gl.FRAGMENT_SHADER, FRAG[k]));
      gl.bindAttribLocation(program, 0, 'aPos');
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'link');
      const u: Record<string, WebGLUniformLocation | null> = {};
      const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
      for (let i = 0; i < n; i++) {
        const name = gl.getActiveUniform(program, i)!.name;
        u[name] = gl.getUniformLocation(program, name);
      }
      out[k] = { program, u };
    }
    this.p = out;
  }

  private quad() {
    const gl = this.gl;
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  private fbo(w: number, h: number, internal: number, format: number, filter: number): FBO {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h, texel: [1 / w, 1 / h] };
  }

  private double(w: number, h: number, internal: number, format: number, filter: number): Double {
    const d = { read: this.fbo(w, h, internal, format, filter), write: this.fbo(w, h, internal, format, filter) } as Double;
    d.swap = () => { const t = d.read; d.read = d.write; d.write = t; };
    return d;
  }

  private grid(res: number) {
    const ar = this.canvas.width / this.canvas.height;
    const min = Math.round(res), max = Math.round(res * Math.max(ar, 1 / ar));
    return ar > 1 ? { w: max, h: min } : { w: min, h: max };
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
    if (w === this.canvas.width && h === this.canvas.height && this.vel) return;
    this.canvas.width = w;
    this.canvas.height = h;
    const gl = this.gl;
    const sim = this.grid(this.mobile ? 80 : 112);
    const dyeR = this.grid(this.mobile ? 256 : 420);
    this.vel = this.double(sim.w, sim.h, gl.RG16F, gl.RG, gl.LINEAR);
    this.pres = this.double(sim.w, sim.h, gl.R16F, gl.RED, gl.NEAREST);
    this.div = this.fbo(sim.w, sim.h, gl.R16F, gl.RED, gl.NEAREST);
    this.curlF = this.fbo(sim.w, sim.h, gl.R16F, gl.RED, gl.NEAREST);
    this.dye = this.double(dyeR.w, dyeR.h, gl.RGBA16F, gl.RGBA, gl.LINEAR);
  }

  move(clientX: number, clientY: number) {
    const r = this.canvas.getBoundingClientRect();
    const x = (clientX - r.left) / r.width;
    const y = 1 - (clientY - r.top) / r.height;
    if (x < -0.05 || x > 1.05 || y < -0.05 || y > 1.05) return;
    const p = this.pointer;
    p.px = p.moved ? p.x : x;
    p.py = p.moved ? p.y : y;
    p.x = x; p.y = y; p.moved = true;
    this.lastInput = performance.now();
  }

  setDark(on: boolean) { this.darkTarget = on ? 1 : 0; }

  private use(k: keyof typeof FRAG) { const pr = this.p[k]; this.gl.useProgram(pr.program); return pr.u; }

  private blit(target: FBO | null) {
    const gl = this.gl;
    if (target) { gl.viewport(0, 0, target.w, target.h); gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo); }
    else { gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private tex(unit: number, t: WebGLTexture) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    return unit;
  }

  /** ink = r channel (spread), core = g channel (dense centre of a fresh drop) */
  private splat(x: number, y: number, dx: number, dy: number, ink: number, radius = 0.0022) {
    const gl = this.gl;
    const ar = this.canvas.width / this.canvas.height;
    const rad = ar > 1 ? radius * ar : radius;
    let u = this.use('splat');
    gl.uniform1i(u.uTarget, this.tex(0, this.vel.read.tex));
    gl.uniform1f(u.aspectRatio, ar);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, dx, dy, 0);
    gl.uniform1f(u.radius, rad);
    this.blit(this.vel.write); this.vel.swap();
    u = this.use('splat');
    gl.uniform1i(u.uTarget, this.tex(0, this.dye.read.tex));
    gl.uniform1f(u.aspectRatio, ar);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, ink, ink * 0.55, 0);
    gl.uniform1f(u.radius, rad * 1.4);
    this.blit(this.dye.write); this.dye.swap();
  }

  private step(dt: number) {
    const gl = this.gl;
    const v = this.vel;
    let u = this.use('curl');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uVelocity, this.tex(0, v.read.tex));
    this.blit(this.curlF);

    u = this.use('vorticity');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uVelocity, this.tex(0, v.read.tex));
    gl.uniform1i(u.uCurl, this.tex(1, this.curlF.tex));
    gl.uniform1f(u.curl, 18);
    gl.uniform1f(u.dt, dt);
    this.blit(v.write); v.swap();

    u = this.use('divergence');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uVelocity, this.tex(0, v.read.tex));
    this.blit(this.div);

    u = this.use('clear');
    gl.uniform1i(u.uTexture, this.tex(0, this.pres.read.tex));
    gl.uniform1f(u.value, 0.8);
    this.blit(this.pres.write); this.pres.swap();

    u = this.use('pressure');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uDivergence, this.tex(0, this.div.tex));
    for (let i = 0; i < (this.mobile ? 12 : 18); i++) {
      gl.uniform1i(u.uPressure, this.tex(1, this.pres.read.tex));
      this.blit(this.pres.write); this.pres.swap();
    }

    u = this.use('gradient');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uPressure, this.tex(0, this.pres.read.tex));
    gl.uniform1i(u.uVelocity, this.tex(1, v.read.tex));
    this.blit(v.write); v.swap();

    u = this.use('advection');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uVelocity, this.tex(0, v.read.tex));
    gl.uniform1i(u.uSource, this.tex(0, v.read.tex));
    gl.uniform1f(u.dt, dt);
    gl.uniform1f(u.dissipation, 0.3);
    this.blit(v.write); v.swap();

    u = this.use('advection');
    gl.uniform2fv(u.texelSize, v.read.texel);
    gl.uniform1i(u.uVelocity, this.tex(0, v.read.tex));
    gl.uniform1i(u.uSource, this.tex(1, this.dye.read.tex));
    gl.uniform1f(u.dt, dt);
    gl.uniform1f(u.dissipation, 0.55); // ink lingers, then fades back to paper
    this.blit(this.dye.write); this.dye.swap();
  }

  private render(t: number) {
    const gl = this.gl;
    const u = this.use('display');
    gl.uniform1i(u.uDye, this.tex(0, this.dye.read.tex));
    gl.uniform1i(u.uVel, this.tex(1, this.vel.read.tex));
    gl.uniform2f(u.res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.time, t);
    gl.uniform1f(u.dark, this.dark);
    this.blit(null);
  }

  private tick = (now: number) => {
    if (!this.running) return;
    const real = (now - this.last) / 1000;
    const dt = Math.min(real, 1 / 30);
    this.last = now;
    const t = (now - this.t0) / 1000;
    this.dark += (this.darkTarget - this.dark) * Math.min(1, real * 3.5);

    const p = this.pointer;
    if (p.moved) {
      const f = this.mobile ? 7000 : 5000;
      const dx = (p.x - p.px) * f, dy = (p.y - p.py) * f;
      const sp = Math.min(1, Math.hypot(dx, dy) / 400);
      if (sp > 0.01) this.splat(p.x, p.y, dx, dy, 0.16 + sp * 0.34);
      p.px = p.x; p.py = p.y; p.moved = false;
    }

    // a first drop of ink on load, then a slow drip when idle
    if (this.intro < 1) {
      this.intro += dt / 2.2;
      if (this.frame % 4 === 0) {
        const a = t * 1.7;
        this.splat(0.72 + 0.12 * Math.cos(a), 0.55 + 0.18 * Math.sin(a * 1.2), Math.cos(a + 1.6) * 500, Math.sin(a + 1.6) * 500, 0.18, 0.003);
      }
    } else if (now - this.lastInput > 4000 && this.frame % 90 === 0) {
      const ang = Math.random() * Math.PI * 2;
      this.splat(0.45 + Math.random() * 0.5, 0.2 + Math.random() * 0.6, Math.cos(ang) * 700, Math.sin(ang) * 700, 0.16, 0.004);
    }

    this.step(dt);
    this.render(t);
    this.frame++;
    this.raf = requestAnimationFrame(this.tick);
  };

  start() {
    if (this.running) return;
    this.running = true;
    this.dark = this.darkTarget;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  stop() { this.running = false; cancelAnimationFrame(this.raf); }

  /** Stops the loop. The context is deliberately kept alive: React StrictMode
   *  remounts on the same <canvas>, and a lost context can't be re-acquired. */
  destroy() {
    this.stop();
  }
}
