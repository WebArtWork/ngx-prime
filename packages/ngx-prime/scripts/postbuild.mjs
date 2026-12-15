import fs from 'fs-extra';
import path from 'path';
import { resolvePath } from '../../../scripts/build-helper.mjs';

const { __dirname, __workspace, OUTPUT_DIR } = resolvePath(import.meta.url);

fs.copySync(path.resolve(__dirname, '../README.md'), `${OUTPUT_DIR}/README.md`);
fs.copySync(path.resolve(__dirname, '../AI.md'), `${OUTPUT_DIR}/AI.md`);
fs.copySync(path.resolve(__dirname, '../BREAKING.md'), `${OUTPUT_DIR}/BREAKING.md`);
fs.copySync(path.resolve(__workspace, './LICENSE.md'), `${OUTPUT_DIR}/LICENSE`);

// Written by Changesets; missing until the first release from a pull request.
const changelog = path.resolve(__dirname, '../CHANGELOG.md');
if (fs.existsSync(changelog)) fs.copySync(changelog, `${OUTPUT_DIR}/CHANGELOG.md`);
