import fs from 'node:fs';
import path from 'node:path';
import Portfolio from '@/components/v2/Portfolio';
import { PROJECTS } from '@/data/projects';

const EXTS = ['webp', 'png', 'jpg', 'jpeg'];
const KINDS = { desktop: 'desktop', mobile: 'mobile', mobileDark: 'mobile-dark' };

// Cherche les captures présentes dans public/projects/<slug>/ (au build, la page est statique)
function findCaptures() {
  const root = path.join(process.cwd(), 'public', 'projects');
  const out = {};
  for (const { slug } of PROJECTS) {
    out[slug] = {};
    for (const [key, base] of Object.entries(KINDS)) {
      const ext = EXTS.find((e) => fs.existsSync(path.join(root, slug, `${base}.${e}`)));
      if (ext) out[slug][key] = `/projects/${slug}/${base}.${ext}`;
    }
  }
  return out;
}

export default function Home() {
  return <Portfolio captures={findCaptures()} />;
}
