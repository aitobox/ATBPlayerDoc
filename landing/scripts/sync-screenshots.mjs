#!/usr/bin/env node
/**
 * Sync canonical ATBPlayer macOS screenshots from ../docs/en/images/
 * into landing/public/images/screenshots/ as a single source of truth.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const landingRoot = path.resolve(__dirname, '..');
const srcDir = path.resolve(landingRoot, '..', 'docs', 'en', 'images');
const destDir = path.resolve(landingRoot, 'public', 'images', 'screenshots');

const EXPECTED_FILES = [
  'hero-cinema-player.png',
  '01-welcome-dropzone.png',
  '02-player-controls-annotated.png',
  '02-audio-eq-inspector.png',
  '03-subtitle-ai-menu.png',
  '03-word-lookup-and-transcript.png',
  '04-media-library.png',
  '04-playlists.png',
  '05-settings-ai-models.png',
  '06-shortcuts-modal.png',
];

if (!fs.existsSync(srcDir)) {
  console.error(`Error: Screenshot source directory not found: ${srcDir}`);
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });

let copied = 0;
for (const filename of EXPECTED_FILES) {
  const srcPath = path.join(srcDir, filename);
  const destPath = path.join(destDir, filename);
  if (!fs.existsSync(srcPath)) {
    console.error(`Error: Missing canonical screenshot: ${srcPath}`);
    process.exit(1);
  }
  fs.copyFileSync(srcPath, destPath);
  copied += 1;
}

console.log(`Synced ${copied} screenshots into ${path.relative(landingRoot, destDir)}`);
