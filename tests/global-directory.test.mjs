import test from 'node:test';
import assert from 'node:assert/strict';
import {globalDirectory, globalDirectoryMetadata, searchGlobalDirectory} from '../global-directory.mjs';

test('UN M49 directory contains a deduplicated worldwide baseline', () => {
  assert.equal(globalDirectoryMetadata.provider, 'United Nations Statistics Division');
  assert.equal(globalDirectory.length, 248);
  assert.equal(new Set(globalDirectory.map(entry => entry.alpha3)).size, globalDirectory.length);
  assert.equal(globalDirectory.some(entry => entry.name === 'Country or Area'), false);
  assert.equal(globalDirectory.find(entry => entry.alpha3 === 'USA').name, 'United States of America');
});

test('directory search supports stable codes and names with bounded limits', () => {
  assert.equal(searchGlobalDirectory('GHA', 5)[0].name, 'Ghana');
  assert.equal(searchGlobalDirectory('United States of America', 5)[0].alpha3, 'USA');
  assert.equal(searchGlobalDirectory('', 3).length, 3);
  assert.throws(() => searchGlobalDirectory('a', 101), /1 to 100/);
});
