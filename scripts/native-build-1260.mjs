import './prepare-1260.mjs';
import './sync-native-java.mjs';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url);const p=s=>fileURLToPath(new URL(s,root));
await build({entryPoints:[p('native/entry.mjs')],outfile:p('www/js/native-android.js'),bundle:true,format:'iife',platform:'browser',target:'chrome100',legalComments:'eof'});
console.log('Android Trial08 B12 / V111 payload bundled (native Java synced).');
