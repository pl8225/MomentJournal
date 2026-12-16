import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('B15 transient editor/settings positions are session-only', () => {
  const js = read('native/trial07-b15.js');
  assert.match(js, /ephemeralKeysB15=new Set\(\[toolbarKeyB15,settingsPositionKeyB15\]\)/);
  assert.match(js, /position42=\{y:0,section:'appearance',detail:'',root:true,offset:0\}/);
  assert.match(js, /state\.settings\.rememberTools49=false/);
  assert.match(js, /if\(same&&previousScroll\)bar\.scrollLeft=previousScroll/);
  assert.match(js, /if\(!same\)requestAnimationFrame[\s\S]*?bar\.scrollLeft=0/);
  assert.match(js, /delete result\.position;delete result\.toolbar/);
});

test('B15 launcher preview removes inherited background-rect stroke', () => {
  assert.match(read('native/alpha4-ui.js'), /fill=\"'\+glyph\.background\+'\" stroke=\"none\"/);
  assert.match(read('native/trial07-b15.js'), /icon-preview-trial02b>svg>rect\{stroke:none!important/);
});

test('B15 semantic icons cover all settings index groups', () => {
  const groups = read('native/settings-63.js').match(/const settingsIndex63=\[([\s\S]*?)\n\];/);
  assert.ok(groups, 'settings index exists');
  const ids = [...groups[1].matchAll(/\["[^"]+","([^"]+)"/g)].map(x => x[1]);
  const map = read('native/trial07-b15.js').match(/const settingsIconMapB15=\{([\s\S]*?)\n\};/);
  assert.ok(map, 'semantic icon map exists');
  for (const id of ids) assert.match(map[1], new RegExp('(?:^|\\n|,)\\s*' + id + ':'));
});

test('V88 B34 version metadata and build output agree', () => {
  const pkg = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  const gradle = read('android/app/build.gradle');
  const build = read('Build_Trial07.bat');
  const wrapper = read('Build_APK.bat');
  assert.equal(pkg.version, '1.26.0-alpha.8.fix.3');
  assert.equal(lock.version, pkg.version);
  assert.equal(lock.packages[''].version, pkg.version);
  assert.ok(gradle.includes(`versionName "${pkg.version}"`));
  assert.match(gradle, /versionCode 102/);
  assert.match(gradle, /-trial08-b03-v102"/);
  assert.ok(build.includes(pkg.version + '-trial08-b03-v102'));
  assert.match(build, /versionCode 102/);
  assert.match(build, /MomentJournal-Trial08-B03-v102\.apk/);
  assert.match(wrapper, /MomentJournal-Trial08-B03-v102\.apk/);
});
