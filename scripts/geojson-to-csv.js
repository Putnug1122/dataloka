#!/usr/bin/env node
/**
 * Converts GeoJSON files in public/data/ to CSV format matching the geografis import template.
 * Output: public/data/geografis-schools.csv, geografis-faskes.csv, geografis-destinations.csv
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, '..', 'public', 'data');

const LAYER_COLUMNS = {
  schools: ['name', 'lat', 'lng', 'npsn', 'alamat', 'jenjang', 'status', 'akreditasi', 'ptk', 'ptk_laki', 'ptk_perempuan', 'pd', 'pd_laki', 'pd_perempuan', 'rombel', 'kabupaten', 'provinsi', 'kode_kabupaten', 'kode_provinsi'],
  faskes: ['name', 'lat', 'lng', 'tipe', 'alamat', 'kabupaten', 'provinsi', 'staf', 'kelas', 'tempat_tidur', 'akreditasi', 'source'],
  destinations: ['name', 'lat', 'lng', 'jenis', 'desa', 'kelurahan', 'kecamatan', 'jarak_ibukota', 'transportasi', 'deskripsi', 'fasilitas', 'kegiatan', 'kabupaten', 'provinsi'],
};

function escapeCsv(val) {
  if (val === undefined || val === null) return '';
  const s = String(val);
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function rowToCsv(row, headers) {
  return headers.map((h) => escapeCsv(row[h])).join(',');
}

function convertSchools(features) {
  const headers = LAYER_COLUMNS.schools;
  const rows = features.map((f) => {
    const c = f.geometry?.coordinates || [0, 0];
    const p = f.properties || {};
    return {
      name: p.nama ?? '',
      lat: c[1],
      lng: c[0],
      npsn: p.npsn ?? '',
      alamat: p.alamat ?? '',
      jenjang: p.jenjang ?? '',
      status: p.status ?? '',
      akreditasi: p.akreditasi ?? '',
      ptk: p.ptk ?? '',
      ptk_laki: p.ptk_laki ?? '',
      ptk_perempuan: p.ptk_perempuan ?? '',
      pd: p.pd ?? '',
      pd_laki: p.pd_laki ?? '',
      pd_perempuan: p.pd_perempuan ?? '',
      rombel: p.rombel ?? '',
      kabupaten: p.kabupaten ?? '',
      provinsi: p.provinsi ?? '',
      kode_kabupaten: p.kode_kabupaten ?? '',
      kode_provinsi: p.kode_provinsi ?? '',
    };
  });
  return [headers.join(','), ...rows.map((r) => rowToCsv(r, headers))].join('\n');
}

function convertFaskes(features) {
  const headers = LAYER_COLUMNS.faskes;
  const rows = features.map((f) => {
    const c = f.geometry?.coordinates || [0, 0];
    const p = f.properties || {};
    return {
      name: p.nama ?? '',
      lat: c[1],
      lng: c[0],
      tipe: p.tipe ?? '',
      alamat: p.alamat ?? '',
      kabupaten: p.kabupaten ?? '',
      provinsi: p.provinsi ?? '',
      staf: p.staf ?? '',
      kelas: p.kelas ?? '',
      tempat_tidur: p.tempat_tidur ?? '',
      akreditasi: p.akreditasi ?? '',
      source: p.source ?? '',
    };
  });
  return [headers.join(','), ...rows.map((r) => rowToCsv(r, headers))].join('\n');
}

function convertDestinations(features) {
  const headers = LAYER_COLUMNS.destinations;
  const rows = features.map((f) => {
    const c = f.geometry?.coordinates || [0, 0];
    const p = f.properties || {};
    const arr = (v) => (Array.isArray(v) ? v.join('; ') : v ?? '');
    return {
      name: p.nama ?? '',
      lat: c[1],
      lng: c[0],
      jenis: p.jenis ?? '',
      desa: p.desa ?? '',
      kelurahan: p.kelurahan ?? '',
      kecamatan: p.kecamatan ?? '',
      jarak_ibukota: p.jarak_ibukota ?? '',
      transportasi: p.transportasi ?? '',
      deskripsi: p.deskripsi ?? '',
      fasilitas: arr(p.fasilitas),
      kegiatan: arr(p.kegiatan),
      kabupaten: p.kabupaten ?? '',
      provinsi: p.provinsi ?? '',
    };
  });
  return [headers.join(','), ...rows.map((r) => rowToCsv(r, headers))].join('\n');
}

const configs = [
  { file: 'lebong-sekolah.geojson', out: 'geografis-schools.csv', fn: convertSchools },
  { file: 'lebong-faskes.geojson', out: 'geografis-faskes.csv', fn: convertFaskes },
  { file: 'lebong-wisata.geojson', out: 'geografis-destinations.csv', fn: convertDestinations },
];

for (const { file, out, fn } of configs) {
  const filePath = path.join(DATA_DIR, file);
  const outPath = path.join(DATA_DIR, out);
  if (!fs.existsSync(filePath)) {
    console.warn('Skip (not found):', file);
    continue;
  }
  const geojson = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const features = geojson.features || [];
  const csv = fn(features);
  fs.writeFileSync(outPath, csv, 'utf8');
  console.log(`${file} -> ${out} (${features.length} rows)`);
}

console.log('Done. Use these CSV files in Admin > Geografis > Unggah CSV for each layer.');
