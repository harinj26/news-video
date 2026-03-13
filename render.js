import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entry = path.resolve(__dirname, 'src/RemotionRoot.jsx');

console.log('Bundling...');
const bundleLocation = await bundle({ entryPoint: entry });

console.log('Selecting composition...');
const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'NewsVideo',
});

console.log('Rendering...');
await renderMedia({
  composition,
  serveUrl: bundleLocation,
  codec: 'h264',
  outputLocation: path.resolve(__dirname, 'out.mp4'),
  inputProps: {},
});

console.log('Done! → out.mp4');
