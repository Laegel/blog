// The living board: a grid of tiles that rise to draw the current page's subject.
// Pages set `target` (see components/scene.tsx) and the board follows on its next frame.

export const target = { shape: "L", color: "#2fe39a" };

const SIZE = 56; // tiles per side; shapes are drawn on a canvas of the same size
const MORPH_MS = 1500;

type Draw = (ctx: CanvasRenderingContext2D) => void;

const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
};
const erase = (ctx: CanvasRenderingContext2D, draw: () => void) => {
  ctx.globalCompositeOperation = "destination-out";
  draw();
  ctx.globalCompositeOperation = "source-over";
};

// Opacity is height. Any other shape name is written as text (1 to 3 characters look best).
const shapes: Record<string, Draw> = {
  headset(ctx) {
    ctx.beginPath();
    ctx.roundRect(8, 17, 40, 22, 9);
    ctx.fill();
    erase(ctx, () => {
      circle(ctx, 19, 28, 7);
      circle(ctx, 37, 28, 7);
      circle(ctx, 28, 41, 4.5);
    });
    ctx.globalAlpha = 0.55;
    circle(ctx, 19, 28, 4);
    circle(ctx, 37, 28, 4);
  },
  moon(ctx) {
    circle(ctx, 27, 28, 17);
    erase(ctx, () => circle(ctx, 35, 23, 14.5));
    for (const [x, y] of [[39, 18], [45, 30], [36, 28]]) {
      ctx.fillRect(x - 1, y - 3, 2, 6);
      ctx.fillRect(x - 3, y - 1, 6, 2);
    }
  },
  biscuit(ctx) {
    circle(ctx, 28, 28, 18);
    erase(ctx, () => {
      for (const [x, y, r] of [[46, 13, 9], [36, 10, 5.5], [47, 25, 5.5]]) circle(ctx, x, y, r);
      ctx.globalAlpha = 0.4;
      for (const [x, y, r] of [
        [20, 19, 2], [29, 22, 1.6], [16, 28, 1.5], [25, 30, 2.2], [35, 28, 1.7],
        [20, 37, 1.8], [30, 39, 1.6], [39, 35, 2], [27, 14, 1.3],
      ]) circle(ctx, x, y, r);
    });
  },
  library(ctx) {
    [1, 0.55, 0.8, 0.7, 0.9, 0.5].forEach((height, i) => {
      ctx.globalAlpha = height;
      ctx.fillRect(9 + (i % 3) * 13.5, 11 + Math.floor(i / 3) * 18, 11, 15);
    });
  },
  atom(ctx) {
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(28, 28, 20, 7.5, (i * Math.PI) / 3, 0, 7);
      ctx.stroke();
    }
    circle(ctx, 28, 28, 3.6);
  },
};

