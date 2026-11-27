/**
 * Real marks instead of colour patches.
 *  - src/assets/logos/*.png        organisation / company marks, shown as images
 *  - src/assets/logos/tech/*.svg   Simple Icons, single-path SVGs tinted with their brand colour
 */
const PNG = import.meta.glob('../assets/logos/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const SVG = import.meta.glob('../assets/logos/tech/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const file = (path: string) => path.split('/').pop()!.replace(/\.(png|svg)$/, '');
const pngs = Object.fromEntries(Object.entries(PNG).map(([p, u]) => [file(p), u]));
const svgs = Object.fromEntries(Object.entries(SVG).map(([p, u]) => [file(p), u]));

/** Simple Icons brand colours for the marks we use. */
const BRAND: Record<string, string> = {
  python: '#3776AB', cplusplus: '#00599C', c: '#A8B9CC', typescript: '#3178C6', javascript: '#F7DF1E',
  mysql: '#4479A1', postgresql: '#4169E1', pytorch: '#EE4C2C', tensorflow: '#FF6F00', keras: '#D00000',
  scikitlearn: '#F7931E', opencv: '#5C3EE8', onnx: '#005CED', langchain: '#1C3C3C', ollama: '#000000',
  fastapi: '#009688', react: '#61DAFB', nextdotjs: '#000000', nodedotjs: '#5FA04E', express: '#000000',
  flask: '#000000', electron: '#47848F', supabase: '#3FCF8E', docker: '#2496ED', vercel: '#000000',
  git: '#F05032', githubactions: '#2088FF', amazonwebservices: '#FF9900', googlecloud: '#4285F4',
  microsoftazure: '#0078D4', tailwindcss: '#06B6D4', redis: '#FF4438', linux: '#FCC624',
  visualstudiocode: '#007ACC', numpy: '#013243', pandas: '#150458', huggingface: '#FFD21E', intel: '#0071C5',
  jaeger: '#66CFE3', opentelemetry: '#425CC7', streamlit: '#FF4B4B', prisma: '#2D3748', twilio: '#F22F46',
};

/** Words people write → icon names. */
const ALIAS: Record<string, string> = {
  'c++': 'cplusplus', 'scikit-learn': 'scikitlearn', 'sklearn': 'scikitlearn', 'next.js': 'nextdotjs', 'next.js 14': 'nextdotjs',
  'next.js 15': 'nextdotjs', 'next.js 16': 'nextdotjs', 'node.js': 'nodedotjs', 'express.js': 'express', 'express': 'express',
  'github actions': 'githubactions', 'github actions ci': 'githubactions', 'aws': 'amazonwebservices', 'aws rds': 'amazonwebservices',
  'mysql · aws rds': 'amazonwebservices', 'gcp': 'googlecloud', 'azure': 'microsoftazure', 'azure app service': 'microsoftazure',
  'tailwind css': 'tailwindcss', 'upstash redis': 'redis', 'vs code': 'visualstudiocode', 'opentelemetry': 'opentelemetry',
  'electron 39': 'electron', 'onnx + cuda': 'onnx', 'openvino': 'intel', 'ollama · phi3:mini': 'ollama', 'supabase + pgvector': 'supabase',
  'groq llama 3.3 70b': '', 'langgraph': 'langchain', 'pypi': 'python', 'cli': '',
};

export function techIcon(name: string): string | undefined {
  const k = name.trim().toLowerCase();
  const key = ALIAS[k] ?? k.replace(/[\s.+\-·]/g, '');
  return key && svgs[key] ? key : undefined;
}

export function hasLogo(id: string) { return !!(pngs[id] || svgs[id]); }

export function Logo({ id, size = 32, className = '', mono = false, title }: { id: string; size?: number; className?: string; mono?: boolean; title?: string }) {
  if (pngs[id]) {
    return <img src={pngs[id]} alt={title ?? ''} width={size} height={size} className={`logo logo-img ${className}`} style={{ width: size, height: size }} loading="lazy" />;
  }
  const url = svgs[id];
  if (!url) return null;
  // black marks (Next.js, Vercel, Flask…) follow the text colour so they survive the darkroom
  const ink = mono || !BRAND[id] || BRAND[id] === '#000000';
  return (
    <span
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`logo logo-svg ${className}`}
      style={{
        width: size, height: size,
        background: ink ? 'currentColor' : BRAND[id],
        WebkitMaskImage: `url("${url}")`, maskImage: `url("${url}")`,
      }}
    />
  );
}
