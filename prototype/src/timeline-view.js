import { PhaseFieldSolver } from './sim/solver.js';
import { TimelineGrowth, TIMELINE_CONFIG } from './sim/timeline.js';
import { surfaceNets } from './render/surfacenets.js';
import { createScene } from './render/scene.js';

const editor = window.snowflakeTimeline;
const container = document.getElementById('gpu-stage');
const status = document.getElementById('growth-status');
let solver, growth, view;
let active = false;
let generation = 0;
let revision = -1;
let desired;
let keyTimes;
let failed = false;
let cameraAdjustedByUser = false;

const download = document.getElementById('download-model');
const modelInfo = document.getElementById('model-info');
function modelState(message, ready = false) {
  download.disabled = !ready;
  modelInfo.textContent = message;
}

download.onclick = async () => {
  const token = generation;
  const snapshot = view.mesh.clone();
  snapshot.geometry = view.mesh.geometry.clone();
  const filename = 'snowflake-' + desired.presetId + '-' + growth.time + 'pct.glb';
  modelState('GLB wird erstellt …');
  try {
    const {GLTFExporter} = await import('three/addons/GLTFExporter.js');
    const buffer = await new GLTFExporter().parseAsync(snapshot, {binary:true});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([buffer], {type:'model/gltf-binary'}));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    if (token === generation) modelState('Download gestartet.', true);
  } catch (error) {
    if (token === generation) modelState('Export fehlgeschlagen. ' + error.message, true);
  } finally {
    snapshot.geometry.dispose();
  }
};

async function initialize() {
  solver = await PhaseFieldSolver.create();
  growth = new TimelineGrowth(solver);
  view = createScene(container);
  view.camera.position.set(17, 9, 24);
  view.controls.enableDamping = false;
  view.controls.addEventListener('start', () => { cameraAdjustedByUser = true; });
  view.controls.addEventListener('change', () => view.renderer.render(view.scene, view.camera));
  new ResizeObserver(() => {
    if (!container.clientWidth || !container.clientHeight) return;
    view.camera.aspect = container.clientWidth / container.clientHeight;
    view.camera.updateProjectionMatrix();
    view.renderer.setSize(container.clientWidth, container.clientHeight);
    view.render();
  }).observe(container);
  solver.device.lost.then(info => fail(new Error(info.message || 'GPU-Verbindung verloren.')));
}

function fail(error) {
  failed = true;
  modelState('Kein Modell verfügbar. ' + error.message);
  editor.stop();
  status.textContent = 'Simulation angehalten. ' + error.message + ' · Schema unter Ansicht verfügbar.';
}

async function displaySurface(token) {
  const phi = await solver.readPhi();
  if (generation !== token || !phi) return false;
  if (!phi.every(Number.isFinite)) throw new Error('Das Phasenfeld enthält ungültige Werte.');
  const {nx, ny, nz, dx} = growth.params;
  const surface = surfaceNets(phi, nx, ny, nz, dx);
  view.setSurface(surface);
  // Keep the entire specimen in view as its simulated extent grows.
  if (surface.positions.length && !cameraAdjustedByUser) {
    view.mesh.geometry.computeBoundingSphere();
    const radius = view.mesh.geometry.boundingSphere.radius;
    const distance = Math.max(12, radius * 3.9 / Math.min(1, view.camera.aspect));
    view.camera.position.setLength(distance);
  }
  view.render();
  container.dataset.time = String(growth.time);
  container.dataset.triangles = String(surface.indices.length / 3);
  return true;
}

async function pump() {
  if (active || failed) return;
  active = true;
  try {
    if (!growth) await initialize();
    while (desired.mode === 'gpu' && !failed) {
      const token = generation;
      const {playing, time, presetId, revision: requestedRevision} = desired;
      const stepsPerPercent = TIMELINE_CONFIG.steps / 100;
      const goal = playing ? 100 : Math.floor(time * stepsPerPercent + 1e-8) / stepsPerPercent;
      if (revision !== desired.revision || growth.time > goal || (desired.restart && growth.time > 0)) {
        await growth.reset(presetId, editor.sample, document.getElementById('vapour-boundary').value);
        keyTimes = [...new Set(Object.values(editor.tracks).flat().map(k => k.time))].sort((a,b) => a-b);
        revision = requestedRevision;
        if (token !== generation) continue;
        desired.restart = false;
        if (!await displaySurface(token)) continue;
      }
      if (growth.time < goal) {
        const before = growth.time;
        await growth.advance(goal, editor.sample, keyTimes);
        if (token !== generation) continue;
        if (growth.time <= before) break;
      }
      if (!await displaySurface(token)) continue;
      const actual = growth.time;
      if (playing) editor.frameDone(actual);
      status.textContent = 'WebGPU · Wachstum ' + actual.toFixed(1) + ' %' +
        (!playing && actual < goal ? ' von ' + goal.toFixed(1) + ' %' : '') +
        ' · Ziehen zum Drehen';
      if (actual >= goal) {
        if (view.mesh.geometry.index.count) modelState('', true);
        else modelState('Zu diesem Zeitpunkt ist kein Kristall vorhanden.');
        break;
      }
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
  } catch (error) {
    fail(error);
  } finally {
    active = false;
  }
}

function request(state) {
  desired = {...state, restart: state.reason === 'playback' && state.playing && state.time === 0};
  generation++;
  modelState(failed ? 'WebGPU nicht verfügbar.' : 'Das Modell wird berechnet …');
  container.hidden = state.mode !== 'gpu';
  if (state.mode === 'weather') return;
  if (state.mode !== 'gpu') {
    status.textContent = 'Schematische Wachstumsvorschau';
    return;
  }
  if (failed) {
    status.textContent = 'WebGPU nicht verfügbar. Zum erneuten Verbinden Seite neu laden.';
    editor.stop();
    return;
  }
  status.textContent = 'WebGPU · Berechnung …';
  void pump();
}
window.addEventListener('growth-request', e => request(e.detail));
request(editor.state);
