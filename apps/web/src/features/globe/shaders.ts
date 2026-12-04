// Procedural Earth: no textures. Land, ice, clouds, city lights and the atmosphere
// are all derived from 3D noise in the fragment shader.

const NOISE = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return value;
  }
`

export const vertexShader = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewDirW;

  void main() {
    vPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDirW = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

export const planetFragmentShader = /* glsl */ `
  uniform vec3 uSun;
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewDirW;

  ${NOISE}

  void main() {
    vec3 p = normalize(vPos);
    vec3 n = normalize(vNormalW);
    vec3 viewDir = normalize(vViewDirW);

    float height = fbm(p * 2.2 + 3.1);
    float land = smoothstep(0.5, 0.535, height);
    float moisture = fbm(p * 4.0 + 11.0);
    float latitude = abs(p.y);

    vec3 shallow = vec3(0.05, 0.22, 0.42);
    vec3 deep = vec3(0.015, 0.06, 0.16);
    vec3 ocean = mix(deep, shallow, smoothstep(0.3, 0.5, height));

    vec3 grass = vec3(0.1, 0.27, 0.12);
    vec3 desert = vec3(0.56, 0.43, 0.26);
    vec3 rock = vec3(0.32, 0.29, 0.26);
    vec3 ground = mix(desert, grass, smoothstep(0.36, 0.6, moisture));
    ground = mix(ground, rock, smoothstep(0.62, 0.8, height));

    float ice = smoothstep(0.8, 0.92, latitude + (height - 0.5) * 0.18);
    vec3 surface = mix(ocean, ground, land);
    surface = mix(surface, vec3(0.9, 0.94, 1.0), ice);

    float sunlight = dot(n, uSun);
    float day = smoothstep(-0.12, 0.3, sunlight);

    vec3 color = surface * (0.035 + 1.15 * max(sunlight, 0.0));

    // Warm band along the terminator, where the sun is rising or setting.
    float twilight = exp(-pow(sunlight * 9.0, 2.0));
    color += vec3(1.0, 0.5, 0.2) * twilight * 0.2 * (0.3 + land);

    // Sun glint on open water.
    vec3 reflected = reflect(-uSun, n);
    float glint = pow(max(dot(reflected, viewDir), 0.0), 40.0) * (1.0 - land) * day;
    color += vec3(0.6, 0.72, 0.95) * glint;

    // City lights on the dark side of the land.
    // Skipped on the lit side: the noise below is the most expensive part of this shader.
    if (day < 0.98) {
      float cities = noise(p * 48.0) * 0.6 + noise(p * 96.0) * 0.4;
      float lights = smoothstep(0.6, 0.72, cities);
      lights *= land * (1.0 - ice) * smoothstep(0.3, 0.5, moisture + 0.2);
      color += vec3(1.0, 0.78, 0.45) * lights * (1.0 - day) * 1.3;
    }

    float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
    color += vec3(0.25, 0.5, 1.0) * rim * (0.2 + 0.8 * day) * 0.6;

    gl_FragColor = vec4(pow(color, vec3(1.0 / 2.2)), 1.0);
  }
`

export const cloudFragmentShader = /* glsl */ `
  uniform vec3 uSun;
  uniform float uTime;
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewDirW;

  ${NOISE}

  void main() {
    vec3 p = normalize(vPos);
    vec3 n = normalize(vNormalW);

    float density = fbm(p * 4.2 + vec3(uTime * 0.015, 0.0, 0.0) + 7.0);
    float alpha = smoothstep(0.58, 0.8, density);

    float day = smoothstep(-0.15, 0.35, dot(n, uSun));
    vec3 color = vec3(0.95, 0.97, 1.0) * (0.06 + 1.05 * day);
    color += vec3(1.0, 0.55, 0.3) * exp(-pow(dot(n, uSun) * 5.0, 2.0)) * 0.18;

    gl_FragColor = vec4(pow(color, vec3(1.0 / 2.2)), alpha * 0.85);
  }
`

export const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uSun;
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewDirW;

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 viewDir = normalize(vViewDirW);

    // Rendered on the back faces: the glow is strongest at the silhouette.
    float intensity = pow(clamp(0.72 + dot(n, viewDir), 0.0, 1.0), 4.0);
    float lit = smoothstep(-0.35, 0.5, dot(normalize(vPos), uSun));

    vec3 color = mix(vec3(0.12, 0.2, 0.45), vec3(0.3, 0.58, 1.0), lit);
    color += vec3(1.0, 0.55, 0.25) * exp(-pow(dot(normalize(vPos), uSun) * 4.0, 2.0)) * 0.35;

    gl_FragColor = vec4(color * intensity * 2.4, intensity);
  }
`
