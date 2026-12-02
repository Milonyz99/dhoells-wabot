// Unit test: baca file kunci tidak boleh crash kalau file bermasalah.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const readKeyFile = require('../src/utils/readKeyFile');

test('readKeyFile mengembalikan string kosong kalau file tidak ada', () => {
    assert.equal(readKeyFile(path.join(os.tmpdir(), 'tidak-ada-' + Date.now())), '');
});

test('readKeyFile mengembalikan string kosong kalau path adalah direktori', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kf-dir-'));
    assert.equal(readKeyFile(dir), '');
    fs.rmSync(dir, { recursive: true });
});

test('readKeyFile mengembalikan isi file tanpa spasi lebih', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kf-file-'));
    const file = path.join(dir, 'key');
    fs.writeFileSync(file, '  kunci-rahasia\n');
    assert.equal(readKeyFile(file), 'kunci-rahasia');
    fs.rmSync(dir, { recursive: true });
});
