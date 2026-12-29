// A small .zip writer. The Word files inside are already packed, so everything
// is stored as it is. Format: APPNOTE.TXT, sections 4.3.7, 4.3.12 and 4.3.16.

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (const byte of data) c = TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export type ZipEntry = { name: string; data: Uint8Array };

export function makeZip(entries: ZipEntry[], now = new Date()): Uint8Array<ArrayBuffer> {
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  /** Pairs of [size in bytes, value], written small end first. */
  const record = (...fields: [2 | 4, number][]) => {
    const out = new DataView(new ArrayBuffer(fields.reduce((n, [size]) => n + size, 0)));
    let at = 0;
    for (const [size, value] of fields) {
      if (size === 2) out.setUint16(at, value, true);
      else out.setUint32(at, value, true);
      at += size;
    }
    return new Uint8Array(out.buffer);
  };
  const files: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  let at = 0;
  for (const { name, data } of entries) {
    const label = new TextEncoder().encode(name);
    // Version 2.0, names in UTF-8, stored, when, checksum, size twice, name length, no extra field.
    const shared: [2 | 4, number][] = [[2, 20], [2, 0x0800], [2, 0], [2, time], [2, date], [4, crc32(data)], [4, data.length], [4, data.length], [2, label.length], [2, 0]];
    const head = record([4, 0x04034b50], ...shared);
    files.push(head, label, data);
    index.push(record([4, 0x02014b50], [2, 20], ...shared, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]), label);
    at += head.length + label.length + data.length;
  }
  const size = index.reduce((n, x) => n + x.length, 0);
  const all = [...files, ...index, record([4, 0x06054b50], [2, 0], [2, 0], [2, entries.length], [2, entries.length], [4, size], [4, at], [2, 0])];
  const out = new Uint8Array(all.reduce((n, x) => n + x.length, 0));
  let to = 0;
  for (const part of all) { out.set(part, to); to += part.length; }
  return out;
}