const FONT = '"Rethink Sans Variable"';
const write = (text: string): Draw => (ctx) => {
  ctx.font = `800 ${[44, 34, 27][Math.min(text.length, 3) - 1]}px ${FONT}, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, SIZE / 2, SIZE / 2 + 2);
};

const heights = (shape: string) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  (shapes[shape] ?? write(shape))(ctx);
  const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
  return Uint8Array.from({ length: SIZE * SIZE }, (_, i) => data[i * 4 + 3]);
};

const vertexShader = `#version 300 es
in vec3 position; in vec3 normal;
uniform sampler2D before, after;
uniform float time, morph, aspect, zoom;
uniform vec2 rotation, offset;
uniform vec3 pointer; // x, z, strength
out vec3 vNormal; out float vShape, vGlow, vFade, vHeight;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.54); }
void main() {
  vec2 cell = vec2(gl_InstanceID % ${SIZE}, gl_InstanceID / ${SIZE});
  vec2 uv = (cell + .5) / ${SIZE}.;
  vec2 c = cell - ${SIZE / 2}. + .5;
  float d = length(c) / ${SIZE / 2}.;
  // The change spreads from the middle, a little unevenly.
  float k = smoothstep(0., 1., clamp(morph * 2.2 - d * 1.2 + (hash(cell) - .5) * .25, 0., 1.));
  float shape = mix(texture(before, uv).r, texture(after, uv).r, k);
  float wave = sin(c.x * .28 + time * .9) * cos(c.y * .24 - time * .7) * .35 + hash(cell) * .35;
  float jump = sin(k * 3.1416) * 2.4;
  float near = exp(-dot(c - pointer.xy, c - pointer.xy) / 14.) * pointer.z;
  float top = wave + shape * 4.6 + jump + near * 2.6;
  vec3 p = vec3(c.x + position.x * .45, mix(-7., top, position.y), c.y + position.z * .45);
  float a = rotation.x, b = rotation.y;
  p.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xz;
  p.yz = mat2(cos(b), sin(b), -sin(b), cos(b)) * p.yz;
  gl_Position = vec4(p.x * zoom / aspect + offset.x, p.y * zoom + offset.y, -p.z * .008, 1.);
  vNormal = normal; vShape = shape; vGlow = near + jump * .25;
  vFade = 1. - smoothstep(.62, 1., d); vHeight = position.y;
}`;

const fragmentShader = `#version 300 es
precision mediump float;
in vec3 vNormal; in float vShape, vGlow, vFade, vHeight;
uniform vec3 color;
out vec4 pixel;
void main() {
  vec3 low = (color * .10 + vec3(.012, .012, .02)) * 1.6;
  vec3 high = mix(color, vec3(1.), .22);
  vec3 base = mix(low, high, clamp(vShape * .95 + vGlow * .55, 0., 1.));
  float light = vNormal.y > .5 ? 1. : vNormal.z > .5 ? .42 : .24;
  pixel = vec4(base * light * mix(.35, 1., vHeight), 1.) * vFade;
}`;

// The four sides of a tile that can be seen, as position + normal.
const tile = () => {
  const faces = [
    [[0, 1, 0], [-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
    [[0, 0, 1], [-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]],
    [[1, 0, 0], [1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]],
    [[-1, 0, 0], [-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]],
  ];
  return new Float32Array(
    faces.flatMap(([normal, ...corners]) =>
      [0, 1, 2, 0, 2, 3].flatMap((i) => [...corners[i], ...normal])
    )
  );
};

const toRGB = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Starts the board on a canvas and returns a function that stops it. Without WebGL 2, it does nothing. */
export const startBoard = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) return () => {};

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Board:", gl.getProgramInfoLog(program));
    return () => {};
  }
  gl.useProgram(program);

  const vertices = tile();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  ["position", "normal"].forEach((name, i) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, i * 12);
  });
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    before: uniform("before"), after: uniform("after"), time: uniform("time"),
    morph: uniform("morph"), aspect: uniform("aspect"), zoom: uniform("zoom"),
    rotation: uniform("rotation"), offset: uniform("offset"),
    pointer: uniform("pointer"), color: uniform("color"),
  };

  const createTexture = () => {
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  };
  const fill = (texture: WebGLTexture, data: Uint8Array) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SIZE, SIZE, 0, gl.RED, gl.UNSIGNED_BYTE, data);
  };
  let before = createTexture();
  let after = createTexture();
  fill(before, new Uint8Array(SIZE * SIZE));
  fill(after, new Uint8Array(SIZE * SIZE));

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let mouse: { x: number; y: number } | null = null;
  const onPointer = (event: PointerEvent) => (mouse = { x: event.clientX, y: event.clientY });
  addEventListener("pointermove", onPointer);

  let shape = "";
  let color = toRGB(target.color);
  let started = 0;
  let yaw = -0.42;
  const hit = [0, 0, 0];
  const pitch = 0.86;
  let drawn = ""; // what the last still frame showed, for reduced motion
  let request = 0;

  const frame = (now: number) => {
    request = requestAnimationFrame(frame);
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height || box.bottom < 0) return;

    const state = [target.shape, target.color, box.width, box.height].join();
    if (calm.matches && state === drawn) return;
    drawn = state;

    if (target.shape !== shape) {
      shape = target.shape;
      [before, after] = [after, before];
      fill(after, heights(shape));
      started = now;
    }

    const ratio = Math.min(devicePixelRatio, 1.5);
    const width = Math.round(box.width * ratio);
    const height = Math.round(box.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);

    const narrow = window.matchMedia("(max-width: 720px)").matches; // same limit as globals.css
    const aspect = width / height;
    const zoom = narrow ? 0.036 * aspect : Math.min(0.043, (box.width < 1100 ? 0.022 : 0.03) * aspect);
    // On phones the board sits above the text, 250px from the top.
    const offset = narrow ? [0, 1 - 500 / box.height] : [box.width < 1100 ? 0.5 : 0.42, 0.02];

    // Find the tile under the pointer: undo the camera's rotation, halfway up the shapes.
    const mx = mouse && !calm.matches ? ((mouse.x - box.x) / box.width) * 2 - 1 : 0;
    const my = mouse && !calm.matches ? 1 - ((mouse.y - box.y) / box.height) * 2 : 0;
    yaw += (-0.42 + mx * 0.16 - yaw) * 0.05;
    const sx = ((mx - offset[0]) * aspect) / zoom;
    const sz = -((my - offset[1]) / zoom - 3 * Math.cos(pitch)) / Math.sin(pitch);
    const x = Math.cos(yaw) * sx + Math.sin(yaw) * sz;
    const z = -Math.sin(yaw) * sx + Math.cos(yaw) * sz;
    const inside = mouse && !calm.matches && Math.hypot(x, z) < SIZE * 0.55 ? 1 : 0;
    hit[0] += (x - hit[0]) * 0.18;
    hit[1] += (z - hit[1]) * 0.18;
    hit[2] += (inside - hit[2]) * 0.08;

    const wanted = toRGB(target.color);
    color = calm.matches ? wanted : color.map((value, i) => value + (wanted[i] - value) * 0.06);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, before);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, after);
    gl.uniform1i(u.before, 0);
    gl.uniform1i(u.after, 1);
    gl.uniform1f(u.time, calm.matches ? 0 : now / 1000);
    gl.uniform1f(u.morph, calm.matches ? 1 : Math.min(1, (now - started) / MORPH_MS));
    gl.uniform1f(u.aspect, aspect);
    gl.uniform1f(u.zoom, zoom);
    gl.uniform2f(u.rotation, yaw, pitch);
    gl.uniform2f(u.offset, offset[0], offset[1]);
    gl.uniform3f(u.pointer, hit[0], hit[1], hit[2]);
    gl.uniform3f(u.color, color[0], color[1], color[2]);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, vertices.length / 6, SIZE * SIZE);
  };

  // Letters need the site's font, so wait for it (or for its failure) before the first drawing.
  let stopped = false;
  document.fonts
    .load(`800 38px ${FONT}`)
    .catch(() => {})
    .then(() => {
      if (!stopped) request = requestAnimationFrame(frame);
    });

  return () => {
    stopped = true;
    cancelAnimationFrame(request);
    removeEventListener("pointermove", onPointer);
  };
};
