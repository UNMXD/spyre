/* REACT: an adaptive music engine.
   A project holds presets; each preset is a full setup of groups and tracks.
   Sounds come from a connected folder, Dropbox links, files kept in this
   browser, or the bundled Spyre demo stems. */
(function () {
  "use strict";
  var D=window.ReactDevices, scoreBrowserTab="Audio FX", scoreDeviceScope="clip", scoreDetail="mix", E = window.ReactEnvelopes, expandedEnv = new Set();
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function chanceRoll() { return Math.random() * 100; }
  function rollLabel(n) { return Math.floor(n * 100) / 100; }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var DEMO_BASE = "../assets/music/layers/";
  var AUDIO_EXT = /\.(mp3|wav|ogg|oga|m4a|aac|aif|aiff|flac|caf|webm)$/i;

  /* ---------- Project ---------- */
  var FX_KINDS = { reverb: "Reverb", delay: "Echo", filter: "Muffle" };
  function fxOff() { return { reverb: { on: false, chance: 25, max: 65, ramp: 8 }, delay: { on: false, chance: 25, max: 50, ramp: 6 }, filter: { on: false, chance: 25, max: 60, ramp: 10 } }; }
  function newTrack(name, file, group) { return { id: uid(), name: name, file: file || "", url: "", group: group, vol: 0.8, chance: 100, minMove: 0, maxMove: 999, minInt: 0, maxInt: 100, color: "", tags: [], fx: fxOff() }; }
  function T(id, name, file, group, vol, chance, minMove, tags, extra) {
    var t = newTrack(name, file + ".mp3", group); t.id = id; t.vol = vol; t.chance = chance; t.minMove = minMove; t.tags = tags || [];
    if (extra) { for (var k in extra) { t[k] = extra[k]; } }
    return t;
  }
  function withFx(kind) { var f = fxOff(); f[kind].on = true; return f; }
  function DEMO() {
    return {
      app: "living-score", v: 3, name: "Spyre soundtrack", demo: true, active: 0,
      presets: [{
        name: "Main",
        groups: [
          { id: "orch", name: "Orchestra", color: "#b8a072", sig: "4/4", bpm: "", bars: 64, quant: 16, minMove: 0, maxMove: 999, minInt: 0, maxInt: 54, weight: 3 },
          { id: "epic", name: "Epic", color: "#bc8170", sig: "4/4", bpm: "90", bars: 12, quant: 6, minMove: 0, maxMove: 999, minInt: 55, maxInt: 100, weight: 2 },
          { id: "guitar", name: "Guitar", color: "#889ab9", sig: "", bpm: "125", bars: 21, quant: 3, minMove: 25, maxMove: 999, minInt: 0, maxInt: 100, weight: 1 },
          { id: "free", name: "Over anything", color: "#8ca88e", free: true }
        ],
        tracks: [
          T("g1", "Part 1", "gameplay2-1", "orch", 0.7, 100, 0, ["base"]),
          T("g5", "Part 5", "gameplay2-5", "orch", 1.0, 100, 5, ["strings"]),
          T("g8", "Part 8", "gameplay2-8", "orch", 0.95, 100, 8, []),
          T("g12", "Part 12", "gameplay2-12", "orch", 0.6, 100, 12, []),
          T("g15", "Part 15", "gameplay2-15", "orch", 0.6, 100, 15, []),
          T("g20", "Part 20", "gameplay2-20", "orch", 1.0, 100, 20, ["drums"]),
          T("g22", "Part 22", "gameplay2-22", "orch", 0.7, 100, 22, []),
          T("g25", "Part 25", "gameplay2-25", "orch", 0.7, 100, 25, []),
          T("g30", "Part 30", "gameplay2-30", "orch", 0.7, 100, 30, []),
          T("gR", "Random", "gameplay2-random", "orch", 1.0, 35, 0, ["random", "texture"], { fx: withFx("reverb") }),
          T("eS", "Simple guitar", "epic-simple", "epic", 0.8, 100, 0, ["base"], { maxMove: 19 }),
          T("e2", "Epic 2", "epic-2", "epic", 0.9, 100, 0, []),
          T("e3", "Epic 3", "epic-3", "epic", 0.9, 100, 10, []),
          T("e4", "Epic 4", "epic-4", "epic", 0.98, 100, 20, ["war"]),
          T("e5", "Epic 5", "epic-5", "epic", 0.98, 100, 20, ["war"]),
          T("e6", "Epic 6", "epic-6", "epic", 1.0, 40, 0, ["climax"], { minInt: 75 }),
          T("gr", "Rhythm", "guitar-rhythm", "guitar", 0.7, 100, 0, ["base"]),
          T("gl", "Lead", "guitar-lead", "guitar", 0.94, 40, 0, ["lead"], { fx: withFx("delay") }),
          T("ga", "Anywhere", "guitar-anywhere", "guitar", 0.72, 35, 0, ["lead"]),
          T("ga2", "Anywhere 2", "guitar-anywhere2", "guitar", 0.55, 30, 0, ["lead"]),
          T("g7", "Guitar 7", "guitar-7", "guitar", 0.43, 100, 6, ["backing"]),
          T("g8x", "Guitar 8", "guitar-8", "guitar", 0.68, 100, 12, ["backing"]),
          T("g9", "Guitar 9", "guitar-9", "guitar", 0.94, 100, 12, ["backing"])
        ]
      }]
    };
  }
  function BLANK() {
    return { app: "living-score", v: 3, name: "Untitled score", demo: false, active: 0, presets: [{ name: "Main", groups: [{ id: uid(), name: "Part A", color: "#a5bd86", sig: "4/4", bpm: "120", clockMode: "tempo", bars: 16, quant: 4, minMove: 0, maxMove: 999, minInt: 0, maxInt: 100, weight: 1 }, { id: "free", name: "Over anything", color: "#8ca88e", free: true }], tracks: [] }] };
  }
  function validProject(p) { return p && p.app === "living-score" && Array.isArray(p.presets) && p.presets.length && p.presets.every(function (s) { return Array.isArray(s.groups) && Array.isArray(s.tracks); }); }

  var KEY = "livingScore.project.v3";
  var project, cfg;
  try { project = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { project = null; }
  if (!validProject(project)) { project = DEMO(); }
  function useActive() { project.active = Math.min(project.active || 0, project.presets.length - 1); cfg = project.presets[project.active]; 
    cfg.progression=cfg.progression||{label:project.demo?"Move":"Stage",mode:"manual",seconds:20};
    if(!cfg.masterBus){var d=D.make("compressor");Object.assign(d.params,{threshold:-10,ratio:3,attack:.003,release:.25});cfg.masterBus={devices:[d]};}
    if(!Array.isArray(cfg.returns)){cfg.returns=["reverb","delay"].map(function(type,i){var d=D.make(type);d.params.wet=100;return {id:"return"+i,name:i?"B · Delay":"A · Reverb",vol:1,devices:[d]};});}
    cfg.tracks.forEach(function(t){if(t.trackFxUnified)return;var old=D.chain(t,project,"clip");if(old.length){var list=D.chain(t,project,"track",true);var previous=list.splice(0,list.length);D.loadStack(t,project,"track",{devices:old,macros:D.macros(t,project,"clip")});list.push.apply(list,previous);}t.trackFxUnified=true;});
    cfg.tracks.forEach(function(t){if(t.chanceFxUnified)return;t.fx=t.fx||fxOff();t.legacyChanceFx=clone(t.fx);Object.keys(FX_KINDS).forEach(function(k){var f=t.fx[k];if(!f||!f.on)return;var d=D.make(k);d.chance=f.chance;var param=k==="filter"?"freq":"wet";var min=k==="filter"?20000*Math.pow(.02,f.max/100):f.max/2,max=k==="filter"?20000*Math.pow(.02,f.max/200):f.max;d.params[param]=max;d.variance={on:true,param:param,min:min,max:max};D.chain(t,project,"track",true).push(d);f.on=false;});t.chanceFxUnified=true;});
  }
  useActive();
  var dirty = false, saveTimer = null, fileHandle = null;
  function changed() {
    dirty = true; $("saveBtn").classList.add("dirty");
    clearTimeout(saveTimer); saveTimer = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(project)); } catch (e) {} }, 300);
  }

  /* ---------- Browser storage: dropped audio files and the folder handle ---------- */
  var db = null, idbNames = {};
  var dbReady = new Promise(function (res) {
    try {
      var rq = indexedDB.open("livingScore", 2);
      rq.onupgradeneeded = function () { var d = rq.result; if (!d.objectStoreNames.contains("audio")) { d.createObjectStore("audio"); } if (!d.objectStoreNames.contains("handles")) { d.createObjectStore("handles"); } };
      rq.onsuccess = function () {
        db = rq.result;
        try { var k = db.transaction("audio").objectStore("audio").getAllKeys(); k.onsuccess = function () { (k.result || []).forEach(function (n) { idbNames[n] = true; }); res(); }; k.onerror = function () { res(); }; } catch (e) { res(); }
      };
      rq.onerror = function () { res(); };
    } catch (e) { res(); }
  });
  function dbPut(store, key, val) { return new Promise(function (res) { try { var tx = db.transaction(store, "readwrite"); tx.objectStore(store).put(val, key); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(false); }; } catch (e) { res(false); } }); }
  function dbGet(store, key) { return new Promise(function (res) { try { var r = db.transaction(store).objectStore(store).get(key); r.onsuccess = function () { res(r.result || null); }; r.onerror = function () { res(null); }; } catch (e) { res(null); } }); }

  /* ---------- Sound sources ---------- */
  var folder = { name: "", files: {}, handle: null, needsPermission: false };
  function fileKey(name) { return String(name || "").split("/").pop().toLowerCase(); }
  function dropboxDirect(u) {
    try {
      var x = new URL(u.trim());
      if (/(^|\.)dropbox\.com$/.test(x.hostname)) { x.hostname = "dl.dropboxusercontent.com"; x.searchParams.delete("dl"); x.searchParams.delete("raw"); }
      return x.toString();
    } catch (e) { return u; }
  }
  function nameFromUrl(u) { try { return decodeURIComponent(new URL(u.trim()).pathname.split("/").pop()); } catch (e) { return ""; } }
  function sourceOf(t) {
    var k = fileKey(t.file);
    if (k && folder.files[k]) { return "Folder"; }
    if (k && idbNames["file:" + k]) { return "This browser"; }
    if (t.url) { return "Dropbox"; }
    if (project.demo && t.file) { return "Demo"; }
    return "Missing";
  }
  function fetchBytes(t) {
    var k = fileKey(t.file);
    if (k && folder.files[k]) { return folder.files[k].arrayBuffer(); }
    if (k && idbNames["file:" + k]) { return dbGet("audio", "file:" + k).then(function (b) { return b ? b.arrayBuffer() : null; }); }
    var u = t.url ? dropboxDirect(t.url) : (project.demo && t.file ? DEMO_BASE + encodeURIComponent(t.file) : "");
    if (!u) { return Promise.resolve(null); }
    return fetch(u).then(function (r) { if (!r.ok) { throw new Error("HTTP " + r.status); } return r.arrayBuffer(); });
  }
  function scanDir(handle, prefix, out) {
    return (async function () {
      for await (var entry of handle.values()) {
        if (entry.kind === "file" && AUDIO_EXT.test(entry.name)) { out[entry.name.toLowerCase()] = await entry.getFile(); }
        else if (entry.kind === "directory" && prefix.split("/").length < 4) { await scanDir(entry, prefix + entry.name + "/", out); }
      }
      return out;
    })();
  }
  function useFolderHandle(h) {
    return scanDir(h, "", {}).then(function (files) {
      folder = { name: h.name, files: files, handle: h, needsPermission: false };
      dbPut("handles", "folder", h); afterSourcesChanged();
      toast("Connected " + h.name + ": " + Object.keys(files).length + " sounds");
    });
  }
  function connectFolder() {
    if (window.showDirectoryPicker) {
      window.showDirectoryPicker({ id: "livingscore", mode: "read" }).then(useFolderHandle).catch(function (e) { if (e && e.name !== "AbortError") { toast("Couldn't open that folder"); } });
    } else { $("folderInput").click(); }
  }
  $("folderInput").addEventListener("change", function () {
    var files = {}, first = "";
    Array.prototype.forEach.call(this.files, function (f) { if (AUDIO_EXT.test(f.name)) { files[f.name.toLowerCase()] = f; if (!first) { first = (f.webkitRelativePath || "").split("/")[0]; } } });
    folder = { name: first || "Folder", files: files, handle: null, needsPermission: false };
    this.value = ""; afterSourcesChanged(); toast("Connected " + folder.name + ": " + Object.keys(files).length + " sounds");
  });
  function reconnectFolder() {
    var h = folder.handle; if (!h) { return connectFolder(); }
    h.requestPermission({ mode: "read" }).then(function (p) { if (p === "granted") { useFolderHandle(h); } }).catch(function () { connectFolder(); });
  }
  dbReady.then(function () {
    return dbGet("handles", "folder").then(function (h) {
      if (!h || !h.queryPermission) { return; }
      return h.queryPermission({ mode: "read" }).then(function (p) {
        if (p === "granted") { return useFolderHandle(h); }
        folder = { name: h.name, files: {}, handle: h, needsPermission: true }; paintSources();
      });
    });
  }).catch(function () {}).then(function () { paintSources(); warmAll(); });

  function afterSourcesChanged() {
    Object.keys(bufs).forEach(function (id) { if (!live[id]) { delete bufs[id]; } });
    peaks = {}; waveCache = {}; warmQueue = null; paintSources(); renderMain(); warmAll();
  }

  /* ---------- Audio engine ---------- */
  var state = { move: 0, auto: false, autoSec: 20, autoAt: 0 };
  var ctx = null, masterG = null, masterFader=null, masterFXGraph=null, masterSignature="", masterMeter=null, analyser = null, reverb = null, delay = null, delayFb = null;
  var bufs = {}, loading = {}, peaks = {}, buses = {}, returnBuses={};
  var playing = false, cur = null, loopStart = 0, loopLen = 0, nextAt = 0, playGeneration = 0;
  var live = {}, lastQ = -1, wasIn = {}, activeClock = null, appliedMove = null;
  var reverseCache = new WeakMap(),warpReady=null,warpAvailable=false,warpWarning=false;
  var queued = {}, queuedGroup = null;
  function G(id) { for (var i = 0; i < cfg.groups.length; i++) { if (cfg.groups[i].id === id) { return cfg.groups[i]; } } return null; }
  function byId(id) { for (var i = 0; i < cfg.tracks.length; i++) { if (cfg.tracks[i].id === id) { return cfg.tracks[i]; } } return null; }
  function tracksOf(gid) { return cfg.tracks.filter(function (t) { return t.group === gid; }); }
  function move() { return state.move; }
  function intensity() { return +$("intensity").value; }
  function progressLabel(){return String(cfg.progression.label||"Stage").slice(0,24);}
  function progressEnabled(){return cfg.progression.mode!=="off";}
  function progressionAllows(t,m){return !progressEnabled()||m>=t.minMove&&m<=t.maxMove;}

  function makeIR(sec) {
    var len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = b.getChannelData(ch); for (var i = 0; i < len; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } }
    return b;
  }
  function ensureCtx() {
    if (ctx) { return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    warpReady=ctx.audioWorklet&&window.AudioWorkletNode?ctx.audioWorklet.addModule("warp-worklet.js?v=1").then(()=>{warpAvailable=true}).catch(()=>{warpAvailable=false}):Promise.resolve();
    masterG = ctx.createGain();masterFader=ctx.createGain();masterFader.gain.value=+$("master").value/100;
    
    analyser = ctx.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0.8;
    masterFader.connect(analyser);refreshMaster(); analyser.connect(ctx.destination); masterMeter=createMeter(analyser);ensureReturns();
    reverb = ctx.createConvolver(); reverb.buffer = makeIR(3.2); reverb.connect(masterG);
    delay = ctx.createDelay(2); delay.delayTime.value = 0.36; delayFb = ctx.createGain(); delayFb.gain.value = 0.42;
    delay.connect(delayFb); delayFb.connect(delay); delay.connect(masterG);
  }
  var masterRolls={}; function refreshMaster(reroll,at){if(!ctx||!masterG||!analyser)return;if(reroll===true)masterRolls={};var list=D.resolve(cfg.masterBus.devices||[],masterRolls),sig=JSON.stringify(list);if(sig===masterSignature&&masterFXGraph)return;masterFXGraph=D.refreshGraph(ctx,masterG,masterFader,list,masterFXGraph,at);masterSignature=sig;}
  function createMeter(node){var split=ctx.createChannelSplitter(2), arr=[];node.connect(split);for(var i=0;i<2;i++){var a=ctx.createAnalyser();a.fftSize=4096;split.connect(a,i);arr.push({node:a,buf:new Float32Array(a.fftSize)});}return {channels:arr,hold:[0,0],clip:false};}
  function gainDb(v){return v>0.000001?((20*Math.log10(v)).toFixed(1)+" dB"):"−∞ dB";}
  function mixerDb(v){return gainDb(v).replace(" dB","");}
  function getPeaks(m){if(!m)return [0,0];return m.channels.map(function(x,i){x.node.getFloatTimeDomainData(x.buf);var p=0;for(var j=0;j<x.buf.length;j++)p=Math.max(p,Math.abs(x.buf[j]));if(p>=1)m.clip=true;m.hold[i]=Math.max(p,m.hold[i]*.86);return m.hold[i];});}
  function meterPercent(v){return Math.max(0,Math.min(100,(20*Math.log10(Math.max(v,.001))+60)/66*100));}
  function paintLevel(el,peaks){if(!el)return;el.querySelectorAll("i").forEach(function(x,i){x.style.setProperty("--meter",meterPercent(peaks[i]||0)+"%");x.classList.toggle("hot",(peaks[i]||0)>=1);});}
  function paintAudioMeters(){if(document.hidden)return;var mp=getPeaks(masterMeter);paintLevel($("masterMeter"),mp);paintLevel($("masterLaneMeter"),mp);if($("masterLanePeak"))$("masterLanePeak").textContent=gainDb(Math.max.apply(null,mp));$("masterPeak").textContent=mixerDb(Math.max.apply(null,mp));$("masterClip").classList.toggle("on",!!(masterMeter&&masterMeter.clip));var cache={};document.querySelectorAll("[data-levelmeter]").forEach(function(el){var id=el.dataset.levelmeter,m=(buses[id]||returnBuses[id])?.meter,p=cache[id]||(cache[id]=getPeaks(m));paintLevel(el,p);});document.querySelectorAll("[data-peak]").forEach(function(el){var p=cache[el.dataset.peak]||[0,0];el.textContent=el.closest(".mix-strip")?mixerDb(Math.max.apply(null,p)):gainDb(Math.max.apply(null,p));el.classList.toggle("clipped",!!((buses[el.dataset.peak]||returnBuses[el.dataset.peak])?.meter.clip));});}
  function ensureReturns(reroll,at){if(!ctx||!masterG)return;cfg.returns.forEach(function(r){var b=returnBuses[r.id];if(!b){b=returnBuses[r.id]={input:ctx.createGain(),output:ctx.createGain(),rolls:{}};b.output.connect(masterG);b.meter=createMeter(b.output);}if(reroll)b.rolls={};var list=D.resolve(r.devices||[],b.rolls),sig=JSON.stringify(list);if(sig!==b.sig){b.graph=D.refreshGraph(ctx,b.input,b.output,list,b.graph,at,{silentEmpty:true});b.sig=sig;}b.output.gain.setTargetAtTime(r.mute?0:r.vol,ctx.currentTime,.025);});Object.keys(buses).forEach(id=>{var t=byId(id),b=buses[id];if(!t)return;b.sends=b.sends||{};cfg.returns.forEach(r=>{if(b.sends[r.id])return;var n=ctx.createGain();n.gain.value=+t.sends?.[r.id]||0;(b.pan||b.gate).connect(n);n.connect(returnBuses[r.id].input);b.sends[r.id]=n;});});}
  function applyMixer(){if(!ctx)return;var solo=cfg.tracks.some(function(t){return t.solo});Object.keys(buses).forEach(function(id){var t=byId(id),b=buses[id];if(!t)return;b.gate.gain.setTargetAtTime(t.mute||solo&&!t.solo?0:1,ctx.currentTime,.025);if(b.pan)b.pan.pan.setTargetAtTime(+t.pan||0,ctx.currentTime,.025);Object.keys(b.sends||{}).forEach(id=>b.sends[id].gain.setTargetAtTime(+t.sends?.[id]||0,ctx.currentTime,.025));});}
  function disposeBuses(){var retired=buses,retiredReturns=returnBuses;returnBuses={};setTimeout(function(){Object.values(retired).forEach(function(b){try{b.deviceFx.dispose();[b.input,b.filter,b.gate,b.pan,b.dry,b.rev,b.del,b.entry,...Object.values(b.sends||{})].forEach(function(n){if(n)n.disconnect();});}catch(e){}});Object.values(retiredReturns).forEach(b=>{try{b.graph.dispose();b.input.disconnect();b.output.disconnect()}catch(e){}});},6000);}
  function bus(t,reroll,at) {
    if (buses[t.id]) { var existing=buses[t.id];if(reroll)existing.rolls={};var list=D.resolve(D.chain(t,project,"track"),existing.rolls),sig=JSON.stringify(list);if(sig!==existing.sig){existing.deviceFx=D.refreshGraph(ctx,existing.entry,existing.input,list,existing.deviceFx,at);existing.sig=sig;}return existing; }
    var b = { input: ctx.createGain(), filter: ctx.createBiquadFilter(), dry: ctx.createGain(), rev: ctx.createGain(), del: ctx.createGain(), wet: {} };
    b.filter.type = "lowpass"; b.filter.frequency.value = 20000; b.filter.Q.value = 0.7;
    b.gate=ctx.createGain();b.input.connect(b.filter);b.filter.connect(b.gate);b.pan=ctx.createStereoPanner?ctx.createStereoPanner():null;var signal=b.gate;if(b.pan){signal.connect(b.pan);signal=b.pan;}signal.connect(b.dry);b.dry.connect(masterG);
    signal.connect(b.rev); b.rev.connect(reverb); signal.connect(b.del); b.del.connect(delay);b.meter=createMeter(signal);ensureReturns();b.sends={};cfg.returns.forEach(r=>{var n=ctx.createGain();n.gain.value=+t.sends?.[r.id]||0;signal.connect(n);n.connect(returnBuses[r.id].input);b.sends[r.id]=n;});
    b.rev.gain.value = 0; b.del.gain.value = 0;
    b.entry=ctx.createGain();b.rolls={};var list=D.resolve(D.chain(t,project,"track"),b.rolls);b.sig=JSON.stringify(list);b.deviceFx=D.attach(ctx,b.entry,b.input,list);buses[t.id] = b; applyMixer(); return b;
  }
  function decode(ab, c) { return new Promise(function (res, rej) { c.decodeAudioData(ab, res, rej); }); }
  function load(t) {
    if (bufs[t.id]) { return Promise.resolve(bufs[t.id]); }
    if (loading[t.id]) { return loading[t.id]; }
    var p = fetchBytes(t).then(function (ab) {
      if (!ab) { throw new Error(sourceOf(t) === "Missing" ? "no source: connect its folder or add a Dropbox link" : "empty file"); }
      return decode(ab, ctx || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 44100));
    }).then(function (b) {
      bufs[t.id] = b; delete loading[t.id];
      if (!peaks[t.id]) { peaks[t.id] = peaksOf(b); drawWave(t); }
      return b;
    }).catch(function (e) { delete loading[t.id]; logLine("Couldn't load <b>" + esc(t.name) + "</b>: " + esc(e && e.message || e) + "."); return null; });
    loading[t.id] = p; return p;
  }
  function peaksOf(b) {
    var n = 480, d = b.getChannelData(0), step = Math.max(1, Math.floor(d.length / n)), out = [];
    for (var i = 0; i < n; i++) { var m = 0; for (var j = i * step; j < Math.min(d.length, (i + 1) * step); j += 4) { var v = Math.abs(d[j]); if (v > m) { m = v; } } out.push(m); }
    var top = Math.max.apply(null, out) || 1; return out.map(function (v) { return v / top; });
  }
  /* Waveforms for every track, decoded small (8 kHz) so it stays light. */
  var warmQueue = null;
  function warmAll() {
    if (warmQueue) { return; }
    warmQueue = cfg.tracks.slice();
    var mine = warmQueue;
    (function next() {
      if (warmQueue !== mine) { return; }
      var t = mine.shift(); if (!t) { warmQueue = null; return; }
      if (peaks[t.id] || sourceOf(t) === "Missing") { return next(); }
      fetchBytes(t).then(function (ab) {
        if (!ab) { return; }
        return decode(ab, new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 8000)).then(function (b) { peaks[t.id] = peaksOf(b); t._dur = b.duration; drawWave(t); });
      }).catch(function () {}).then(function () { setTimeout(next, 15); });
    })();
  }
  function quarterBeats(g) {
    var sig = String(g.sig || "").match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
    return sig && +sig[1] > 0 && +sig[2] > 0 ? +sig[1] * 4 / +sig[2] : 4;
  }
  function validBpm(g) { var bpm = +g.bpm; return Number.isFinite(bpm) && bpm >= 20 && bpm <= 400 ? bpm : 0; }
  function tempoLoopLen(g) { var bpm = validBpm(g); return bpm ? Math.max(1, +g.bars || 1) * quarterBeats(g) * 60 / bpm : 0; }
  function groupLen(g) {
    if (g.clockMode === "tempo" && tempoLoopLen(g)) { return tempoLoopLen(g); }
    var len = 0; tracksOf(g.id).forEach(function (t) { if (bufs[t.id]) { len = Math.max(len, bufs[t.id].duration); } }); return len;
  }
  function tempoDelta() { return Math.max(-60, Math.min(60, Number(cfg.tempoDelta) || 0)); }
  function gridBars(g,length){if(!g||g.clockMode==="tempo"||g.sectionGrid)return Math.max(1,+g.bars||1);var ref=tracksOf(g.id).find(function(t){var p=playbackConfig(t),dur=bufs[t.id]?.duration||t._dur;return p.sourceBpm&&p.sourceBars&&dur&&Math.abs(dur-p.sourceBars*quarterBeats(g)*60/p.sourceBpm)<Math.max(.4,dur*.03);});if(ref&&length){var n=length*playbackConfig(ref).sourceBpm/(quarterBeats(g)*60);if(Math.abs(n-Math.round(n))<.25)return Math.max(1,Math.round(n));}return Math.max(1,+g.bars||1);}
  function clockFor(g, length, delta) {
    var base = g.clockMode === "tempo" && validBpm(g) ? validBpm(g) : (length > 0 ? gridBars(g,length) * quarterBeats(g) * 60 / length : validBpm(g));
    var absolute=+cfg.masterBpm||0;var factor = base > 0 ? Math.max(.125,Math.min(8,(absolute||base+delta)/base)) : 1;
    var target = base > 0 ? base*factor : 0;
    return {base:base,target:target,factor:factor,bars:gridBars(g,length),quant:Math.max(1,+g.quant||1),signature:g.sig||"4/4",syncTarget:g.clockMode==="tempo"&&validBpm(g)?target:0};
  }
  function tempoText(g, actualLen) {
    if (!g || g.free) { return "— BPM"; }
    if(!playing&&+cfg.masterBpm)return cfg.masterBpm+" BPM (target)";
    if (g === cur && playing && activeClock && activeClock.target) { return Math.round(activeClock.target * 10) / 10 + " BPM"; }
    if (g.clockMode === "tempo" && validBpm(g)) { return Math.round(clockFor(g,0,tempoDelta()).target * 10) / 10 + " BPM"; }
    if (actualLen > 0) { return (Math.round(Math.max(1,+g.bars || 1)*quarterBeats(g)*60/actualLen*10)/10) + " BPM (grid)"; }
    return validBpm(g) ? Math.round(clockFor(g,0,tempoDelta()).target * 10) / 10 + " BPM (label)" : "— BPM";
  }
  function eligibleTrack(t) { var m = move(), I = intensity(); return tagAllows(t) && progressionAllows(t,m) && I >= t.minInt && I <= t.maxInt; }
  function tagAllows(t){var active=cfg.activeTags||[];if(!active.length)return true;var tags=t.tags||[];return tags.some(function(tag){return active.includes(tag)})||(!tags.length&&cfg.allowUntagged!==false);}
  function renderTags(){var el=$("tagBar");if(!el)return;var tags=Array.from(new Set(cfg.tracks.flatMap(function(t){return t.tags||[]}))).sort(function(a,b){return a.localeCompare(b)});cfg.activeTags=(cfg.activeTags||[]).filter(function(t){return tags.includes(t)});el.innerHTML='<span class="tag-label" title="Selected tags combine with OR; individual chances still apply">TAGS</span><button class="tag-filter'+(!cfg.activeTags.length?' on':'')+'" data-tag-clear>All</button>'+tags.map(function(t,i){return '<button class="tag-filter'+(cfg.activeTags.includes(t)?" on":"")+'" data-tag-index="'+i+'" style="--tagc:'+pastelHex((i*137.5+30)%360,.65,.72)+'" aria-pressed="'+cfg.activeTags.includes(t)+'">'+esc(t)+'</button>'}).join("")+'<button class="tag-filter untagged'+(cfg.allowUntagged!==false?" on":"")+'" data-untagged title="Include untagged tracks when tags are active">Untagged</button>';el.querySelector("[data-tag-clear]").onclick=function(){cfg.activeTags=[];changed();renderTags()};el.querySelectorAll("[data-tag-index]").forEach(function(b){b.onclick=function(){var tag=tags[+b.dataset.tagIndex],i=cfg.activeTags.indexOf(tag);if(i>=0)cfg.activeTags.splice(i,1);else cfg.activeTags.push(tag);changed();renderTags();};});el.querySelector("[data-untagged]").onclick=function(){cfg.allowUntagged=cfg.allowUntagged===false;changed();renderTags();};}
  function reorderTrack(id,targetId,after){if(id===targetId)return;var from=byId(id),to=byId(targetId);if(!from||!to||from.group!==to.group)return;var i=cfg.tracks.indexOf(from);cfg.tracks.splice(i,1);cfg.tracks.splice(cfg.tracks.indexOf(to)+(after?1:0),0,from);changed();renderMain();}
  function moveTrackToGroup(id,gid){var t=byId(id),g=G(gid);if(!t||!g||t.group===gid)return;if(live[id]&&ctx)stopTrack(id,ctx.currentTime,.15);t.group=gid;sel.group=gid;changed();renderSide();renderMain();openTrack(t);}
  function eligibleGroup(g) { var m = move(), I = intensity(); return !g.free && progressionAllows(g,m) && I >= g.minInt && I <= g.maxInt && tracksOf(g.id).length > 0; }
  function pickGroup() {
    if (queuedGroup) { var qg = queuedGroup; queuedGroup = null; return qg; }
    var ok = cfg.groups.filter(eligibleGroup);
    if (cur && ok.indexOf(cur) >= 0) {
      var w = +$("wander").value;
      if (!(ok.length > 1 && Math.random() * 100 < w)) { return cur; }
      ok = ok.filter(function (g) { return g !== cur; });
    }
    if (!ok.length) { return cur || cfg.groups.filter(function (g) { return !g.free && tracksOf(g.id).length; })[0] || null; }
    var tot = ok.reduce(function (s, g) { return s + Math.max(0.01, +g.weight || 1); }, 0), r = Math.random() * tot;
    for (var i = 0; i < ok.length; i++) { r -= Math.max(0.01, +ok[i].weight || 1); if (r <= 0) { return ok[i]; } }
    return ok[0];
  }
  function boundedRate(n, fallback) { n = Number(n); return Number.isFinite(n) && n >= .25 && n <= 4 ? n : fallback; }
  function playbackConfig(t) {
    var p = t.playback || {}, bpm = +p.sourceBpm, bars = +p.sourceBars;
    return {warp:p.warp!==false,pitch:lfoNumber(p.pitch,-24,24,0),mode:p.syncMode==="free"?"free":p.syncMode==="grid"?"grid":"legacy",rate:boundedRate(p.rate,1),reverse:!!p.reverse,follow:p.syncSource === true,sourceBpm:bpm >= 20 && bpm <= 400 ? bpm : 0,sourceBars:bars > 0 && Number.isFinite(bars) ? bars : 0,late:!!p.late,lateMove:Math.max(0,Math.min(999,Number.isFinite(+p.lateMove) && p.lateMove != null ? Math.floor(+p.lateMove) : 20)),lateRate:boundedRate(p.lateRate,.5),lateReverse:!!p.lateReverse};
  }
  var GRID_RATES=[.25,.5,1,2,4];
  function snapRate(v){return GRID_RATES.reduce((best,n)=>Math.abs(Math.log(n/v))<Math.abs(Math.log(best/v))?n:best,1);}
  function playbackSettings(t,m,clock) {
    var p=playbackConfig(t), late=p.late && progressEnabled() && m>=p.lateMove, speed=late?p.lateRate:p.rate;
    var factor=clock?clock.factor||1:1;
    if(p.mode==="free"){factor=1;}
    else if(p.mode==="grid"){speed=snapRate(speed);var source=p.sourceBpm,group=G(t.group)||cur||{};if(!source&&p.sourceBars){var dur=bufs[t.id]?.duration||t._dur;if(dur)source=p.sourceBars*quarterBeats(group)*60/dur;}if(source&&clock?.target)factor=clock.target/source;}
    else if(p.follow&&p.sourceBpm&&clock&&clock.syncTarget){factor=clock.syncTarget/p.sourceBpm;}
    return {rate:Math.max(.0625,Math.min(16,speed*factor)),reverse:late?p.lateReverse:p.reverse,pitch:p.pitch*100,warp:p.warp};
  }
  function audioFor(b,reverse) {
    if (!reverse) { return b; }
    if (reverseCache.has(b)) { return reverseCache.get(b); }
    var copy=ctx.createBuffer(b.numberOfChannels,b.length,b.sampleRate);
    for(var ch=0;ch<b.numberOfChannels;ch++){var from=b.getChannelData(ch),to=copy.getChannelData(ch);for(var i=0;i<from.length;i++){to[i]=from[from.length-1-i];}}
    reverseCache.set(b,copy); return copy;
  }
  function sourcePosition(rec,b,at) { var pos=rec.offset+Math.max(0,at-rec.at)*rec.rate;return rec.loop&&b.duration>0?pos%b.duration:Math.max(0,Math.min(b.duration,pos)); }
  function originalPosition(rec,b,at) { var p=sourcePosition(rec,b,at);return rec.reverse ? b.duration-p : p; }
  /* Per-voice audio-rate modulation. LFO config is optional in legacy projects. */
  var LFO_TYPES = [["sine","Sine"],["triangle","Triangle"],["square","Square"],["sawUp","Rising saw"],["sawDown","Falling saw"],["drift","Smooth random"],["hold","Sample & hold"]];
  function lfoNumber(n,lo,hi,fallback) { return n != null && n !== "" && Number.isFinite(+n) ? Math.max(lo,Math.min(hi,+n)) : fallback; }
  function lfoType(v) { return LFO_TYPES.some(function(x){return x[0]===v;})?v:"sine"; }
  function modulationConfig(t) {
    var m=t.modulation||{};
    return {pitchOn:!!m.pitchOn,pitchType:lfoType(m.pitchType),pitchDepth:lfoNumber(m.pitchDepth,0,100,6),pitchPeriod:lfoNumber(m.pitchPeriod,.25,180,8),
      volumeOn:!!m.volumeOn,volumeType:lfoType(m.volumeType),volumeDepth:lfoNumber(m.volumeDepth,0,50,8),volumePeriod:lfoNumber(m.volumePeriod,.25,180,12),
      randomPhase:m.randomPhase!==false,periodVariance:lfoNumber(m.periodVariance,0,50,0)};
  }
  function lfoShape(type, phase, points) {
    var p=((phase%1)+1)%1, angle=p*2*Math.PI;
    if(type==="triangle"){return 2/Math.PI*Math.asin(Math.sin(angle));}
    if(type==="square"){return p<.5?1:-1;}
    if(type==="sawUp"){return 2*p-1;}
    if(type==="sawDown"){return 1-2*p;}
    if(type==="drift"||type==="hold"){var k=p*points.length,i=Math.floor(k),v=points[i],next=points[(i+1)%points.length];if(type==="hold"){return v;}var mix=(1-Math.cos(Math.PI*(k-i)))/2;return v+(next-v)*mix;}
    return Math.sin(angle);
  }
  function lfoCoefficients(type, phase, points) {
    var N=128,H=32,real=new Float32Array(H+1),imag=new Float32Array(H+1);
    for(var n=0;n<N;n++){var v=lfoShape(type,n/N+phase,points);for(var k=1;k<=H;k++){var a=2*Math.PI*k*n/N;real[k]+=v*Math.cos(a)*2/N;imag[k]+=v*Math.sin(a)*2/N;}}
    return {real:real,imag:imag};
  }
  function attachModulation(t,source,output,at) {
    var m=modulationConfig(t), nodes=[],oscillators=[],active=false, amp=null;
    function lfo(type,period,depth,param){
      if(!param||!depth){return;}
      var phase=m.randomPhase?Math.random():0, points=[];
      if(type==="drift"||type==="hold"){for(var i=0;i<8;i++){points.push(Math.random()*2-1);}}
      var length=Math.max(.1,period*(1+(Math.random()*2-1)*m.periodVariance/100));
      var osc=ctx.createOscillator(),amount=ctx.createGain(),wave=lfoCoefficients(type,phase,points);
      osc.setPeriodicWave(ctx.createPeriodicWave(wave.real,wave.imag));osc.frequency.value=1/length;amount.gain.value=depth;
      osc.connect(amount);amount.connect(param);osc.start(at);oscillators.push(osc);nodes.push(osc,amount);active=true;
    }
    if(m.volumeOn&&m.volumeDepth>0){amp=ctx.createGain();amp.gain.value=1;source.connect(amp);amp.connect(output);nodes.push(amp);lfo(m.volumeType,m.volumePeriod,m.volumeDepth/100,amp.gain);}
    else{source.connect(output);}
    if(m.pitchOn){lfo(m.pitchType,m.pitchPeriod,m.pitchDepth,source.detune);}
    return {active:active,dispose:function(){oscillators.forEach(function(o){try{o.stop();}catch(e){}});nodes.forEach(function(n){try{n.disconnect();}catch(e){}});}};
  }
  function lfoOptions(selected) { return LFO_TYPES.map(function(x){return '<option value="'+x[0]+'"'+(selected===x[0]?" selected":"")+'>'+x[1]+'</option>';}).join(""); }
  function sourceFor(t,buffer,settings){var pb=playbackConfig(t),ed=E.data(t,project),needs= Math.abs(settings.rate-1)>.0001||Math.abs(settings.pitch||0)>.0001||modulationConfig(t).pitchOn||E.active(ed,"pitch")||E.active(ed,"humanize");if(pb.warp&&needs&&warpAvailable){var n=new AudioWorkletNode(ctx,"react-warp",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[Math.min(2,buffer.numberOfChannels)],processorOptions:{channels:Array.from({length:Math.min(2,buffer.numberOfChannels)},(_,i)=>buffer.getChannelData(i)),rate:buffer.sampleRate,loop:!!t.loop},parameterData:{speed:settings.rate,detune:settings.pitch||0}});n.playbackRate=n.parameters.get("speed");n.detune=n.parameters.get("detune");n.loop=!!t.loop;n.start=(at=ctx.currentTime,off=0)=>n.port.postMessage({start:at,offset:off});n.stop=(at=ctx.currentTime)=>n.port.postMessage({stop:at});n.port.onmessage=e=>{if(e.data==="ended"&&n.onended)n.onended()};n._warped=true;return n;}if(pb.warp&&needs&&!warpAvailable&&!warpWarning){warpWarning=true;toast("Warp unavailable in this browser; using normal resampling.");}var n=ctx.createBufferSource();n.buffer=buffer;n.playbackRate.value=settings.rate;n.detune.value=settings.pitch||0;n.loop=!!t.loop;return n;}
  function startTrack(t, at, offset, fadeIn, sourceOffset, preserveFX) {
    var b = bufs[t.id]; if (!b) { return; }
    var settings=playbackSettings(t,move(),activeClock), bu = bus(t,!preserveFX,at), src = sourceFor(t,audioFor(D.granular(ctx,b,D.chain(t,project,"track"),Math.random()),settings.reverse),settings), g = ctx.createGain();
    var modulation=attachModulation(t,src,g,at);if(modulation.active&&!fadeIn){fadeIn=.02;}
    var v = Math.max(0, +t.vol);
    if (fadeIn) { g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + fadeIn); } else { g.gain.setValueAtTime(v, at); }
    var elapsed=Math.max(0,offset||0)*settings.rate;
    if(!t.loop&&sourceOffset==null&&elapsed>=b.duration){modulation.dispose();try{src.disconnect();g.disconnect();}catch(e){}return;}
    var off = sourceOffset == null ? (elapsed%b.duration) : Math.max(0,Math.min(b.duration-1/b.sampleRate,sourceOffset));
    var insert=ctx.createGain(),deviceFx=D.attach(ctx,insert,bu.entry,[]);var envelope=E.apply(ctx,t,project,src,g,insert,at,(src.loop?b.duration:b.duration-off)/settings.rate,{offset:off/b.duration,reverse:settings.reverse,loop:src.loop,pitchBase:settings.pitch,limit:Math.max(0,nextAt-at)});
    src.start(at, off);
    var rec = { src: src, g: g, at:at,offset:off,rate:settings.rate,pitch:settings.pitch,warp:settings.warp,reverse:settings.reverse,loop:src.loop };
    src.onended = function () { setTimeout(function(){deviceFx.dispose()},5500);envelope.dispose(); modulation.dispose();try{src.disconnect();g.disconnect();}catch(e){} if (live[t.id] === rec) { delete live[t.id]; paintState(); } };
    live[t.id] = rec;
  }
  function stopTrack(id, at, fade) {
    var rec = live[id]; if (!rec) { return; }
    try { rec.g.gain.cancelScheduledValues(at); rec.g.gain.setValueAtTime(rec.g.gain.value, at); rec.g.gain.linearRampToValueAtTime(0, at + fade); rec.src.stop(at + fade + 0.05); } catch (e) {}
    delete live[id];
  }
  var pendingRates=new Set(),lastRateBar=-1;
  function changeVoice(t,at,align){var b=bufs[t.id],r=live[t.id];if(!b||!r)return;var setting=playbackSettings(t,move(),activeClock);if(Math.abs(setting.rate-r.rate)<.00001&&setting.reverse===r.reverse&&setting.pitch===r.pitch&&setting.warp===r.warp)return;var pos=originalPosition(r,b,at),off=setting.reverse?b.duration-pos:pos;if(align&&t.group!=="free"){var phase=Math.max(0,at-loopStart)*setting.rate;off=phase%b.duration;if(!t.loop&&phase>=b.duration){stopTrack(t.id,at,.05);return;}}stopTrack(t.id,at,.05);startTrack(t,at,0,.05,off,true);}
  function requestRateChange(t){if(playing&&live[t.id]){if(playbackConfig(t).mode==="free"&&!paused&&ctx&&live[t.id].at<=ctx.currentTime){changeVoice(t,ctx.currentTime+.025,false);pendingRates.delete(t.id);}else pendingRates.add(t.id);}if(pv&&pv.id===t.id){toast("Preview changes apply on its next launch.");}}
  function setLaneRate(t,mode,rate){var p=t.playback||(t.playback={});p.syncMode=mode;p.syncSource=mode!=="free";p.rate=mode==="grid"?snapRate(boundedRate(rate,1)):boundedRate(rate,1);changed();requestRateChange(t);if(sel.kind==="track"&&sel.id===t.id&&$("tRate")){ $("tRate").value=p.rate;if($("tFollow"))$("tFollow").checked=mode!=="free";if($("tSyncMode"))$("tSyncMode").value=mode;$("tRate").dispatchEvent(new Event("input",{bubbles:true}));}return p.rate;}
  function syncTransforms(at) {
    Object.keys(live).forEach(function(id){
      var t=byId(id),b=bufs[id],r=live[id];if(!t||!b||!r||!eligibleTrack(t)||pendingRates.has(id)){return;}
      var setting=playbackSettings(t,move(),activeClock); if (Math.abs(setting.rate-r.rate)<.00001 && setting.reverse===r.reverse&&setting.pitch===r.pitch&&setting.warp===r.warp){return;}
      var pos=originalPosition(r,b,at),offset=setting.reverse?b.duration-pos:pos;
      if (sourcePosition(r,b,at)>=b.duration) { return; }
      stopTrack(id,at,.10);startTrack(t,at,0,.10,offset,true);
      logLine("<b>"+esc(t.name)+"</b> → "+(Math.round(setting.rate*100)/100)+"×"+(setting.reverse?" reverse":"")+" (move "+move()+").");
    });
  }
  /* Effects: each loop, every effect that's on rolls its chance. A hit picks a
     wet amount up to its max and glides there over its fade-in time. */
  function rollFx(t, at) {
    var bu = bus(t), out = [];
    Object.keys(FX_KINDS).forEach(function (k) {
      var f = t.fx && t.fx[k]; if (!f) { return; }
      var target = 0;
      if (f.on && Math.random() * 100 < f.chance) { target = (f.max / 100) * (0.5 + Math.random() * 0.5); out.push(FX_KINDS[k] + " " + Math.round(target * 100) + "%"); }
      var ramp = Math.max(0.05, +f.ramp);
      if (k === "reverb") { glide(bu.rev.gain, target * 1.4, at, ramp); }
      if (k === "delay") { glide(bu.del.gain, target * 0.9, at, ramp); }
      if (k === "filter") { glide(bu.filter.frequency, 20000 * Math.pow(0.02, target), at, ramp); }
      bu.wet[k] = { from: bu.wet[k] ? bu.wet[k].to : 0, to: target, at: at, ramp: ramp };
    });
    glide(bu.dry.gain, out.length ? 0.85 : 1, at, 2);
    return out;
  }
  function glide(p, v, at, sec) { try { p.cancelScheduledValues(at); p.setValueAtTime(p.value, at); p.linearRampToValueAtTime(v, at + sec); } catch (e) {} }

  /* The loop line: pick the group, then roll every track. */
  function entryChance(t,phase) { return t.chance * E.value(E.data(t,project),"entry",phase)/100; }
  var ENTRY_INTERVALS=[["immediate","Immediate"],["1","1 bar"],["2","2 bars"],["4","4 bars"],["8","8 bars"],["16","16 bars"],["32","32 bars"],["group","Group grid"],["loop","Full loop"],["sections","Auto sections"],["markers","Custom markers"]];
  var CHANCE_INTERVALS=[["loop","Full loop"],["1","1 bar"],["2","2 bars"],["4","4 bars"],["8","8 bars"],["16","16 bars"],["32","32 bars"]];
  function entryInterval(t){return ENTRY_INTERVALS.some(x=>x[0]===String(t.entryInterval))?String(t.entryInterval):"1";}
  function probabilityInterval(t){return CHANCE_INTERVALS.some(x=>x[0]===String(t.probabilityInterval))?String(t.probabilityInterval):"loop";}
  function sourceBarAt(t,bar){var p=playbackConfig(t),dur=bufs[t.id]?.duration||t._dur;if(!p.sourceBars||!dur||!cur||!loopLen)return bar;var rate=playbackSettings(t,move(),activeClock).rate,phase=(bar*qLenOf(cur).bar*rate/dur*p.sourceBars)%p.sourceBars;return Math.abs(phase-p.sourceBars)<.025?0:phase;}
  function entrySafe(t,bar){var v=entryInterval(t);if(v==="immediate")return true;if(bar<0)return false;if(v==="loop")return bar===0;if(v==="group")return bar%(activeClock?.quant||+cur?.quant||1)===0;var source=sourceBarAt(t,bar),nearest=Math.round(source);if(Math.abs(source-nearest)>.025)return false;if(v==="markers")return (t.entryMarkers||[]).includes(nearest+1);var n=v==="sections"?+t.sectionBars||Infinity:+v;return Number.isFinite(n)?nearest%n===0:nearest===0;}
  function chanceDue(t,bar){var interval=probabilityInterval(t);return bar>=0&&(interval==="loop"?bar===0:bar%+interval===0);}
  var pendingHits={},lastChanceBar={};
  function intervalOptions(options,value){return options.map(x=>'<option value="'+x[0]+'" '+(x[0]===value?"selected":"")+'>'+x[1]+'</option>').join("");}
  function clearEntry(t){delete pendingHits[t.id];delete lastChanceBar[t.id];}
  function entryOffset(t,at){var off=Math.max(0,at-loopStart),b=bufs[t.id],v=entryInterval(t),p=playbackConfig(t),rate=playbackSettings(t,move(),activeClock).rate;if(t.group==="free"&&!p.sourceBars)return 0;if(b&&p.sourceBars&&!["immediate","group","loop"].includes(v)){var pos=(off*rate)%b.duration,bar=pos/b.duration*p.sourceBars,rounded=Math.round(bar);if(Math.abs(bar-rounded)<.025)pos=(rounded%p.sourceBars)/p.sourceBars*b.duration;return pos/rate;}if(b&&!t.loop&&off*rate>=b.duration)off=0;return off;}
  var advancedLoop=null;
  function planLoop(at,early) {
    if(!early&&cur&&cfg.progression.mode==="cycle"&&advancedLoop!==loopStart){advancedLoop=loopStart;setMove(state.move+1);}
    var g = pickGroup();
    if (!g) { logLine("No group has sounds yet. Add some to start."); nextAt = at + 2; return; }
    var need = tracksOf(g.id).concat(tracksOf("free"));
    var unloaded = need.filter(function (t) { return !bufs[t.id] && sourceOf(t) !== "Missing"; });
    if (unloaded.length) {
      if(g!==cur)queuedGroup=g;
      Promise.all(unloaded.map(load));
      if (!cur || tracksOf(cur.id).some(function (t) { return !bufs[t.id] && sourceOf(t) !== "Missing"; })) { nextAt = at + 0.5; return; }
      g = cur;
    }
    var switched = g !== cur;
    if (switched) {
      Object.keys(live).forEach(function (id) { var t = byId(id); if (!t || t.group !== "free") { stopTrack(id, at, 0.03); } });
      var old = cur; if (old) { setTimeout(function () { tracksOf(old.id).forEach(function (t) { if (!live[t.id] && cur !== old) { delete bufs[t.id]; } }); }, Math.max(0, at - ctx.currentTime + 2) * 1000); }
    }
    refreshMaster(true,at);ensureReturns(true,at); cur = g; var baseLen = groupLen(g) || 30; activeClock = clockFor(g,baseLen,tempoDelta());
    loopLen = baseLen / activeClock.factor; loopStart = at; nextAt = at + loopLen; lastQ = 0;lastRateBar=-1;appliedMove=move();pendingRates.clear();var priorHits=switched?{}:pendingHits;pendingHits={};lastChanceBar={};
    var on = [], off = [];
    tracksOf(g.id).forEach(function (t) {
      var roll = chanceRoll(), forced = !!queued[t.id], ok=eligibleTrack(t), safe=entrySafe(t,0), accepted=forced||(ok&&(priorHits[t.id]||roll<entryChance(t,0))),hit=safe&&accepted;
      if(ok||forced)lastChanceBar[t.id]=0;
      if(!safe&&accepted&&!forced)pendingHits[t.id]=true;
      wasIn[t.id]=ok;if(safe)delete queued[t.id];
      if(!safe&&live[t.id]&&ok&&t.loop){bus(t,true,at);return;}
      var previous=live[t.id],sample=bufs[t.id],keep=false;
      if(previous&&hit&&sample&&t.loop&&previous.loop&&!switched){
        var timing=playbackSettings(t,move(),activeClock),phase=sourcePosition(previous,sample,at),mod=modulationConfig(t),ed=E.data(t,project);
        // Only retain an aligned repeating voice when it has no per-launch modulation or envelope to reset.
        keep=Math.min(phase,sample.duration-phase)<.003&&Math.abs(timing.rate-previous.rate)<.00001&&timing.reverse===previous.reverse&&timing.pitch===previous.pitch&&timing.warp===previous.warp&&(timing.warp||!timing.pitch)&&!mod.pitchOn&&!mod.volumeOn&&!Object.keys(ed).some(k=>k!=="entry"&&E.active(ed,k))&&!D.chain(t,project,"track").some(d=>d.type==="grain"&&d.on);
      }
      if(previous&&!keep)stopTrack(t.id,at,.025);
      if (hit && sample) { if(keep)bus(t,true,at);else startTrack(t, at, 0, previous&&previous.loop ? .025 : .005); var fx = rollFx(t, at); on.push(esc(t.name) + (forced ? " (queued)" : entryChance(t,0) < 100 ? " (" + rollLabel(roll) + "&lt;" + Math.round(entryChance(t,0)*100)/100 + ")" : "") + (fx.length ? " +" + fx.join(", ") : "")); }
      else if (eligibleTrack(t)) { off.push(esc(t.name) + " (" + rollLabel(roll) + "&ge;" + Math.round(entryChance(t,0)*100)/100 + ")"); }
    });
    tracksOf("free").forEach(function (t) {
      var roll=chanceRoll(),fq=!!queued[t.id],ok=eligibleTrack(t),safe=entrySafe(t,0),accepted=fq||(ok&&(priorHits[t.id]||roll<entryChance(t,0)));wasIn[t.id]=ok;if(ok||fq)lastChanceBar[t.id]=0;if(safe)delete queued[t.id];else if(accepted&&!fq)pendingHits[t.id]=true;
      if (safe&&accepted && !live[t.id] && bufs[t.id]) { startTrack(t, at, 0, 0); rollFx(t, at); on.push("&#9733; " + esc(t.name) + (fq ? " (queued)" : "")); }
    });
    syncTransforms(at);
    logLine((switched ? "Switched to " : "Loop: ") + "<b>" + esc(g.name) + "</b>, move " + move() + ", intensity " + intensity() +
      (on.length ? "<br>In: " + on.join(", ") : "") + (off.length ? "<br>Sat out: " + off.join(", ") : ""));
    paintAll();
  }
  /* Between loop lines: at each entry point, tracks that just became allowed
     roll and come in on the beat; tracks no longer allowed fade out. */
  // Move changes are evaluated on the next musical bar, independently of the
  // longer group entry grid. A chance is rolled once when a layer becomes eligible.
  function quantPoint(at,progressOnly,immediateOnly) {
    var g=cur;if(!g)return;
    if(!progressOnly&&!immediateOnly&&g.sectionGrid&&queuedGroup&&queuedGroup!==g&&cfg.repeatScore!==false){var need=tracksOf(queuedGroup.id).filter(t=>sourceOf(t)!=="Missing");if(need.length&&need.every(t=>bufs[t.id])){planLoop(at,true);return;}}
    var bar=immediateOnly?-1:Math.max(0,Math.round((at-loopStart)/qLenOf(g).bar)),dirty=false;
    tracksOf(g.id).concat(tracksOf("free")).forEach(t=>{
      if(immediateOnly&&entryInterval(t)!=="immediate")return;
      var ok=eligibleTrack(t),safe=entrySafe(t,bar),forced=!!queued[t.id],newly=!wasIn[t.id],phase=Math.max(0,Math.min(1,(at-loopStart)/loopLen));
      if(!ok&&!forced){if(live[t.id]){stopTrack(t.id,at,.45);logLine("<b>"+esc(t.name)+"</b> fades out.");dirty=true;}wasIn[t.id]=false;clearEntry(t);return;}
      if(!bufs[t.id]){if(sourceOf(t)!=="Missing")load(t);return;}
      if(live[t.id]){wasIn[t.id]=ok;delete pendingHits[t.id];if(forced&&safe){delete queued[t.id];dirty=true;}return;}
      // New eligibility gets one trial at the first safe entry. Repeated
      // probability trials use their own grid, and a successful trial waits
      // for the next permitted entry point.
      var due=!immediateOnly&&chanceDue(t,bar)&&lastChanceBar[t.id]!==bar;
      if(!forced&&!pendingHits[t.id]&&((newly&&safe)||due)){
        lastChanceBar[t.id]=bar;wasIn[t.id]=ok;if(chanceRoll()<entryChance(t,phase))pendingHits[t.id]=true;
      }
      if(safe&&(forced||pendingHits[t.id])){
        delete queued[t.id];delete pendingHits[t.id];wasIn[t.id]=ok;
        startTrack(t,at,entryOffset(t,at),.08);
        if(live[t.id]){rollFx(t,at);logLine("<b>"+esc(t.name)+"</b> enters ("+esc(progressLabel())+" "+move()+").");dirty=true;}
      }
    });
    if(!immediateOnly){syncTransforms(at);if(appliedMove!==move())dirty=true;appliedMove=move();}
    if(dirty)paintAll();
  }
  function qLenOf(g) { var barLen = loopLen / Math.max(1, activeClock?.bars||+g.bars||1); return { bar: barLen, q: barLen * Math.max(1, activeClock?.quant||+g.quant||1) }; }
  function sched() {
    if (!playing || !ctx || paused) { return; }
    var now = ctx.currentTime;
    if (state.auto && Date.now() >= state.autoAt) { setMove(state.move + 1); state.autoAt = Date.now() + state.autoSec * 1000; }
    scheduleClick(now);if (now >= nextAt - 6) { cfg.groups.filter(eligibleGroup).forEach(function (g) { tracksOf(g.id).forEach(function (t) { if (!bufs[t.id] && sourceOf(t) !== "Missing") { load(t); } }); }); }
    if(cur&&cfg.repeatScore===false){if(now>=nextAt){stop();return;}}else if (now >= nextAt - (loopLen > 0 ? Math.min(.35, Math.max(0.10, loopLen * 0.15)) : 0.1)) { planLoop(Math.max(nextAt, now + 0.1)); }
    if (cur && loopLen) {
      if(now>=loopStart)quantPoint(now+.035,true,true);
      var L = qLenOf(cur), qi = Math.floor((now + 0.3 - loopStart) / L.q);
      var bi=Math.floor((now+.22-loopStart)/L.bar),boundary=loopStart+bi*L.bar;
      if(bi>lastRateBar&&boundary>=now&&boundary<nextAt-.04){lastRateBar=bi;pendingRates.forEach(function(id){var t=byId(id);if(t&&live[id])changeVoice(t,boundary,playbackConfig(t).mode==="grid");pendingRates.delete(id);});
        var regular=qi>lastQ&&Math.abs(loopStart+qi*L.q-boundary)<.001;
        if(!regular)quantPoint(boundary,true);
      }
      if (qi > lastQ && loopStart + qi * L.q < nextAt - 0.2) { lastQ = qi; quantPoint(loopStart + qi * L.q); }
    }
  }
  var clickVoices=new Set();
  function stopClicks(){clickVoices.forEach(o=>{try{o.stop()}catch(e){}});clickVoices.clear();}
  function scheduleClick(now){if(!cfg.metronome||!cur||!activeClock||!loopLen)return;var m=String(activeClock.signature).match(/^(\d+)\s*\/\s*(\d+)$/),beats=Math.max(1,Math.min(32,m?+m[1]:4)),step=qLenOf(cur).bar/beats,index=Math.max(0,Math.floor((now-loopStart)/step)),end=Math.ceil((now+.16-loopStart)/step);for(var i=Math.max(index,(activeClock.clickIndex??-1)+1);i<=end;i++){var at=loopStart+i*step;if(at>now+.16||at>=nextAt-.001)break;if(at<now-.02)continue;var o=ctx.createOscillator(),a=ctx.createGain();o.type="sine";o.frequency.value=i%beats===0?1250:830;a.gain.setValueAtTime(.0001,Math.max(now,at));a.gain.exponentialRampToValueAtTime(.035,Math.max(now,at)+.004);a.gain.exponentialRampToValueAtTime(.0001,Math.max(now,at)+.035);o.connect(a);a.connect(ctx.destination);o.start(Math.max(now,at));o.stop(Math.max(now,at)+.04);clickVoices.add(o);o.onended=function(){clickVoices.delete(this);};activeClock.clickIndex=i;}}
  setInterval(sched, 100);

  var unlock = null;
  function iosUnlock() {
    try {
      if (!unlock) {
        var n = 800, buf = new Uint8Array(44 + n), dv = new DataView(buf.buffer);
        [82, 73, 70, 70].forEach(function (c, i) { buf[i] = c; }); dv.setUint32(4, 36 + n, true);
        [87, 65, 86, 69, 102, 109, 116, 32].forEach(function (c, i) { buf[8 + i] = c; });
        dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true);
        [100, 97, 116, 97].forEach(function (c, i) { buf[36 + i] = c; }); dv.setUint32(40, n, true);
        for (var i = 0; i < n; i++) { buf[44 + i] = 128; }
        unlock = document.createElement("audio"); unlock.src = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
        unlock.loop = true; unlock.setAttribute("playsinline", ""); unlock.volume = 0.01;
      }
      var pr = unlock.play(); if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }
  var paused=false,pauseAt=0;
  async function toggleTransport(){if(paused&&ctx){state.autoAt+=Date.now()-pauseAt;await ctx.resume();paused=false;setPlayUI(true);setStatus(pv?"Preview · "+(byId(pv.id)||{}).name:"Playing");return;}if((playing||pv)&&ctx){paused=true;pauseAt=Date.now();await ctx.suspend();setPlayUI(false);setStatus("Paused");return;}play();}
  function play() {
    stopPreview();
    if (folder.needsPermission) { reconnectFolder(); }
    iosUnlock(); ensureCtx(); if (ctx.state === "suspended") { ctx.resume(); }
    var first = queuedGroup || pickGroup();
    if (!first) { toast("Add sounds to a group first"); return; }
    var generation=++playGeneration; advancedLoop=null; playing = true; cur = null; loopLen=0; nextAt = Infinity; state.autoAt = Date.now() + state.autoSec * 1000;
    setPlayUI(true);
    var list = tracksOf(first.id).concat(tracksOf("free")).filter(function (t) { return sourceOf(t) !== "Missing"; }), done = 0;
    setStatus("Loading " + first.name + " 0/" + list.length);
    Promise.all(list.map(function (t) { return load(t).then(function (b) { done++; if(generation===playGeneration&&playing)setStatus("Loading " + first.name + " " + done + "/" + list.length); return b; }); })).then(async function (res) {await warpReady;
      if (!playing || generation!==playGeneration) { return; }
      var bad = res.filter(function (b) { return !b; }).length;
      if (!queuedGroup) { queuedGroup = first; }
      nextAt = ctx.currentTime + 0.2;
      setStatus((bad ? bad + " sound" + (bad > 1 ? "s" : "") + " didn't load. " : "") + (ctx.state !== "running" ? "Audio is blocked: tap stop, then play." : "Playing"));
    });
    requestAnimationFrame(tick);
  }
  function stop() {
    ++playGeneration; playing = false;stopClicks();pendingRates.clear(); if(paused&&ctx){paused=false;ctx.resume();}stopPreview();
    if (ctx) { Object.keys(live).forEach(function (id) { stopTrack(id, ctx.currentTime, 0.4); }); }
    cur = null; activeClock = null; queued = {}; pendingHits={};lastChanceBar={}; queuedGroup = null; setPlayUI(false); setStatus("Stopped"); paintAll();
  }
  function queueTrack(t) {
    if (queued[t.id]) { delete queued[t.id]; logLine("Unqueued <b>" + esc(t.name) + "</b>."); paintAll(); return; }
    queued[t.id] = true;
    if (t.group !== "free" && (!cur || t.group !== cur.id)) { queuedGroup = G(t.group); if (ctx) { tracksOf(t.group).forEach(function (x) { if (!bufs[x.id] && sourceOf(x) !== "Missing") { load(x); } }); } }
    else if (ctx && !bufs[t.id]) { load(t); }
    logLine("Queued <b>" + esc(t.name) + "</b>" + (queuedGroup && t.group === queuedGroup.id ? ", switching to " + esc(queuedGroup.name) + " at the loop line" : "") + ".");
    paintAll();
  }
  function queueGroup(g) {
    if (queuedGroup === g) { queuedGroup = null; logLine("Unqueued <b>" + esc(g.name) + "</b>."); paintAll(); return; }
    queuedGroup = g; if (ctx) { tracksOf(g.id).forEach(function (x) { if (!bufs[x.id] && sourceOf(x) !== "Missing") { load(x); } }); }
    logLine("Queued <b>" + esc(g.name) + "</b> for the next loop line."); paintAll();
  }
  function untilNext(t) {
    if (!playing || !cur || !ctx) { return null; }
    var now = ctx.currentTime;
    if(t&&(t.group===cur.id||t.group==="free")){
      if(entryInterval(t)==="immediate")return 0;
      var L=qLenOf(cur),bars=Math.max(1,activeClock?.bars||+cur.bars||1),start=Math.max(0,Math.floor((now-loopStart)/L.bar)+1);
      for(var n=start;n<bars;n++)if(entrySafe(t,n))return Math.max(0,loopStart+n*L.bar-now);
      for(var n=0;n<bars;n++)if(entrySafe(t,n))return Math.max(0,nextAt+n*L.bar-now);
      return null;
    }
    if(!t&&cur.sectionGrid&&queuedGroup){var L=qLenOf(cur),nq=loopStart+(Math.floor((now-loopStart)/L.q)+1)*L.q;return Math.max(0,Math.min(nq,nextAt)-now);}
    return Math.max(0, nextAt - now);
  }

  /* ---------- Console ---------- */
  var sel = { kind: "group", id: (cfg.groups[0] || {}).id };
  function setMove(n) { state.move = Math.max(0, Math.min(999, Math.floor(+n||0))); $("move").value = state.move; }
  setMove(0);
  $("moveUp").onclick = function () { setMove(state.move + 1); state.autoAt = Date.now() + state.autoSec * 1000; paintAll(); };
  $("moveDn").onclick = function () { setMove(state.move - 1); paintAll(); };
  $("move").onchange=function(){setMove(this.value);this.value=state.move;paintAll();};$("move").onkeydown=function(e){if(e.key==="Enter"){this.blur();}};
  function paintProgress(){var p=cfg.progression;$("progressLabel").textContent=progressLabel();$("autoAdv").value=p.mode||"manual";state.auto=p.mode==="timed";state.autoSec=Math.max(3,Math.min(120,+p.seconds||20));$("autoSec").value=state.autoSec;$("autoSec").hidden=!state.auto;$("autoUnit").hidden=!state.auto;$("moveUp").disabled=$("moveDn").disabled=!progressEnabled();$("move").disabled=!progressEnabled();$("move").style.opacity=progressEnabled()?1:.35;state.autoAt=Date.now()+state.autoSec*1000;}
  $("autoAdv").onchange = function () { cfg.progression.mode=this.value;paintProgress();changed();renderMain();if(sel.kind==="track")openTrack(byId(sel.id));else if(sel.kind==="group")openGroup(G(sel.group)); };
  $("progressSettings").onclick=function(){ask("Name your progression control",progressLabel(),"Rename").then(function(n){if(!n)return;cfg.progression.label=n.slice(0,24);changed();paintProgress();renderMain();if(sel.kind==="track")openTrack(byId(sel.id));else if(sel.kind==="group")openGroup(G(sel.group));});};
  $("autoSec").onchange = function () { state.autoSec = Math.max(3, Math.min(120, +this.value || 20)); this.value = state.autoSec;cfg.progression.seconds=state.autoSec;changed(); };
  function intWord(v) { return v < 30 ? "Calm" : v < 55 ? "Tense" : v < 80 ? "Intense" : "All-out"; }
  function paintGauge() {
    var v = intensity();
    $("gaugeVal").setAttribute("stroke-dasharray", v + " 100");
    var a = Math.PI * (1 - v / 100), c = Math.cos(a), sn = Math.sin(a);
    $("needle").setAttribute("x1", (85 + c * 52).toFixed(1)); $("needle").setAttribute("y1", (85 - sn * 52).toFixed(1));
    $("needle").setAttribute("x2", (85 + c * 80).toFixed(1)); $("needle").setAttribute("y2", (85 - sn * 80).toFixed(1));
    $("intNum").textContent = v; $("intWord").textContent = intWord(v);
  }
  $("intensity").oninput = function () { paintGauge(); paintAll(); };
  paintGauge();
  $("master").oninput=function(){syncGainFader(this);$("masterOut").textContent=mixerDb(this.value/100);cfg.masterLevel=+this.value;if($("masterLaneGain"))$("masterLaneGain").value=this.value;if(masterFader)masterFader.gain.setTargetAtTime(this.value/100,ctx.currentTime,.05);changed();};
  $("masterClip").onclick=function(){if(masterMeter)masterMeter.clip=false;paintAudioMeters();};
  $("scoreStop").onclick=stop;
  $("masterFxTop").onclick=$("masterFx").onclick=openMaster; $("masterFx").closest(".master-strip").onclick=function(e){if(!e.target.closest("button,input,select,textarea"))openMaster();};
  setInterval(function(){paintAudioMeters();if(!ctx||ctx.state!=="running"||!playing||!loopLen)return;var phase=Math.max(0,Math.min(1,(ctx.currentTime-loopStart)/loopLen));if(masterFXGraph)masterFXGraph.automate(phase);Object.values(returnBuses).forEach(b=>b.graph?.automate(phase));Object.keys(live).forEach(id=>buses[id]?.deviceFx?.automate(phase));},50);
  $("wander").oninput = function () { $("wanderOut").textContent = this.value + "%"; };
  $("tempoDelta").onchange=function(){var v=+this.value;cfg.masterBpm=this.value!==""&&Number.isFinite(v)?Math.max(20,Math.min(400,v)):null;cfg.tempoDelta=0;this.value=cfg.masterBpm||"";changed();if(!playing){$("nowMeta").textContent=cfg.masterBpm?cfg.masterBpm+" BPM (target)":tempoText(G(sel.group),0);}else{logLine("Master tempo applies at the next loop.");}renderMain();};
  var tapTimes=[];
  $("tapTempo").onclick=function(){var now=performance.now();if(tapTimes.length&&now-tapTimes[tapTimes.length-1]>2500)tapTimes=[];tapTimes.push(now);if(tapTimes.length>5)tapTimes.shift();if(tapTimes.length>1){var bpm=60000*(tapTimes.length-1)/(tapTimes[tapTimes.length-1]-tapTimes[0]);$("tempoDelta").value=Math.round(Math.max(20,Math.min(400,bpm))*10)/10;$("tempoDelta").onchange();}};
  function paintTiming(){var g=G(sel.group),s=$("topSignature"),q=$("topQuant");s.disabled=q.disabled=!g||g.free;if(g&&!g.free){var sig=g.sig||"4/4";if(!Array.from(s.options).some(o=>o.value===sig))s.add(new Option(sig,sig));s.value=sig;var n=String(g.quant||1);if(!Array.from(q.options).some(o=>o.value===n))q.add(new Option(n+" bars",n));q.value=n;}var on=!!cfg.metronome;$("metroToggle").classList.toggle("on",on);$("metroToggle").setAttribute("aria-pressed",String(on));}
  $("metroToggle").onclick=function(){cfg.metronome=!cfg.metronome;if(!cfg.metronome)stopClicks();changed();paintTiming();};
  function timingEdit(key,v){var g=G(sel.group);if(!g||g.free)return;if(playing&&g===cur){toast("Stop playback before editing the group grid.");paintTiming();return;}g[key]=v;changed();renderMain();paintTiming();if(sel.kind==="group")openGroup(g);}
  $("topSignature").onchange=function(){timingEdit("sig",this.value);};$("topQuant").onchange=function(){timingEdit("quant",+this.value);};
  $("play").onclick = toggleTransport;
  window.ReactPerformance.bind({getAudio:()=>{ensureCtx();return {ctx:ctx,output:analyser}},projectName:()=>project.name,notify:toast,isPlaying:()=>playing||!!pv,start:()=>play()});

  function paintLoop(){var on=cfg.repeatScore!==false,btn=$("scoreLoop");btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",String(on));btn.title=on?"Loop score: continue adaptive playback":"Loop score: stop after current group cycle";}
  $("scoreLoop").onclick=function(){cfg.repeatScore=cfg.repeatScore===false;changed();paintLoop();};
  function setPlayUI(on) {
    $("play").classList.toggle("on",on);$("play").setAttribute("aria-pressed",String(on));
  }
  function setStatus(s) { $("status").textContent = s; }
  var logCount = 0;
  function logLine(h) {
    var d = document.createElement("div"), t = new Date();
    d.innerHTML = '<span class="mono">' + t.toTimeString().slice(0, 8) + "</span>  " + h;
    $("log").prepend(d); while ($("log").children.length > 120) { $("log").lastChild.remove(); }
    $("logLast").innerHTML = h.split("<br>")[0]; logCount++;
  }
  $("logBtn").onclick = function () { var o = $("logBox").classList.toggle("open"); $("logTog").textContent = o ? "Hide" : "Show"; };

  /* Spectrum + per-frame updates */
  var spec = $("spectrum"), sctx = spec.getContext("2d"), freq = null;
  function drawSpectrum() {
    var w = spec.clientWidth, h = spec.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (spec.width !== Math.round(w * dpr) || spec.height !== Math.round(h * dpr)) { spec.width = Math.round(w * dpr); spec.height = Math.round(h * dpr); }
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0); sctx.clearRect(0, 0, w, h);
    var n = Math.floor(w / 5);
    if (!freq && analyser) { freq = new Uint8Array(analyser.frequencyBinCount); }
    if (analyser && playing) { analyser.getByteFrequencyData(freq); }
    sctx.fillStyle = "#ff8347";
    for (var i = 0; i < n; i++) {
      var v = 0;
      if (freq && playing) { var lo = Math.floor(Math.pow(i / n, 2) * freq.length * 0.7), hi = Math.max(lo + 1, Math.floor(Math.pow((i + 1) / n, 2) * freq.length * 0.7)); for (var j = lo; j < hi; j++) { v = Math.max(v, freq[j]); } v /= 255; }
      var bh = Math.max(1, Math.pow(v, 1.6) * h);
      sctx.globalAlpha = 0.18 + v * 0.55; sctx.fillRect(i * 5, h - bh, 2, bh);
    }
    sctx.globalAlpha = 1;
  }
  function fmt(s) { return s == null ? "" : s < 10 ? s.toFixed(1) + "s" : Math.round(s) + "s"; }
  function tick() {
    drawSpectrum();
    if (playing && ctx && cur && loopLen) {
      var now = ctx.currentTime, L = qLenOf(cur), p = Math.min(1, Math.max(0, (now - loopStart) / loopLen));
      $("loopFill").style.width = (p * 100) + "%";
      $("ringProg").setAttribute("stroke-dasharray", (p * 100).toFixed(2) + " 100");
      $("nowMeta").textContent = "Bar " + Math.max(1, Math.min(activeClock?.bars||+cur.bars, Math.floor((now - loopStart) / L.bar) + 1)) + " of " + (activeClock?.bars||cur.bars) + (cur.sig ? "  " + cur.sig : "") + "  ·  " + tempoText(cur, loopLen);
      paintUpcoming(now); drawPlayheads(now); paintMeters(now);
    }
    if (playing) { requestAnimationFrame(tick); } else { drawSpectrum(); }
  }
  function paintUpcoming(now) {
    var h = [];
    if (queuedGroup) { h.push('<span class="up q">' + esc(queuedGroup.name) + ' <span class="t">' + fmt(untilNext(null)) + "</span></span>"); }
    Object.keys({...pendingHits,...queued}).forEach(function (id) { var t = byId(id); if (t) { h.push('<span class="up q">' + esc(t.name) + ' <span class="t">' + fmt(untilNext(t)) + "</span></span>"); } });
    if(appliedMove!==move()&&cur&&activeClock&&loopLen){var bar=qLenOf(cur).bar,next=loopStart+(Math.floor((now-loopStart)/bar)+1)*bar;h.push('<span class="up q">'+esc(progressLabel())+' '+move()+' · rules update <span class="t">'+fmt(Math.max(0,Math.min(next,nextAt)-now))+'</span></span>');}
    h.push('<span class="up">Loop line <span class="t">' + fmt(Math.max(0, nextAt - now)) + "</span></span>");
    if (state.auto) { h.push('<span class="up">Move ' + (state.move + 1) + ' <span class="t">' + fmt(Math.max(0, (state.autoAt - Date.now()) / 1000)) + "</span></span>"); }
    var s = h.join(""); if ($("upcoming")._s !== s) { $("upcoming").innerHTML = s; $("upcoming")._s = s; }
  }

  /* ---------- Waveforms ---------- */
  var waveCache = {};
  /* Automatic colors are assigned once per track and survive reordering and saving. */
  var TRACK_COLORS = ["#73e9ff","#ff8cc6","#b3f577","#c4a2ff","#ffbd75","#70e8ca","#f9ee78","#83abff","#ff8c89","#e7a7ff","#7be4a2","#ffcf9d","#b3b5ff","#ffabd9","#9eeff0","#d7f58a","#ff9d76","#7ad4ff","#d0a8ed","#fce0a4","#89f2bb","#f7a9a3","#a3c5ff","#e8ef8c"];
  function pastelHex(h, sat, light) {
    var c = (1 - Math.abs(2 * light - 1)) * sat, hp = h / 60, x = c * (1 - Math.abs(hp % 2 - 1)), m = light - c / 2;
    var rgb = hp < 1 ? [c,x,0] : hp < 2 ? [x,c,0] : hp < 3 ? [0,c,x] : hp < 4 ? [0,x,c] : hp < 5 ? [x,0,c] : [c,0,x];
    return "#" + rgb.map(function (v) { return Math.round((v + m) * 255).toString(16).padStart(2,"0"); }).join("");
  }
  function colorDistance(a,b){if(!/^#[0-9a-f]{6}$/i.test(a||"")||!/^#[0-9a-f]{6}$/i.test(b||""))return Infinity;return Math.hypot(...[1,3,5].map(function(i){return parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)}));}
  function ensureTrackColors(){
    var used=new Set(),generated=0,prev={};
    if(!cfg.paletteV2){cfg.tracks.forEach(function(t){if(!t.color)delete t.autoColor;});cfg.paletteV2=true;}
    cfg.tracks.forEach(function(t){if(t.autoColor)used.add(t.autoColor.toLowerCase());if(t.color)used.add(t.color.toLowerCase());});
    cfg.tracks.forEach(function(t){
      if(!t.autoColor){var choices=TRACK_COLORS.filter(function(c){return !used.has(c)}),color=choices.find(function(c){return colorDistance(c,prev[t.group])>=105;})||choices[0];
        if(!color){do{var n=generated++;color=pastelHex((n*137.508+36)%360,.8+(n%3)*.08,.69+(n%4)*.035);}while(used.has(color)||colorDistance(color,prev[t.group])<75);}
        t.autoColor=color;used.add(color);}
      prev[t.group]=t.color||t.autoColor;
    });
  }
  function tcolor(t) { if (!t.autoColor) { ensureTrackColors(); } return t.color || t.autoColor || "#8ce9ff"; }
  function laneCanvas(id) { return document.querySelector('.lane[data-t="' + id + '"] canvas.scope'); }
  function buildWave(t, cv) {
    var w = cv.clientWidth || 600, h = cv.clientHeight || 30, dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.round(w * dpr), H = Math.round(h * dpr), pk = peaks[t.id], col = tcolor(t);
    function make(alpha, glow) {
      var c = document.createElement("canvas"); c.width = W; c.height = H; var x = c.getContext("2d");
      if (!pk) { x.strokeStyle = "rgba(122,141,179,0.25)"; x.setLineDash([2 * dpr, 4 * dpr]); x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke(); return c; }
      var mid = H / 2, amp = H * 0.46;
      x.beginPath(); x.moveTo(0, mid);
      for (var i = 0; i < pk.length; i++) { x.lineTo(i / (pk.length - 1) * W, mid - pk[i] * amp); }
      for (i = pk.length - 1; i >= 0; i--) { x.lineTo(i / (pk.length - 1) * W, mid + pk[i] * amp); }
      x.closePath(); x.globalAlpha = alpha * 0.30; x.fillStyle = col; x.fill();
      x.globalAlpha = alpha; x.lineWidth = 1.2 * dpr; x.strokeStyle = col;
      if (glow) { x.shadowColor = col; x.shadowBlur = 0; }
      x.beginPath(); for (i = 0; i < pk.length; i++) { var X = i / (pk.length - 1) * W; if (i) { x.lineTo(X, mid - pk[i] * amp); } else { x.moveTo(X, mid - pk[i] * amp); } } x.stroke();
      x.beginPath(); for (i = 0; i < pk.length; i++) { X = i / (pk.length - 1) * W; if (i) { x.lineTo(X, mid + pk[i] * amp); } else { x.moveTo(X, mid + pk[i] * amp); } } x.stroke();
      return c;
    }
    return { W: W, H: H, dim: make(0.74, false), lit: make(1, true), dpr: dpr };
  }
  function drawWave(t, p) {
    var cv = laneCanvas(t.id); if (!cv) { return; }
    var wc = waveCache[t.id];
    if (!wc || wc.W !== Math.round((cv.clientWidth || 600) * Math.min(2, window.devicePixelRatio || 1)) || wc.H !== Math.round((cv.clientHeight||30)*Math.min(2,window.devicePixelRatio||1)) || wc.hasPk !== !!peaks[t.id] || wc.col !== tcolor(t)) { wc = waveCache[t.id] = buildWave(t, cv); wc.hasPk = !!peaks[t.id]; wc.col = tcolor(t); }
    if (cv.width !== wc.W || cv.height !== wc.H) { cv.width = wc.W; cv.height = wc.H; }
    var c = cv.getContext("2d"); c.clearRect(0, 0, wc.W, wc.H);
    if (p == null) { c.drawImage(live[t.id] ? wc.lit : wc.dim, 0, 0); return; }
    var x = p * wc.W;
    c.drawImage(wc.dim, 0, 0);
    c.save(); c.beginPath(); c.rect(0, 0, x, wc.H); c.clip(); c.drawImage(wc.lit, 0, 0); c.restore();
    c.fillStyle = "#fff2f2"; c.shadowBlur = 0; c.fillRect(x - wc.dpr, 0, 2 * wc.dpr, wc.H); c.shadowBlur = 0;
  }
  function drawPlayheads(now) {
    Object.keys(live).forEach(function (id) { var b = bufs[id], t = byId(id); if (!b || !t) { return; } drawWave(t, originalPosition(live[id],b,now)/b.duration); });
  }
  function paintMeters(now) {
    if (!$("insp").classList.contains("open") || sel.kind !== "track") { return; }
    var bu = buses[sel.id]; if (!bu) { return; }
    Object.keys(FX_KINDS).forEach(function (k) {
      var m = document.querySelector('[data-m="' + k + '"] i'), w = bu.wet[k]; if (!m || !w) { return; }
      var p = w.ramp ? Math.min(1, Math.max(0, (now - w.at) / w.ramp)) : 1;
      m.style.width = Math.round(((w.from || 0) + ((w.to || 0) - (w.from || 0)) * p) * 100) + "%";
    });
  }

  /* ---------- Sidebar + lanes ---------- */
  function groupSub(g) {
    var n = tracksOf(g.id).length;
    return n + (n === 1 ? " sound" : " sounds") + (g.free ? "" : (g.sig ? "  " + g.sig : "") + (g.bpm ? "  " + g.bpm + " bpm" : ""));
  }
  function renderSide() {
    var h = '<div class="h"><span>Groups</span><span>' + cfg.groups.length + '</span></div>';
    cfg.groups.forEach(function (g) {
      h += '<button class="gbtn' + (sel.group === g.id ? " sel" : "") + (cur === g ? " live" : "") + '" data-g="' + g.id + '" style="--gc:' + esc(g.color) + '">' +
        '<span class="bar"></span><span><div class="t">' + esc(g.name) + '</div><div class="s">' + esc(groupSub(g)) + "</div></span>" +
        (queuedGroup === g ? '<span class="qd">Queued</span>' : "<span></span>") + "</button>";
    });
    h += '<button class="addg" id="addGroup">Add group</button>';
    $("side").innerHTML = h+'<div class="score-fx-browser" id="scoreBrowser"></div>';
    D.palette($("scoreBrowser"),project,{tabs:["Samples","Audio FX","Stacks"],audioOnly:true,tab:scoreBrowserTab,onTab:function(x){scoreBrowserTab=x},sounds:cfg.tracks.map(function(t){return {id:'fragment:'+t.id,name:t.name}}),add:function(kind,id){if(kind==="sound"){var t=byId(id.replace(/^fragment:/,''));if(t){sel.group=t.group;renderSide();renderMain();openTrack(t)}return;}if(sel.kind==="master"){addScoreDevice(cfg.masterBus,kind,id,"master");return;}if(sel.kind==="return"){addScoreDevice(returnById(sel.id),kind,id,"return");return;}var t=sel.kind==="track"?byId(sel.id):null;if(!t){toast("Select a track or Master FX first");return;}addScoreDevice(t,kind,id,"track");}});
    $("side").querySelectorAll(".gbtn").forEach(function (b) { b.onclick = function () { sel.group = b.dataset.g; trackSearch = ""; renderSide(); renderMain(); if (!playing) { $("nowMeta").textContent = tempoText(G(sel.group), 0); } if (window.innerWidth > 1000) { openGroup(G(sel.group)); } }; });
    $("side").querySelectorAll(".gbtn").forEach(function(b){b.ondragover=function(e){if(e.dataTransfer.types.includes("application/x-react-fragment")){e.preventDefault();b.classList.add("drop-group")}};b.ondragleave=function(){b.classList.remove("drop-group")};b.ondrop=function(e){var id=e.dataTransfer.getData("application/x-react-fragment");b.classList.remove("drop-group");if(id){e.preventDefault();moveTrackToGroup(id,b.dataset.g)}};});
    $("addGroup").onclick = function () {
      var g = { id: uid(), name: "New group", clockMode: "tempo", color: ["#a5bd86", "#aa96b6", "#bc8170", "#b8a072", "#889ab9", "#b997a7"][cfg.groups.length % 6], sig: "4/4", bpm: "120", bars: 16, quant: 4, minMove: 0, maxMove: 999, minInt: 0, maxInt: 100, weight: 1 };
      var fi = cfg.groups.findIndex(function (x) { return x.free; }); cfg.groups.splice(fi < 0 ? cfg.groups.length : fi, 0, g);
      sel.group = g.id; changed(); renderSide(); renderMain(); openGroup(g);
    };
  }
  function rangeText(lo, hi, word) {
    var a = +lo || 0, b = +hi; if (isNaN(b)) { b = 999; }
    if (word === "Move") { var label=progressLabel();return !progressEnabled()?"":b>=999?(a?label+" "+a+"+":"Any "+label.toLowerCase()):label+" "+a+"–"+b; }
    return a <= 0 && b >= 100 ? "" : "Intensity " + a + "–" + b;
  }
  function groupRules(g) {
    if (g.free) { return "Plays over any group. Each sound rolls its chance at every loop line."; }
    var p = [];
    if (g.sig) { p.push(g.sig); } p.push(tempoText(g, cur === g && playing ? loopLen : 0)); p.push(g.clockMode === "tempo" ? "Tempo clock" : "Audio-length clock");
    p.push(g.bars + " bars a loop", "enters every " + g.quant + " bar" + (+g.quant === 1 ? "" : "s"));
    var r = [rangeText(g.minMove, g.maxMove, "Move"), rangeText(g.minInt, g.maxInt, "Int")].filter(Boolean).join(", ");
    return p.join("  /  ") + (r ? "  /  " + r : "");
  }
  var trackSearch = "";
  function applyTrackSearch() {
    var query = trackSearch.trim().toLowerCase(), shown = 0;
    $("main").querySelectorAll(".lane").forEach(function (lane) {
      var t = byId(lane.dataset.t), text = t ? [t.name, t.file, (t.tags || []).join(" "), sourceOf(t)].join(" ").toLowerCase() : "";
      lane.hidden = !!query && text.indexOf(query) < 0; if (!lane.hidden) { shown++; }
    });
    var total = $("main").querySelectorAll(".lane").length;
    if ($("trackCount")) { $("trackCount").textContent = shown + " / " + total + " tracks"; }
    if ($("noMatches")) { $("noMatches").hidden = !query || shown > 0 || !total; }
  }
  function paintSections(t,el){var root=el.querySelector(".section-lines"),p=playbackConfig(t);if(!root)return;root.innerHTML="";if(!p.sourceBars)return;var mode=entryInterval(t),n=mode==="sections"?+t.sectionBars:+mode,points=mode==="markers"?(t.entryMarkers||[]).map(x=>x-1):Number.isFinite(n)&&n>0?Array.from({length:Math.min(128,Math.ceil(p.sourceBars/n))},(_,i)=>i*n):[];points.filter(i=>i>=0&&i<p.sourceBars).forEach(i=>{var b=document.createElement("span");b.style.left=i/p.sourceBars*100+"%";b.textContent=""+(i+1);b.title="Safe sample entry at bar "+(i+1);root.appendChild(b);});}
  function renameTrack(t){ask("Rename track",t.name,"Rename").then(function(name){if(name&&name.trim()){t.name=name.trim();changed();renderSide();renderMain();openTrack(t);}});}
  function trackMenu(t,x,y){var old=$("trackContext");if(old)old.remove();var el=document.createElement("div");el.id="trackContext";el.className="track-context";var item=function(label,fn){var b=document.createElement("button");b.textContent=label;b.onclick=function(){el.remove();fn();};el.append(b);};item("Rename…",function(){renameTrack(t)});item("Track settings",function(){openTrack(t)});item("Solo · S",function(){toggleTrackFlag(t,"solo")});item("Mute · M",function(){toggleTrackFlag(t,"mute")});item("Queue · Q",function(){queueTrack(t)});item("Add tag…",function(){ask("Add tag to "+t.name,"","Add").then(function(v){if(v&&v.trim()){t.tags=Array.from(new Set((t.tags||[]).concat(v.trim())));changed();renderMain();openTrack(t);}});});item("Edit tags / rules",function(){scoreDetail="rules";openTrack(t)});item("Draw automation",function(){var a=Array.from(document.querySelectorAll("[data-env]")).find(b=>b.dataset.env===t.id);if(a&&!expandedEnv.has(t.id))a.click();});var heading=document.createElement("strong");heading.textContent="Add effect";el.append(heading);Object.keys(D.defs).filter(k=>!D.defs[k].midi&&!D.defs[k].source).sort((a,b)=>D.defs[a].name.localeCompare(D.defs[b].name)).forEach(k=>item(D.defs[k].name,function(){addScoreDevice(t,"device",k,"track")}));document.body.append(el);el.style.left=Math.max(4,Math.min(x,innerWidth-el.offsetWidth-5))+"px";el.style.top=Math.max(4,Math.min(y,innerHeight-el.offsetHeight-5))+"px";}
  document.addEventListener("pointerdown",function(e){var m=$("trackContext");if(m&&!m.contains(e.target))m.remove();});
  function renderMain() {
    var g = G(sel.group) || cfg.groups[0]; if (!g) { $("main").innerHTML = '<div class="empty">Add a group to start.</div>'; return; }
    sel.group = g.id;paintTiming();
    ensureTrackColors();
    var list = tracksOf(g.id), h = '<div class="ghead" style="--gc:' + esc(g.color) + '"><div><h2>' + esc(g.name) + '</h2><div class="rules">' + esc(groupRules(g)) + '</div></div><div class="acts">' +
      (g.free ? "" : '<button class="btn' + (queuedGroup === g ? " qon" : "") + '" id="qGroup">' + (queuedGroup === g ? "Queued" : "Queue group") + "</button>") +
      '<button class="btn" id="editGroup">Group settings</button><button class="btn cy" id="addSounds">+ Import</button></div></div>' +
      '<div class="tag-bar" id="tagBar"></div><div class="track-toolbar"><input type="search" id="trackSearch" aria-label="Search tracks" placeholder="Search tracks" value="' + esc(trackSearch) + '"><span class="count" id="trackCount"></span></div>' +
      '<div class="track-grid track-head"><span>PLAY / QUEUE</span><span>TRACK</span><span>WAVEFORM</span><span>CHANCE</span><span>MIX</span></div>'+ '<div class="master-lane track-grid" id="masterLane"><button class="btn" id="masterLaneFx" title="Open master effects">FX</button><strong>MASTER</strong><div class="master-lane-signal"><div class="level-meter horizontal" id="masterLaneMeter"><i></i><i></i></div><span id="masterLanePeak">−∞ dB</span></div><span>—</span><input type="range" id="masterLaneGain" min="0" max="150" value="'+esc(cfg.masterLevel??80)+'" aria-label="Master track gain"></div>';
    if (!list.length) { h += '<div class="empty">No sounds in this group yet. Import or drop audio files here.</div>'; }
    list.forEach(function (t) {
      var src = sourceOf(t), fx = Object.keys(FX_KINDS).filter(function (k) { return t.fx && t.fx[k] && t.fx[k].on; });
      var pb=playbackConfig(t),mod=modulationConfig(t), rule = [rangeText(t.minInt, t.maxInt, "Int"),pb.sourceBpm?pb.sourceBpm+" BPM":"",pb.rate!==1?pb.rate+"×":"",pb.reverse?"Reverse":"",pb.late?"Playback changes at "+pb.lateMove:"",mod.pitchOn?"Pitch LFO":"",mod.volumeOn?"Vol LFO":"", (t.tags || []).join(" · "), D.chain(t,project,"track").map(function(d){return D.defs[d.type]?.name}).filter(Boolean).join(", "), src].filter(Boolean).join(" · ");
      h += '<div class="lane track-grid' + (src === "Missing" ? " missing" : "") + (sel.kind === "track" && sel.id === t.id ? " sel" : "") + '" data-t="' + esc(t.id) + '" style="--tc:' + esc(tcolor(t)) + '">' +
        '<span class="edge"></span><div class="lane-play"><button class="preview-btn" data-preview="'+esc(t.id)+'" title="Audition track" aria-label="Preview '+esc(t.name)+'">▶</button><button class="sample-loop'+(t.loop?' on':'')+'" data-loop="'+esc(t.id)+'" title="Repeat sample" aria-label="Loop '+esc(t.name)+'" aria-pressed="'+!!t.loop+'">↻</button><button class="qbtn'+(queued[t.id]?' on':'')+'" data-q="'+esc(t.id)+'">Q</button></div>'+
        '<div class="info"><div class="tn"><span class="track-number">'+String(list.indexOf(t)+1).padStart(2,"0")+'</span><strong>'+esc(t.name)+'</strong><button class="env-toggle" title="Draw automation (A)" data-env="'+esc(t.id)+'">ENV</button></div><div class="rule" title="'+esc(rule)+'">'+esc(rule)+'</div></div><div class="track-wave"><canvas class="scope"></canvas><div class="section-lines"></div></div><span class="metric '+(t.chance===100?"always":t.chance<=15?"rare":"")+'">'+esc(t.chance)+'%</span><div class="lane-mix">'+mixButtons(t)+'<input type="range" min="0" max="150" value="'+Math.round(t.vol*100)+'" data-gain="'+esc(t.id)+'" aria-label="Gain '+esc(t.name)+'"><span data-gainread="'+esc(t.id)+'">'+gainDb(t.vol)+'</span><div class="level-meter horizontal" data-levelmeter="'+esc(t.id)+'"><i></i><i></i></div></div><div class="lane-env"'+(expandedEnv.has(t.id)?"":" hidden")+'></div></div>';
    });
    h += '<div class="empty" id="noMatches" hidden>No matching fragments.</div>';
    $("main").innerHTML = h;
    $("masterLane").onclick=function(e){if(e.target.tagName!=="INPUT")openMaster();};$("masterLaneGain").oninput=function(){$("master").value=this.value;$("master").oninput();};$("masterLane").ondragover=function(e){if([...e.dataTransfer.types].some(x=>x==="application/x-react-device"||x==="application/x-react-stack"))e.preventDefault();};$("masterLane").ondrop=function(e){var d=e.dataTransfer.getData("application/x-react-device"),r=e.dataTransfer.getData("application/x-react-stack");if(d||r){e.preventDefault();e.stopPropagation();addScoreDevice(cfg.masterBus,d?"device":"stack",d||r,"master");renderMixer();}};
    $("trackSearch").oninput = function () { trackSearch = this.value; applyTrackSearch(); };
    $("main").querySelectorAll(".lane").forEach(function (el) {
      el.onclick = function (e) { if (e.target.closest("button,input,select,textarea,.lane-env,[contenteditable]")) { return; } selectTrack(byId(el.dataset.t)); };
      var t=byId(el.dataset.t), panel=el.querySelector('.lane-env'), toggle=el.querySelector('.env-toggle');
      var pan=document.createElement("input");pan.type="range";pan.min=-100;pan.max=100;pan.value=Math.round((t.pan||0)*100);pan.dataset.pan=t.id;pan.className="lane-pan";pan.title="Pan · double-click to center";pan.setAttribute("aria-label","Lane pan "+t.name);el.querySelector(".lane-mix").append(pan);
      el.querySelector(".metric").title="Click to edit entry chance";el.querySelector(".metric").onclick=function(e){e.stopPropagation();scoreDetail="mix";openTrack(t);$("tCh").focus();};
      var speed=document.createElement("div");speed.className="lane-speed";var p=playbackConfig(t),locked=p.mode==="grid";speed.innerHTML='<button type="button" class="sync-chip '+(locked?"on":"")+'" aria-pressed="'+locked+'" title="Grid lock: match tempo and use musical speed ratios; unlocked uses free speed" aria-label="Sync lock '+esc(t.name)+'">'+(locked?"⇄":p.mode==="legacy"?"≈":"↗")+'</button><span class="rate-select">'+(locked?'<select title="Grid speed ratio" aria-label="Speed '+esc(t.name)+'">'+GRID_RATES.map(v=>'<option value="'+v+'" '+(v===snapRate(p.rate)?"selected":"")+'>'+v+'×</option>').join("")+'</select>':'<input type="number" min=".25" max="4" step=".05" aria-label="Free speed '+esc(t.name)+'" value="'+p.rate+'" title="Independent playback speed">')+'</span>';el.querySelector(".info").append(speed);speed.onclick=e=>e.stopPropagation();speed.onpointerdown=e=>e.stopPropagation();speed.querySelector("button").onclick=function(){setLaneRate(t,locked?"free":"grid",p.rate);renderMain();if(sel.kind==="track"&&sel.id===t.id)openTrack(t);};speed.querySelector("select,input").onchange=function(){setLaneRate(t,locked?"grid":"free",+this.value);renderMain();if(sel.kind==="track"&&sel.id===t.id)openTrack(t);};
      el.querySelector(".track-wave").append(panel);
      var rules=document.createElement("div");rules.className="lane-entry";
      rules.innerHTML='<label title="First eligible '+esc(progressLabel())+' for this sample">'+esc(progressLabel())+' from <input data-entry-min type="number" min="0" max="999" step="1" value="'+esc(t.minMove??0)+'" aria-label="First eligible move"></label><label title="Last eligible move; 999 means no upper limit">to <input data-entry-max type="number" min="0" max="999" step="1" value="'+esc(t.maxMove??999)+'" aria-label="Last eligible move"></label><span class="entry-divider"></span><label title="Number of bars in this sample, not the group">Sample bars <input data-source-bars type="number" min=".5" max="999" step=".5" placeholder="—" value="'+(playbackConfig(t).sourceBars||"")+'" aria-label="Sample length in bars"></label><label title="Safe entry points measured in this sample when its bars are known">Safe every <select data-safe-entry aria-label="Safe sample entry interval">'+intervalOptions(ENTRY_INTERVALS.map(x=>x[0]==="sections"?[x[0],"Sections ("+(t.sectionBars||"—")+")"]:x),entryInterval(t))+'</select></label><button class="btn entry-custom" data-custom-bars title="Specify safe sample bars, such as 1, 5, 9, 13" '+(entryInterval(t)==="markers"?"":"hidden")+'>Edit markers</button><label title="Probability trials for this sample">Roll every <select data-chance-interval aria-label="Chance interval">'+intervalOptions(CHANCE_INTERVALS,probabilityInterval(t))+'</select></label>';
      el.append(rules);rules.onclick=e=>e.stopPropagation();rules.onpointerdown=e=>e.stopPropagation();
      function commitLaneRules(){clearEntry(t);wasIn[t.id]=false;changed();paintSections(t,el);paintState();if(sel.kind==="track"&&sel.id===t.id){if($("tMin"))$("tMin").value=t.minMove;if($("tMax"))$("tMax").value=t.maxMove;if($("tSourceBars"))$("tSourceBars").value=playbackConfig(t).sourceBars||"";if($("tEntryInterval"))$("tEntryInterval").value=entryInterval(t);if($("tEntryMarkersRow"))$("tEntryMarkersRow").hidden=entryInterval(t)!=="markers";if($("tEntryMarkers"))$("tEntryMarkers").value=(t.entryMarkers||[]).join(", ");if($("tProbabilityInterval"))$("tProbabilityInterval").value=probabilityInterval(t);}}
      var min=rules.querySelector("[data-entry-min]"),max=rules.querySelector("[data-entry-max]"),safe=rules.querySelector("[data-safe-entry]"),custom=rules.querySelector("[data-custom-bars]");
      min.onchange=function(){t.minMove=Math.max(0,Math.min(999,Math.floor(+this.value||0)));t.maxMove=Math.max(t.minMove,t.maxMove??999);min.value=t.minMove;max.value=t.maxMove;commitLaneRules();};
      max.onchange=function(){t.maxMove=Math.max(t.minMove??0,Math.min(999,Math.floor(this.value===""?999:+this.value||0)));max.value=t.maxMove;commitLaneRules();};
      rules.querySelector("[data-source-bars]").onchange=function(){var v=+this.value;t.playback=t.playback||{};t.playback.sourceBars=Number.isFinite(v)&&v>=.5?Math.min(999,v):0;this.value=t.playback.sourceBars||"";commitLaneRules();};
      safe.onchange=function(){t.entryInterval=this.value;custom.hidden=this.value!=="markers";commitLaneRules();if(this.value==="markers"&&!t.entryMarkers?.length)custom.click();};
      custom.onclick=function(){ask("Safe sample bars (e.g. 1, 5, 9, 13)",(t.entryMarkers||[1]).join(", "),"Apply").then(v=>{if(v==null)return;var limit=playbackConfig(t).sourceBars||999;t.entryMarkers=Array.from(new Set(v.split(/[ ,;]+/).map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=limit))).sort((a,b)=>a-b);t.entryInterval="markers";commitLaneRules();});};
      rules.querySelector("[data-chance-interval]").onchange=function(){t.probabilityInterval=this.value;delete lastChanceBar[t.id];changed();if(sel.kind==="track"&&sel.id===t.id&&$("tProbabilityInterval"))$("tProbabilityInterval").value=this.value;};

      if(toggle&&panel){var mount=function(){E.mount(panel,t,project,changed,{entry:true,peaks:function(){return peaks[t.id]}})};toggle.onclick=function(e){e.stopPropagation();panel.hidden=!panel.hidden;if(panel.hidden)expandedEnv.delete(t.id);else{expandedEnv.add(t.id);mount()}};if(!panel.hidden)mount();}
      el.ondragover=function(e){if(Array.from(e.dataTransfer.types).some(function(x){return x==="application/x-react-fragment"||x==="application/x-react-device"||x==="application/x-react-stack"})){e.preventDefault();e.stopPropagation();if(e.dataTransfer.types.includes("application/x-react-fragment")){var r=el.getBoundingClientRect();el.classList.toggle("drop-after",e.clientY>r.top+r.height/2);el.classList.toggle("drop-before",e.clientY<=r.top+r.height/2);}}};el.ondragleave=function(){el.classList.remove("drop-after","drop-before")};el.ondrop=function(e){var moved=e.dataTransfer.getData("application/x-react-fragment");el.classList.remove("drop-after","drop-before");if(moved){e.preventDefault();e.stopPropagation();var r=el.getBoundingClientRect();reorderTrack(moved,t.id,e.clientY>r.top+r.height/2);return;}var device=e.dataTransfer.getData("application/x-react-device"),stack=e.dataTransfer.getData("application/x-react-stack");if(!device&&!stack)return;e.preventDefault();e.stopPropagation();addScoreDevice(t,device?"device":"stack",device||stack,"track");};
      var nameEl=el.querySelector(".tn strong");if(nameEl){nameEl.title="Double-click to rename";nameEl.ondblclick=e=>{e.preventDefault();e.stopPropagation();renameTrack(t)}}var info=el.querySelector('.info');if(info){info.title='Drag to reorder track or move it to a group';info.draggable=true;info.ondragstart=function(e){e.dataTransfer.setData('application/x-react-fragment',t.id);e.dataTransfer.effectAllowed='copy'};}
      paintSections(t,el);el.oncontextmenu=function(e){if(e.target.closest("input,select,textarea"))return;e.preventDefault();trackMenu(t,e.clientX,e.clientY);};drawWave(t);
    });
    $("main").querySelectorAll(".qbtn").forEach(function (b) { b.onclick = function () { queueTrack(byId(b.dataset.q)); }; });
    $("main").querySelectorAll("[data-preview]").forEach(function(btn){btn.onclick=function(){preview(byId(btn.dataset.preview))}});
    $("main").querySelectorAll("[data-loop]").forEach(function(btn){btn.onclick=function(){toggleSampleLoop(byId(btn.dataset.loop))}});
    paintPreview();
    if ($("qGroup")) { $("qGroup").onclick = function () { queueGroup(g); }; }
    $("addSounds").onclick = function () { addSoundsSheet(g); };
    $("editGroup").onclick = function () { openGroup(g); };
    applyTrackSearch(); paintState();renderTags();bindMixControls($("main"));renderMixer();
  }
  var mixerAll=false;
  function mixButtons(t){return '<button class="mix-toggle'+(t.mute?' on':'')+'" data-mute="'+esc(t.id)+'" title="Mute (M)" aria-pressed="'+!!t.mute+'">M</button><button class="mix-toggle solo'+(t.solo?' on':'')+'" data-solo="'+esc(t.id)+'" title="Solo (S)" aria-pressed="'+!!t.solo+'">S</button>';}
  function setTrackGain(t,v){t.vol=Math.max(0,Math.min(1.5,v));if(ctx){if(live[t.id])live[t.id].g.gain.setTargetAtTime(t.vol,ctx.currentTime,.03);if(pv&&pv.id===t.id&&pv.g)pv.g.gain.setTargetAtTime(t.vol,ctx.currentTime,.03);}document.querySelectorAll("[data-gain]").forEach(function(i){if(i.dataset.gain===t.id){i.value=t.vol*100;syncGainFader(i)}});document.querySelectorAll("[data-gainread]").forEach(function(i){if(i.dataset.gainread===t.id)i.textContent=i.closest(".mix-strip")?mixerDb(t.vol):gainDb(t.vol)});if(sel.kind==="track"&&sel.id===t.id&&$("tVol")){$("tVol").value=Math.round(t.vol*100);$("tVolOut").textContent=$("tVol").value;}changed();}
  function bindMixControls(root){root.querySelectorAll("[data-gain]").forEach(function(i){i.oninput=function(){setTrackGain(byId(i.dataset.gain),+i.value/100)};i.ondblclick=function(){setTrackGain(byId(i.dataset.gain),.8)};});root.querySelectorAll("[data-pan]").forEach(function(i){i.oninput=function(){var t=byId(i.dataset.pan);t.pan=+i.value/100;document.querySelectorAll('[data-pan]').forEach(x=>{if(x.dataset.pan===t.id&&x!==i){x.value=i.value;if(x.dataset.knobbed)x.dispatchEvent(new Event("change",{bubbles:true}));}});applyMixer();changed();};i.ondblclick=function(){i.value=0;i.oninput()};});["mute","solo"].forEach(function(key){root.querySelectorAll("[data-"+key+"]").forEach(function(b){b.onclick=function(e){e.stopPropagation();var t=byId(b.dataset[key]);t[key]=!t[key];applyMixer();changed();document.querySelectorAll("[data-"+key+"]").forEach(function(x){if(x.dataset[key]===t.id){x.classList.toggle("on",!!t[key]);x.setAttribute("aria-pressed",String(!!t[key]));}});};});});root.querySelectorAll("[data-peak]").forEach(function(x){x.onclick=function(){var b=buses[x.dataset.peak]||returnBuses[x.dataset.peak];if(b)b.meter.clip=false;};});}
  function highlightMixer(){document.querySelectorAll("[data-strip]").forEach(function(el){el.classList.toggle("selected",(sel.kind==="track"||sel.kind==="return")&&sel.id===el.dataset.strip);});$("masterFx").classList.toggle("on",sel.kind==="master");if($("masterLane"))$("masterLane").classList.toggle("selected",sel.kind==="master");}
  function quickFx(owner,scope){return '<div class="quick-fx">'+D.chain(owner,project,scope).map(function(d,i){var f=D.defs[d.type];if(!f)return "";var k=f.params.wet?"wet":f.params.depth?"depth":Object.keys(f.params)[0];if(!k)return "";var a=f.params[k];return '<label title="'+esc(f.name+" · "+a.label)+'"><span>'+esc(f.name)+'</span><input type="number" min="'+a.min+'" max="'+a.max+'" step="'+a.step+'" data-default="'+a.value+'" value="'+esc(d.params[k]??a.value)+'" data-quick="'+i+'" data-param="'+k+'" data-owner="'+esc(scope==="master"?"master":owner.id)+'"></label>';}).join("")+'</div>';}
  function bindQuick(root){root.querySelectorAll(".quick-fx").forEach(x=>D.knobs(x));root.querySelectorAll("[data-quick]").forEach(function(i){i.onchange=function(){var scope=i.dataset.owner==="master"?"master":"track",o=scope==="master"?cfg.masterBus:byId(i.dataset.owner),d=D.chain(o,project,scope)[+i.dataset.quick];if(!d)return;d.params[i.dataset.param]=+i.value;refreshOwner(o,scope);if(selectedOwner()===o)renderDeviceDock();};});}
  var sendBank=0;function returnLetter(i){var n=i+1,label="";while(n){n--;label=String.fromCharCode(65+n%26)+label;n=Math.floor(n/26);}return label;}
  function faderDb(gain){return gain<=.001?-60:Math.max(-60,Math.min(6,20*Math.log10(gain)));}
  function gainForDb(db){return db<=-60?0:Math.min(1.5,Math.pow(10,db/20));}
  function syncGainFader(input){if(!input||!input._fader)return;var db=faderDb(+input.value/100),f=input._fader;f.style.setProperty("--fader-y",(100-(db+60)/66*100)+"%");f.setAttribute("aria-valuenow",db.toFixed(1));f.setAttribute("aria-valuetext",gainDb(+input.value/100));}
  function compactMixerStrip(strip){
    if(strip.classList.contains("meter-fader-ready"))return;
    var group=strip.querySelector(".mix-faders"),input=group?.querySelector("input[type=range]"),meter=group?.querySelector(".level-meter"),scale=group?.querySelector(".meter-scale"),read=strip.querySelector(".mix-read"),switches=strip.querySelector(".mix-switches");if(!input||!meter||!scale||!read)return;
    strip.classList.add("meter-fader-ready");
    var tools=document.createElement("div");tools.className="mix-rail";tools.append(read);read.title="Gain and peak level (dB)";
    // Pan is a compact knob rather than a miniature horizontal slider.
    if(switches){var pan=switches.querySelector("[data-pan]");if(pan){var label=document.createElement("label");label.className="mix-pan";label.title="Stereo pan · double-click to center";label.innerHTML='<span>PAN</span>';pan.type="number";pan.step="1";pan.dataset.default="0";label.append(pan);tools.append(label);D.knobs(label);}tools.append(switches);}
    var control=document.createElement("div");control.className="triangle-fader";control.tabIndex=0;control.setAttribute("role","slider");control.setAttribute("aria-orientation","vertical");control.setAttribute("aria-label",input.getAttribute("aria-label")||"Gain");control.setAttribute("aria-valuemin","-60");control.setAttribute("aria-valuemax",(20*Math.log10(1.5)).toFixed(1));control.title="Drag to set gain in dB · double-click to reset · Shift + arrow for fine steps";control.innerHTML='<span class="fader-triangle"></span>';
    input.classList.add("gain-source");input.step=".01";input.tabIndex=-1;input.setAttribute("aria-hidden","true");input._fader=control;
    scale.innerHTML=[6,0,-6,-12,-18,-24,-30,-36,-42,-48,-54,-60].map((db,i)=>'<span class="'+(db!==6&&db%12!==0?"minor":"")+'" style="--tick:'+((6-db)/66*100)+'%">'+(db>0?"+"+db:db<0?"−"+Math.abs(db):"0")+'</span>').join("");
    group.prepend(tools);group.insertBefore(control,scale);
    function setDb(db){input.value=String(gainForDb(db)*100);input.dispatchEvent(new Event("input",{bubbles:true}));syncGainFader(input);}
    function move(e){var r=control.getBoundingClientRect();if(r.height)setDb(6-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))*66);}
    control.onpointerdown=function(e){if(e.button!==0)return;e.preventDefault();e.stopPropagation();control.focus();control.setPointerCapture(e.pointerId);move(e);};
    control.onpointermove=function(e){if(control.hasPointerCapture(e.pointerId))move(e);};
    control.onclick=e=>e.stopPropagation();
    control.ondblclick=function(e){e.preventDefault();e.stopPropagation();input.value=input.hasAttribute("data-returngain")?100:80;input.dispatchEvent(new Event("input",{bubbles:true}));syncGainFader(input);};
    control.onkeydown=function(e){var delta=e.shiftKey?.1:1,db=faderDb(+input.value/100);if(e.key==="ArrowUp"||e.key==="ArrowRight")db+=delta;else if(e.key==="ArrowDown"||e.key==="ArrowLeft")db-=delta;else if(e.key==="Home")db=-60;else if(e.key==="End")db=20*Math.log10(1.5);else return;e.preventDefault();e.stopPropagation();setDb(db);};
    syncGainFader(input);
  }
  function renderMixer(){var root=$("mixerChannels"),returns=$("mixerReturns");if(!root||!returns)return;var sx=root.scrollLeft,rx=returns.scrollLeft,list=mixerAll?cfg.tracks:tracksOf(sel.group);$("mixerGroup").textContent=mixerAll?"All groups":(G(sel.group)||{}).name||"Tracks";$("mixerAll").textContent=mixerAll?"Current group":"All tracks";
    var bank=$("sendBank"),pages=Math.max(1,Math.ceil(cfg.returns.length/3));sendBank=Math.min(sendBank,pages-1);bank.innerHTML=Array.from({length:pages},(_,i)=>'<option value="'+i+'">Sends '+returnLetter(i*3)+(Math.min(i*3+2,cfg.returns.length-1)>i*3?"–"+returnLetter(Math.min(i*3+2,cfg.returns.length-1)):"")+'</option>').join("");bank.value=sendBank;bank.hidden=cfg.returns.length<=3;bank.onchange=()=>{sendBank=+bank.value;renderMixer()};
    function faders(id,vol,attr){return '<div class="mix-faders"><input type="range" min="0" max="150" step=".01" value="'+(vol*100).toFixed(2)+'" '+attr+'="'+esc(id)+'" aria-label="Channel gain"><div class="level-meter stereo" data-levelmeter="'+esc(id)+'"><i></i><i></i></div><div class="meter-scale"><span>0</span><span>−12</span><span>−36</span><span>−60</span></div></div><div class="mix-read"><output data-gainread="'+esc(id)+'">'+mixerDb(vol)+'</output><button class="peak-read" data-peak="'+esc(id)+'" title="Peak level; click to clear clip indicator">−∞</button></div>';}
    root.innerHTML=list.map(t=>'<div class="mix-strip" data-strip="'+esc(t.id)+'" style="--tc:'+esc(tcolor(t))+'"><button class="mix-name" data-mixselect="'+esc(t.id)+'">'+esc(t.name)+'</button><div class="send-controls">'+cfg.returns.slice(sendBank*3,sendBank*3+3).map((r,i)=>'<label title="Send to '+esc(r.name)+'">'+returnLetter(sendBank*3+i)+'<input type="number" min="0" max="100" step="1" value="'+Math.round((t.sends?.[r.id]||0)*100)+'" data-default="0" data-send="'+esc(r.id)+'" data-track="'+esc(t.id)+'" aria-label="Send '+returnLetter(sendBank*3+i)+'"></label>').join('')+'</div><div class="mix-switches">'+mixButtons(t)+'<input type="range" min="-100" max="100" value="'+Math.round((t.pan||0)*100)+'" data-pan="'+esc(t.id)+'" title="Pan" aria-label="Pan"></div>'+faders(t.id,t.vol,'data-gain')+'</div>').join('');returns.innerHTML=cfg.returns.map(r=>'<div class="mix-strip return-strip" data-strip="'+esc(r.id)+'" style="--tc:#b9a4f3"><button class="mix-name" data-return="'+esc(r.id)+'">'+esc(r.name)+'</button><div class="return-label">RETURN · FX</div><div class="mix-switches"><button class="mix-toggle '+(r.mute?'on':'')+'" data-returnmute="'+esc(r.id)+'" title="Mute return">M</button><button class="mix-toggle" data-return="'+esc(r.id)+'" title="Return effects">FX</button></div>'+faders(r.id,r.vol,'data-returngain')+'</div>').join('');
    root.scrollLeft=sx;returns.scrollLeft=rx;bindMixControls(root);bindMixControls(returns);$("masterQuick").innerHTML="";root.querySelectorAll(".send-controls").forEach(x=>D.knobs(x));root.querySelectorAll("[data-send]").forEach(i=>i.onchange=function(){var t=byId(i.dataset.track);if(!t)return;t.sends=t.sends||{};t.sends[i.dataset.send]=Math.max(0,Math.min(1,+i.value/100));applyMixer();changed();});returns.querySelectorAll("[data-returngain]").forEach(i=>{i.oninput=function(){var r=returnById(i.dataset.returngain);r.vol=+i.value/100;syncGainFader(i);returns.querySelector('[data-gainread="'+r.id+'"]').textContent=mixerDb(r.vol);ensureReturns();changed();};i.ondblclick=()=>{i.value=100;i.oninput()};});returns.querySelectorAll("[data-returnmute]").forEach(b=>b.onclick=()=>{var r=returnById(b.dataset.returnmute);r.mute=!r.mute;b.classList.toggle("on",r.mute);ensureReturns();changed()});returns.querySelectorAll("[data-return]").forEach(b=>b.onclick=()=>openReturn(returnById(b.dataset.return)));returns.querySelectorAll(".return-strip").forEach(el=>{el.onclick=e=>{if(!e.target.closest("input,button"))openReturn(returnById(el.dataset.strip))};el.ondragover=e=>{if([...e.dataTransfer.types].some(x=>x==="application/x-react-device"||x==="application/x-react-stack"))e.preventDefault()};el.ondrop=e=>{var d=e.dataTransfer.getData("application/x-react-device"),r=e.dataTransfer.getData("application/x-react-stack");if(d||r){e.preventDefault();e.stopPropagation();addScoreDevice(returnById(el.dataset.strip),d?"device":"stack",d||r,"return")}}});root.querySelectorAll("[data-mixselect]").forEach(b=>b.onclick=()=>selectTrack(byId(b.dataset.mixselect)));root.querySelectorAll(".mix-strip").forEach(el=>{el.onclick=e=>{if(e.target.closest("button,input,select,textarea,label,[role=slider],[contenteditable]"))return;selectTrack(byId(el.dataset.strip));};});document.querySelectorAll(".score-mixer .mix-strip").forEach(compactMixerStrip);highlightMixer();}
  // Single-click selection is shared by the waveform lanes and mixer strips.
  function selectTrack(t){if(!t)return;if(t.group!==sel.group){sel.group=t.group;renderSide();renderMain();}openTrack(t,true);}
  function returnById(id){return cfg.returns.find(r=>r.id===id);}
  function openReturn(r){if(!r)return;sel.kind="return";sel.id=r.id;openInsp('<div class="top"><h3>'+esc(r.name)+'</h3><button class="btn" id="ix">Close</button></div><div class="fld"><label>Return name</label><input id="returnName" value="'+esc(r.name)+'"></div><button class="btn" id="deleteReturn">Delete return</button>');$("ix").onclick=closeInsp;$("returnName").onchange=function(){r.name=this.value.trim()||"Return";changed();renderMixer();openReturn(r);};$("deleteReturn").onclick=function(){if(!confirm("Delete "+r.name+" and its sends?"))return;cfg.returns=cfg.returns.filter(x=>x.id!==r.id);cfg.tracks.forEach(t=>{if(t.sends)delete t.sends[r.id];var b=buses[t.id],n=b?.sends?.[r.id];if(n){try{(b.pan||b.gate).disconnect(n);n.disconnect();}catch(e){}delete b.sends[r.id];}});var b=returnBuses[r.id];if(b){b.output.gain.setTargetAtTime(0,ctx.currentTime,.025);delete returnBuses[r.id];setTimeout(()=>{b.graph?.dispose();b.input.disconnect();b.output.disconnect();},250);}changed();renderMixer();openMaster();};highlightMixer();renderDeviceDock();}
  $("addReturn").onclick=function(){var i=cfg.returns.length,r={id:uid(),name:returnLetter(i)+" · Return",vol:1,devices:[]};cfg.returns.push(r);sendBank=Math.floor(i/3);ensureReturns();changed();renderMixer();openReturn(r);var el=Array.from($("mixerReturns").children).find(x=>x.dataset.strip===r.id);el?.scrollIntoView({block:"nearest",inline:"nearest"});};
  $("mixerAll").onclick=function(){mixerAll=!mixerAll;renderMixer();};
  function paintState() {
    document.querySelectorAll(".lane").forEach(function (el) {
      var on = !!live[el.dataset.t], was = el.classList.contains("playing");
      el.classList.toggle("playing", on);
      var t=byId(el.dataset.t);if(t){var allowed=progressionAllows(t,move());el.classList.toggle("move-blocked",!allowed);el.dataset.moveStatus=allowed?"Eligible at "+progressLabel()+" "+move():"Waiting for "+progressLabel()+" "+t.minMove+(t.maxMove<999?"–"+t.maxMove:"+" );}
      if (was !== on) { var t = byId(el.dataset.t); if (t) { drawWave(t); } }
      var q = el.querySelector(".qbtn"); if (q) { var qq = !!queued[el.dataset.t]; q.classList.toggle("on", qq); q.textContent = "Q";q.title=qq?"Cancel queued entry":"Queue track"; }
    });
  }
  function paintAll() {
    $("nowGroup").textContent = cur ? cur.name : (playing ? "Loading" : "Ready");
    $("now").style.setProperty("--gc", cur ? cur.color : "");
    $("ringProg").style.stroke = cur ? cur.color : "";
    if (!playing) { $("nowMeta").textContent = tempoText(G(sel.group), 0); $("loopFill").style.width = "0"; $("ringProg").setAttribute("stroke-dasharray", "0 100"); $("upcoming").innerHTML = ""; $("upcoming")._s = ""; }
    var ll = $("loopLine"); ll.querySelectorAll("b").forEach(function (x) { x.remove(); });
    if (cur && +cur.bars && +cur.quant) { for (var i = +cur.quant; i < +cur.bars; i += +cur.quant) { var d = document.createElement("b"); d.style.left = (i / cur.bars * 100) + "%"; ll.appendChild(d); } }
    renderSide(); paintState();
    var qg = $("qGroup"); if (qg) { var g = G(sel.group); qg.classList.toggle("qon", queuedGroup === g); qg.textContent = queuedGroup === g ? "Queued" : "Queue group"; }
  }

  /* ---------- Inspector ---------- */
  function openInsp(html) { $("insp").classList.remove("group-console"); $("insp").innerHTML = html; $("insp").classList.add("open"); $("scrim").hidden = window.innerWidth > 1000; }
  function closeInsp() { $("insp").classList.remove("open"); $("insp").innerHTML = '<span class="k">INSPECTOR</span><p>Select a track or group to edit its settings.</p>'; $("scrim").hidden = !$("sheet").hidden ? false : true; sel.kind = ""; highlightMixer();renderDeviceDock(); document.querySelectorAll(".lane.sel").forEach(function (x) { x.classList.remove("sel"); }); }
  $("scrim").onclick = function () { closeInsp(); closeSheet(); };
  function toggleTrackFlag(t,key){if(!t)return;t[key]=!t[key];applyMixer();changed();document.querySelectorAll("[data-"+key+"]").forEach(function(x){if(x.dataset[key]===t.id){x.classList.toggle("on",!!t[key]);x.setAttribute("aria-pressed",String(!!t[key]));}});}
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if($("trackContext")){$("trackContext").remove();return;}closeInsp(); closeSheet(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") { e.preventDefault(); saveProject(); }
    if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable||!$("sheet").hidden)return;
    var t=sel.kind==="track"?byId(sel.id):null,key=e.key.toLowerCase();
    if(e.code==="Space"){e.preventDefault();toggleTransport();}
    else if(key==="s"&&t){e.preventDefault();toggleTrackFlag(t,"solo");}
    else if(key==="m"&&t){e.preventDefault();toggleTrackFlag(t,"mute");}
    else if(key==="q"&&t){e.preventDefault();queueTrack(t);}
    else if(key==="l"){e.preventDefault();$("scoreLoop").click();}
    else if(key==="a"&&t){e.preventDefault();var b=Array.from(document.querySelectorAll("[data-env]")).find(x=>x.dataset.env===t.id);if(b)b.click();}
    else if(key==="x"){e.preventDefault();stop();}
    else if(key==="0"&&progressEnabled()){e.preventDefault();setMove(0);state.autoAt=Date.now()+state.autoSec*1000;paintAll();}
  });
  function num(id, v, step, min, max) { return '<input type="number" id="' + id + '" value="' + esc(v) + '"' + (step ? ' step="' + step + '"' : "") + (min != null ? ' min="' + min + '"' : "") + (max != null ? ' max="' + max + '"' : "") + ">"; }
  function slider(id, v, min, max, unit, step) { return '<div class="slider"><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + v + '"><output id="' + id + 'Out">' + v + (unit || "") + "</output></div>"; }
  function confirmTap(btn, label, fn) {
    btn.onclick = function () {
      if (btn.dataset.armed) { fn(); return; }
      btn.dataset.armed = "1"; var old = btn.textContent; btn.textContent = label;
      setTimeout(function () { delete btn.dataset.armed; btn.textContent = old; }, 2500);
    };
  }
  function bindNum(id, obj, key, after, isInt) {
    var el = $(id); if (!el) { return; }
    el.addEventListener("input", function () { var v = el.type === "number" ? (isInt ? parseInt(el.value, 10) : parseFloat(el.value)) : el.value; if (el.type === "number" && isNaN(v)) { return; } obj[key] = v; changed(); if (after) { after(); } });
  }
  function openGroup(g) {
    paintTiming();sel.kind = "group"; sel.id = g.id; highlightMixer();renderDeviceDock();
    var h = '<div class="top"><h3>' + esc(g.name) + '</h3><button class="btn" id="ix">Close</button></div>' +
      '<div class="fld"><span>Name</span><input type="text" id="gName" value="' + esc(g.name) + '"></div>' +
      '<div class="fld"><span>Color</span><div class="row"><input type="color" id="gCol" value="' + esc(g.color) + '"><button class="btn" id="gColorTracks">Color tracks</button></div></div>';
    if (!g.free) {
      h += "<h4>Timing</h4>" +
        '<div class="fld"><span>Time signature</span><input type="text" id="gSig" value="' + esc(g.sig || "") + '" placeholder="4/4"></div>' +
        '<div class="fld"><span>BPM</span>' + num("gBpm", g.bpm || "", 0.1, 20, 400) + '</div>' +
        '<div class="fld"><span>Clock source</span><select id="gClock"><option value="audio"' + (g.clockMode !== "tempo" ? " selected" : "") + '>Audio length</option><option value="tempo"' + (g.clockMode === "tempo" ? " selected" : "") + '>BPM + bars</option></select></div>' +
        '<p class="note" id="clockNote">' + (g.clockMode === "tempo" ? "BPM and signature set the bar grid. Audio is not time-stretched." : "Audio length sets the grid; BPM is a label. Select BPM + bars for a tempo-driven grid.") + '</p>' +
        '<div class="fld"><span>Bars per loop</span>' + num("gBars", g.bars, 1, 1) + "</div>" +
        '<div class="fld"><span>Sounds enter every</span><div class="pair">' + num("gQuant", g.quant, 1, 1) + " bars</div></div>" +
        "<h4>When this group plays</h4>" +
        '<div class="fld"><span>' + esc(progressLabel()) + ' range</span><div class="pair">' + num("gMin", g.minMove, 1, 0) + " to " + num("gMax", g.maxMove, 1, 0) + "</div></div>" +
        '<div class="fld"><span>Intensity</span><div class="pair">' + num("gIMin", g.minInt, 1, 0, 100) + " to " + num("gIMax", g.maxInt, 1, 0, 100) + "</div></div>" +
        '<div class="fld"><span>Weight</span>' + num("gW", g.weight, 0.1, 0) + "</div>" +
        '<p class="note">When more than one group is allowed, weight decides how often each gets picked. Use 999 as the upper limit for "and up".</p>';
    }
    h += '<h4>Actions</h4><div class="row">' + (g.free ? "" : '<button class="btn" id="gDup">Duplicate group</button><button class="btn danger" id="gDel">Delete group</button>') + "</div>";
    openInsp(h);
    $("ix").onclick = closeInsp;
    var redraw = function () { paintTiming();renderSide(); var hd = document.querySelector(".ghead"); if (hd) { hd.querySelector("h2").textContent = g.name; hd.querySelector(".rules").textContent = groupRules(g); hd.style.setProperty("--gc", g.color); } $("insp").querySelector("h3").textContent = g.name; if (!playing) { $("nowMeta").textContent = tempoText(g, 0); } };
    $("insp").classList.add("group-console");
    var gi=$("insp");Array.from(gi.querySelectorAll(":scope > .fld")).forEach(function(f){f.classList.add("console-field");var label=f.firstElementChild;if(label){f.title=label.textContent;}});
    bindNum("gName", g, "name", redraw);
    $("gCol").addEventListener("input", function () { g.color = this.value; changed(); waveCache = {}; renderSide(); renderMain(); }); $("gColorTracks").onclick=function(){tracksOf(g.id).forEach(function(t){t.color=g.color;});changed();waveCache={};renderMain();};
    if (!g.free) {
      bindNum("gSig", g, "sig", redraw);
      $("gBpm").onchange = function () {
        var v = +this.value; if (this.value === "" && g.clockMode !== "tempo") { g.bpm = ""; } else if (Number.isFinite(v) && v >= 20 && v <= 400) { g.bpm = v; }
        this.value = g.bpm || ""; changed(); redraw();
      };
      $("gClock").onchange = function () {
        g.clockMode = this.value; if (g.clockMode === "tempo" && !validBpm(g)) { g.bpm = 120; $("gBpm").value = 120; }
        $("gClock").title=$("clockNote").textContent = g.clockMode === "tempo" ? "BPM and signature set the bar grid. Audio is not time-stretched; use stems exported at this tempo." : "Audio length sets the grid; BPM is a label. Select BPM + bars for a tempo-driven grid.";
        changed(); redraw();
      };
      bindNum("gBars", g, "bars", redraw, true); bindNum("gQuant", g, "quant", redraw, true);
      bindNum("gMin", g, "minMove", redraw, true); bindNum("gMax", g, "maxMove", redraw, true);
      bindNum("gIMin", g, "minInt", redraw, true); bindNum("gIMax", g, "maxInt", redraw, true);
      bindNum("gW", g, "weight", redraw);
      $("gDup").onclick = function () {
        var ng = clone(g); ng.id = uid(); ng.name = g.name + " copy"; cfg.groups.splice(cfg.groups.indexOf(g) + 1, 0, ng);
        tracksOf(g.id).forEach(function (t) { var nt = clone(t); nt.id = uid(); nt.color = ""; delete nt.autoColor; nt.group = ng.id; cfg.tracks.push(nt); });
        sel.group = ng.id; changed(); closeInsp(); renderSide(); renderMain(); warmAll();
      };
      confirmTap($("gDel"), "Tap again to delete it and its sounds", function () {
        if (cur === g) { stop(); }
        cfg.tracks = cfg.tracks.filter(function (t) { return t.group !== g.id; });
        cfg.groups.splice(cfg.groups.indexOf(g), 1); sel.group = (cfg.groups[0] || {}).id; changed(); closeInsp(); renderSide(); renderMain();
      });
    }
  }
  function addScoreDevice(t,kind,id,scope){if(kind==="device"){var d=D.make(id);if(!d||D.defs[id].midi||D.defs[id].source){toast("Choose an audio effect.");return;}if(scope==="return"&&"wet" in d.params)d.params.wet=100;D.chain(t,project,scope,true).push(d);}else{var r=D.racks(project).find(function(x){return x.id===id});if(r)D.loadStack(t,project,scope,{...r,devices:r.devices.filter(function(d){return D.defs[d.type]&&!D.defs[d.type].midi&&!D.defs[d.type].source})});}changed();if(scope==="master"){refreshMaster();openMaster();renderMixer();}else if(scope==="return"){ensureReturns();openReturn(t);renderMixer();}else{if(ctx&&buses[t.id])bus(t);scoreDetail="mix";openTrack(t);renderMixer();}}
  function selectedOwner(){return sel.kind==="master"?cfg.masterBus:sel.kind==="track"?byId(sel.id):sel.kind==="return"?returnById(sel.id):null;}
  function refreshOwner(owner,scope){changed();if(scope==="master")refreshMaster();else if(scope==="return")ensureReturns();else if(ctx&&buses[owner.id])bus(owner);}
  function renderDeviceDock(){var root=$("deviceDock"),owner=selectedOwner(),scope=sel.kind==="master"?"master":sel.kind==="return"?"return":"track";if(!root)return;$("deviceTitle").textContent=owner?(scope==="master"?"Master":owner.name):"Select a track or Master";var panel=$("deviceRack");root.querySelector(".dock-head .chain-top")?.remove();if(!owner){if(panel._tunerTimer)clearInterval(panel._tunerTimer);panel.innerHTML='<div class="chain-empty">Select a channel to edit its effects</div>';panel.ondrop=panel.ondragover=null;fitDeviceDock();return;}D.rackPanel(panel,owner,project,scope,function(){refreshOwner(owner,scope);renderMixer();},function(){renderSide();renderDeviceDock();renderMixer();});var actions=panel.querySelector(".chain-top");if(actions)root.querySelector(".dock-head").insertBefore(actions,root.querySelector(".dock-shortcuts"));fitDeviceDock();}
  function openMaster(){sel.kind="master";sel.id="master";openInsp('<div class="top"><h3>Master</h3><button class="btn" id="ix">Close</button></div><p>Master output and effects are in the mixer and device dock.</p>');$("ix").onclick=closeInsp;document.querySelectorAll(".lane.sel").forEach(function(x){x.classList.remove("sel")});highlightMixer();renderDeviceDock();}
  function compactScore(t){var insp=$("insp"),tabs=document.createElement("nav"),sections={},current="mix";tabs.className="score-detail-tabs";var labels={mix:"Track",sound:"Source",rules:"Rules",env:"Automation",mod:"LFO",notes:"Notes",actions:"Actions"};Object.keys(labels).forEach(function(k){var b=document.createElement("button");b.className="btn";b.title=labels[k];b.textContent=labels[k];b.dataset.tab=k;tabs.append(b);var d=document.createElement("div");d.className="compact-section";d.dataset.section=k;sections[k]=d;});
    var nodes=Array.from(insp.children),map={"Sound":"sound","Playback / tempo":"mix","Mix":"mix","When it can play":"rules","Sample automation":"env","Modulation":"mod","Notes":"notes","Effects":"effects","Actions":"actions"};nodes.forEach(function(n,i){if(i===0)return;if(n.tagName==="H4"){current=map[n.textContent]||current;n.hidden=true;}if(sections[current])sections[current].append(n);else n.remove();});insp.append(tabs);Object.values(sections).forEach(function(d){insp.append(d)});var b=document.createElement("div");var redraw=function(){compactShow(scoreDetail);};
    function compactShow(k){scoreDetail=k;scoreDeviceScope="track";Object.keys(sections).forEach(function(key){sections[key].hidden=key!==k});tabs.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.tab===k)});if(k==="trackfx"){var scope="track";D.rackPanel(b,t,project,scope,function(){changed();if(scope==="track"&&ctx&&buses[t.id])bus(t)},function(){renderSide();compactShow(k)})}if(k==="env")E.mount($("trackEnvelope"),t,project,changed,{entry:true,peaks:function(){return peaks[t.id]}});}
    tabs.querySelectorAll("button").forEach(function(b){b.onclick=function(){compactShow(b.dataset.tab)}});var defaults={tSourceBpm:"",tRate:playbackConfig({}).rate,tPitch:0,tLateMove:playbackConfig({}).lateMove,tLateRate:playbackConfig({}).lateRate,tVol:80,tCh:100,tMin:0,tMax:999,tIMin:0,tIMax:100,modPitchDepth:modulationConfig({}).pitchDepth,modPitchPeriod:modulationConfig({}).pitchPeriod,modVolumeDepth:modulationConfig({}).volumeDepth,modVolumePeriod:modulationConfig({}).volumePeriod,modPeriodVariance:modulationConfig({}).periodVariance};
    Object.keys(defaults).forEach(function(id){var el=$(id);if(el)el.dataset.default=defaults[id]});
    var fxDefaults=fxOff();insp.querySelectorAll("input[data-fx][type=range]").forEach(function(el){el.dataset.default=fxDefaults[el.dataset.fx][el.dataset.p]});
    ["mix","mod","rules"].forEach(function(k){D.knobs(sections[k])});compactShow(sections[scoreDetail]?scoreDetail:"mix");
  }
  function openTrack(t, fromSelection) {
    if (!t) { return; }
    sel.kind = "track"; sel.id = t.id;highlightMixer();var strip=Array.from(document.querySelectorAll("[data-strip]")).find(function(x){return x.dataset.strip===t.id});if(strip){var r=strip.getBoundingClientRect(),box=$("mixerChannels").getBoundingClientRect();if(r.left<box.left||r.right>box.right)strip.scrollIntoView({block:"nearest",inline:"nearest"});}
    document.querySelectorAll(".lane").forEach(function (x) { x.classList.toggle("sel", x.dataset.t === t.id); });
    renderDeviceDock();
    var pb=playbackConfig(t),mod=modulationConfig(t);
    var src = sourceOf(t), groups = cfg.groups.map(function (g) { return '<option value="' + g.id + '"' + (g.id === t.group ? " selected" : "") + ">" + esc(g.name) + "</option>"; }).join("");
    var h = '<div class="top"><h3>' + esc(t.name) + '</h3><button class="btn" id="ix">Close</button></div>' +
      '<div class="row"><button class="btn' + (queued[t.id] ? " qon" : "") + '" id="tQ">' + (queued[t.id] ? "Queued" : "Queue next") + '</button><button class="btn" id="tSolo">Preview</button><button class="btn sample-loop" id="tLoop" aria-label="Loop sample" aria-pressed="'+!!t.loop+'">↻ Loop</button></div>' +
      '<div class="fld"><span>Name</span><input type="text" id="tName" value="' + esc(t.name) + '"></div>' +
      '<div class="fld"><span>Group</span><select id="tGroup">' + groups + "</select></div>" +
      '<div class="fld"><span>Color</span><div class="row"><input type="color" id="tCol" value="' + esc(tcolor(t)) + '"><button class="btn" id="tColReset">Auto color</button></div></div>' +
      "<h4>Sound</h4>" +
      '<div class="fld"><span>File name</span><input type="text" id="tFile" value="' + esc(t.file) + '" spellcheck="false"></div>' +
      '<div class="fld"><span>Dropbox link</span><input type="text" id="tUrl" value="' + esc(t.url || "") + '" placeholder="Optional" spellcheck="false"></div>' +
      '<p class="note">Playing from: <b>' + esc(src) + "</b>. The connected folder wins, then files kept in this browser, then the Dropbox link.</p>" +
      "<h4>Playback / tempo</h4>" +
      '<div class="fld"><span>Source BPM</span><input type="number" id="tSourceBpm" min="20" max="400" step="0.1" placeholder="Group tempo" value="'+(pb.sourceBpm||"")+'"></div>' +
      '<div class="fld"><span>Source bars</span><div class="pair">'+num("tSourceBars",pb.sourceBars||"",0.5,0.5)+'<button class="btn" id="tEstimateBpm">Estimate BPM</button></div></div>' +
      '<div class="fld"><span>Sections (bars)</span><div class="pair">'+num("tSectionBars",t.sectionBars||4,1,1,128)+'<button class="btn" id="tSections">Auto sections</button></div></div><div class="row"><button class="btn" id="tSafeGrid" title="Use source timing as the group clock; allow transitions at section boundaries">Use safe grid</button><button class="btn" id="tClearSections">Clear</button></div>' +
       '<div class="fld"><span>Timing</span><input type="checkbox" id="tFollow" hidden '+(pb.mode!=="free"?" checked":"")+'><select id="tSyncMode" aria-label="Track timing mode"><option value="grid" '+(pb.mode==="grid"?"selected":"")+'>Grid lock</option><option value="free" '+(pb.mode==="free"?"selected":"")+'>Free speed</option>'+(pb.mode==="legacy"?'<option value="legacy" selected>Original timing</option>':'')+'</select></div>' +
      '<div class="fld"><span>Speed</span><div class="pair">'+num("tRate",pb.rate,0.05,0.25,4)+' ×</div></div>' +
      '<div class="fld"><span>Pitch (semitones)</span>'+num("tPitch",pb.pitch,.1,-24,24)+'</div><div class="fld"><span>Warp</span><label class="row"><input type="checkbox" id="tWarp"'+(pb.warp?" checked":"")+'> Independent pitch / speed</label></div>' +
      '<div class="fld"><span>Reverse</span><label class="row"><input type="checkbox" id="tReverse"'+(pb.reverse?" checked":"")+'> Play backwards</label></div>' +
      '<div class="fld"><span>Later in progression</span><label class="row"><input type="checkbox" id="tLate"'+(pb.late?" checked":"")+'> Change playback</label></div>' +
      '<div id="tLateFields"'+(pb.late?"":" hidden")+'><div class="fld"><span>From '+esc(progressLabel())+'</span>'+num("tLateMove",pb.lateMove,1,0,999)+'</div><div class="fld"><span>Later speed</span><div class="pair">'+num("tLateRate",pb.lateRate,0.05,0.25,4)+' ×</div></div><div class="fld"><span>Later reverse</span><label class="row"><input type="checkbox" id="tLateReverse"'+(pb.lateReverse?" checked":"")+'> Play backwards</label></div></div>' +
       '<p class="note">Grid lock follows source BPM when known, with ¼×, ½×, 1×, 2× or 4× speed at the next bar. Free speed is independent. Warp separates speed and pitch. Turn Warp off for tape-style resampling; preview uses manual speed.</p>' +
      "<h4>Mix</h4>" +
      '<div class="fld"><span>Volume</span>' + slider("tVol", Math.round(t.vol * 100), 0, 150, "") + "</div>" +
      '<div class="fld"><span>Entry chance</span>' + num("tCh", t.chance, 0.1, 0, 100) + '<span class="visually-hidden" id="tChOut">' + t.chance + '%</span>' + "</div>" +
      "<h4>When it can play</h4>" +
      '<div class="fld"><span>' + esc(progressLabel()) + ' range</span><div class="pair">' + num("tMin", t.minMove, 1, 0) + " to " + num("tMax", t.maxMove, 1, 0) + "</div></div>" +
      '<div class="fld"><span>Intensity</span><div class="pair">' + num("tIMin", t.minInt, 1, 0, 100) + " to " + num("tIMax", t.maxInt, 1, 0, 100) + "</div></div>" +
      '<div class="fld"><span>Safe entry</span><select id="tEntryInterval" title="Only launch at these sample bar boundaries when source bars are known">'+intervalOptions(ENTRY_INTERVALS.map(x=>x[0]==="sections"?[x[0],"Sections ("+(t.sectionBars||"—")+")"]:x),entryInterval(t))+'</select></div>'+
      '<div class="fld" id="tEntryMarkersRow"'+(entryInterval(t)==="markers"?"":" hidden")+'><span>Safe bars</span><input id="tEntryMarkers" type="text" placeholder="1, 5, 9" title="1-based safe bar numbers within this sample" value="'+esc((t.entryMarkers||[]).join(", "))+'"></div>'+
      '<div class="fld"><span>Chance interval</span><select id="tProbabilityInterval" title="How often an eligible inactive track rolls its chance">'+intervalOptions(CHANCE_INTERVALS,probabilityInterval(t))+'</select></div>'+
      '<div class="fld"><span>Tags</span><div class="tagedit" id="tTags"></div></div>' +
      '<h4>Sample automation</h4><div id="trackEnvelope"></div>' + "<h4>Modulation</h4>" +
      '<div class="fx"><div class="h"><span>Pitch LFO</span><label class="switch"><input type="checkbox" id="modPitchOn" aria-label="Enable pitch LFO"'+(mod.pitchOn?" checked":"")+'><span></span></label></div>'+
      '<div class="fld"><span>Waveform</span><select id="modPitchType" aria-label="Pitch LFO waveform">'+lfoOptions(mod.pitchType)+'</select></div>'+
      '<div class="fld"><span>Depth</span><div class="pair">'+num("modPitchDepth",mod.pitchDepth,0.1,0,100)+' ± cents</div></div>'+
      '<div class="fld"><span>Cycle length</span><div class="pair">'+num("modPitchPeriod",mod.pitchPeriod,0.25,0.25,180)+' sec</div></div></div>'+
      '<div class="fx"><div class="h"><span>Volume LFO</span><label class="switch"><input type="checkbox" id="modVolumeOn" aria-label="Enable volume LFO"'+(mod.volumeOn?" checked":"")+'><span></span></label></div>'+
      '<div class="fld"><span>Waveform</span><select id="modVolumeType" aria-label="Volume LFO waveform">'+lfoOptions(mod.volumeType)+'</select></div>'+
      '<div class="fld"><span>Depth</span><div class="pair">'+num("modVolumeDepth",mod.volumeDepth,0.5,0,50)+' ± %</div></div>'+
      '<div class="fld"><span>Cycle length</span><div class="pair">'+num("modVolumePeriod",mod.volumePeriod,0.25,0.25,180)+' sec</div></div></div>'+
      '<div class="fld"><span>Random phase</span><label class="row"><input type="checkbox" id="modRandomPhase"'+(mod.randomPhase?" checked":"")+'> Each playback</label></div>'+
      '<div class="fld"><span>Cycle variance</span><div class="pair">'+num("modPeriodVariance",mod.periodVariance,1,0,50)+' ± %</div></div>'+
      '<p class="note">New settings apply when the fragment next starts or is previewed. Random waveforms create a fresh eight-step pattern each start; the cycle repeats while the fragment plays.</p>'+
      "<h4>Effects</h4>";
    Object.keys(FX_KINDS).forEach(function (k) {
      var f = t.fx[k];
      h += '<div class="fx module"><div class="h">' + FX_KINDS[k] + '<label class="switch"><input type="checkbox" data-fx="' + k + '" data-p="on"' + (f.on ? " checked" : "") + "><span></span></label></div>" +
        '<div class="sl">Chance<input type="range" min="0" max="100" value="' + f.chance + '" data-fx="' + k + '" data-p="chance"><output>' + f.chance + "%</output></div>" +
        '<div class="sl">Max wet<input type="range" min="0" max="100" value="' + f.max + '" data-fx="' + k + '" data-p="max"><output>' + f.max + "%</output></div>" +
        '<div class="sl">Fade in<input type="range" min="0" max="30" step="0.5" value="' + f.ramp + '" data-fx="' + k + '" data-p="ramp"><output>' + f.ramp + "s</output></div>" +
        '<div class="meter" data-m="' + k + '"><i></i></div></div>';
    });
    h += '<h4>Notes</h4><textarea id="tNotes" class="track-notes" aria-label="Track notes" placeholder="Ideas, reminders, sound design…">'+esc(t.notes||"")+'</textarea><h4>Actions</h4><div class="row"><button class="btn" id="tDup">Duplicate</button><button class="btn danger" id="tDel">Delete sound</button></div>';
    openInsp(h);
    $("ix").onclick = closeInsp;
    $("tNotes").oninput=function(){t.notes=this.value;changed();};
    var relane = function () { renderMain(); document.querySelectorAll(".lane").forEach(function (x) { x.classList.toggle("sel", x.dataset.t === t.id); }); };
    $("tQ").onclick = function () { queueTrack(t); this.classList.toggle("qon", !!queued[t.id]); this.textContent = queued[t.id] ? "Queued" : "Queue next"; };
    $("tSolo").onclick=function(){preview(t)};$("tLoop").onclick=function(){toggleSampleLoop(t)};paintPreview();
    E.mount($("trackEnvelope"),t,project,changed,{entry:true,peaks:function(){return peaks[t.id]}});
    function saveModulation(){
      t.modulation=modulationConfig({modulation:{pitchOn:$("modPitchOn").checked,pitchType:$("modPitchType").value,pitchDepth:$("modPitchDepth").value,pitchPeriod:$("modPitchPeriod").value,volumeOn:$("modVolumeOn").checked,volumeType:$("modVolumeType").value,volumeDepth:$("modVolumeDepth").value,volumePeriod:$("modVolumePeriod").value,randomPhase:$("modRandomPhase").checked,periodVariance:$("modPeriodVariance").value}});
      $("modPitchDepth").value=t.modulation.pitchDepth;$("modPitchPeriod").value=t.modulation.pitchPeriod;$("modVolumeDepth").value=t.modulation.volumeDepth;$("modVolumePeriod").value=t.modulation.volumePeriod;$("modPeriodVariance").value=t.modulation.periodVariance;
      changed();relane();
    }
    ["modPitchOn","modPitchType","modPitchDepth","modPitchPeriod","modVolumeOn","modVolumeType","modVolumeDepth","modVolumePeriod","modRandomPhase","modPeriodVariance"].forEach(function(id){$(id).onchange=saveModulation;});
    function savePlayback() {
      var old=playbackConfig(t), source=+$("tSourceBpm").value,bars=+$("tSourceBars").value,mode=$("tSyncMode").value;
      t.playback={warp:$("tWarp").checked,pitch:lfoNumber($("tPitch").value,-24,24,0),syncMode:mode,rate:mode==="grid"?snapRate(boundedRate($("tRate").value,old.rate)):boundedRate($("tRate").value,old.rate),reverse:$("tReverse").checked,syncSource:mode==="grid"||(mode==="legacy"&&old.follow),sourceBpm:source>=20&&source<=400?source:0,sourceBars:bars>0&&Number.isFinite(bars)?bars:0,late:$("tLate").checked,lateMove:Math.max(0,Math.min(999,Math.floor(+$("tLateMove").value||0))),lateRate:mode==="grid"?snapRate(boundedRate($("tLateRate").value,old.lateRate)):boundedRate($("tLateRate").value,old.lateRate),lateReverse:$("tLateReverse").checked};
      $("tRate").value=t.playback.rate;$("tLateRate").value=t.playback.lateRate;$("tLateMove").value=t.playback.lateMove;
      $("tSourceBpm").value=t.playback.sourceBpm||"";$("tSourceBars").value=t.playback.sourceBars||"";
      $("tLateFields").hidden=!t.playback.late;changed();requestRateChange(t);relane();
    }
    ["tSourceBpm","tSourceBars","tSyncMode","tRate","tPitch","tWarp","tReverse","tLate","tLateMove","tLateRate","tLateReverse"].forEach(function(id){$(id).onchange=savePlayback;});
    $("tSections").onclick=function(){var pb=playbackConfig(t);if(!pb.sourceBars||!pb.sourceBpm){toast("Enter source BPM and bars first.");return;}t.sectionBars=Math.max(1,Math.min(128,Math.floor(+$("tSectionBars").value||4)));t.entryInterval="sections";if($("tEntryInterval"))$("tEntryInterval").value="sections";changed();relane();};
    $("tClearSections").onclick=function(){delete t.sectionBars;changed();relane();};
    $("tSafeGrid").onclick=function(){var p=playbackConfig(t),g=G(t.group);if(!g||g.free||!p.sourceBpm||!p.sourceBars){toast("Set source BPM and bars in a timed group first.");return;}var dur=bufs[t.id]?.duration||t._dur;if(!dur){load(t).then(function(b){if(b&&$("tSafeGrid")&&sel.id===t.id)$("tSafeGrid").click();else toast("Source duration unavailable.");});return;}var expected=p.sourceBars*quarterBeats(g)*60/p.sourceBpm;if(dur&&Math.abs(dur-expected)>Math.max(.4,dur*.03)){toast("Source BPM and bars disagree with the audio length.");return;}if(playing||pv){toast("Stop playback before changing the safe grid.");return;}t.sectionBars=Math.max(1,Math.min(128,Math.floor(+$("tSectionBars").value||4)));g.bars=p.sourceBars;g.bpm=p.sourceBpm;g.clockMode="tempo";g.quant=t.sectionBars;g.sectionGrid=true;changed();relane();toast("Safe group transitions every "+g.quant+" bars.");};
    $("tEstimateBpm").onclick=function(){
      var bars=+$("tSourceBars").value;if(!Number.isFinite(bars)||bars<=0){toast("Enter how many bars are in the source sample.");return;}
      var group=G(t.group)||{}, key=t.id;
      var work=t._dur|| (bufs[t.id]&&bufs[t.id].duration);
      var estimate=function(duration){var bpm=Math.round(bars*quarterBeats(group)*60/duration*10)/10;if(!Number.isFinite(bpm)||bpm<20||bpm>400){toast("Estimated BPM is outside 20–400. Check source bars.");return;}
        if(sel.kind==="track"&&sel.id===key&&$("tSourceBpm")){$("tSourceBpm").value=bpm;savePlayback();toast("Estimated source tempo: "+bpm+" BPM");}};
      if(work){estimate(work);}else{load(t).then(function(b){if(b){estimate(b.duration);}else{toast("Couldn't measure the audio duration.");}});}
    };
    bindNum("tName", t, "name", function () { $("insp").querySelector("h3").textContent = t.name; var n = document.querySelector('.lane[data-t="' + t.id + '"] .tn'); if (n) { relane(); } });
    $("tGroup").onchange = function () { if (live[t.id] && ctx) { stopTrack(t.id, ctx.currentTime, 0.3); } t.group = this.value; changed(); renderSide(); renderMain(); };
    $("tCol").addEventListener("input", function () { t.color = this.value; changed(); relane(); });
    $("tColReset").onclick = function () { t.color = ""; changed(); $("tCol").value = tcolor(t); relane(); };
    $("tFile").addEventListener("change", function () { t.file = this.value.trim(); delete bufs[t.id]; delete peaks[t.id]; delete t._dur; changed(); relane(); warmQueue = null; warmAll(); });
    $("tUrl").addEventListener("change", function () { t.url = this.value.trim(); if (t.url && !t.file) { t.file = nameFromUrl(t.url); $("tFile").value = t.file; } delete bufs[t.id]; delete peaks[t.id]; delete t._dur; changed(); relane(); warmQueue = null; warmAll(); });
    $("tVol").oninput = function () { setTrackGain(t,+this.value/100); $("tVolOut").textContent=this.value; };
    $("tVol").onchange = relane;
    $("tCh").oninput = function () { if (this.value === "" || !Number.isFinite(+this.value) || +this.value < 0 || +this.value > 100) { return; } t.chance = +this.value; $("tChOut").textContent = this.value + "%"; changed(); };
    $("tCh").onchange = function () { this.value = t.chance; relane(); };
    $("tEntryInterval").onchange=function(){t.entryInterval=this.value;$("tEntryMarkersRow").hidden=this.value!=="markers";clearEntry(t);wasIn[t.id]=false;changed();relane();};
    $("tProbabilityInterval").onchange=function(){t.probabilityInterval=this.value;delete lastChanceBar[t.id];changed();relane();};
    $("tEntryMarkers").onchange=function(){t.entryMarkers=Array.from(new Set(this.value.split(/[ ,;]+/).map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=999))).sort((a,b)=>a-b);this.value=t.entryMarkers.join(", ");clearEntry(t);wasIn[t.id]=false;changed();relane();};

    ["tMin", "tMax", "tIMin", "tIMax"].forEach(function (id, i) { bindNum(id, t, ["minMove", "maxMove", "minInt", "maxInt"][i], null, true); $(id).addEventListener("change", relane); });
    function paintTags() {
      $("tTags").innerHTML = (t.tags || []).map(function (x, i) { return '<span class="tag" data-i="' + i + '" title="Remove">' + esc(x) + "</span>"; }).join("") + '<input id="tTagIn" placeholder="Add tag">';
      $("tTags").querySelectorAll(".tag").forEach(function (s) { s.onclick = function () { t.tags.splice(+s.dataset.i, 1); changed(); paintTags(); relane(); }; });
      $("tTagIn").onkeydown = function (e) { if (e.key === "Enter" && this.value.trim()) { t.tags = t.tags || []; t.tags.push(this.value.trim()); changed(); paintTags(); relane(); $("tTagIn").focus(); } };
    }
    paintTags();
    $("insp").querySelectorAll("[data-fx]").forEach(function (el) {
      el.addEventListener(el.type === "checkbox" ? "change" : "input", function () {
        var f = t.fx[el.dataset.fx], p = el.dataset.p;
        f[p] = el.type === "checkbox" ? el.checked : +el.value;
        var out=el.closest(".sl") && el.closest(".sl").querySelector("output"); if(out){out.textContent=el.value+(p==="ramp"?"s":"%");}
        changed();
      });
      el.addEventListener("change", relane);
    });
    $("tDup").onclick = function () { var nt = clone(t); nt.id = uid(); nt.color = ""; delete nt.autoColor; nt.name = t.name + " copy"; cfg.tracks.splice(cfg.tracks.indexOf(t) + 1, 0, nt); changed(); renderMain(); renderSide(); openTrack(nt); warmAll(); };
    confirmTap($("tDel"), "Tap again to delete", function () { if (live[t.id] && ctx) { stopTrack(t.id, ctx.currentTime, 0.3); } cfg.tracks.splice(cfg.tracks.indexOf(t), 1); delete queued[t.id]; changed(); closeInsp(); renderMain(); renderSide(); });
    compactScore(t);if(fromSelection&&window.innerWidth<=1000){$("insp").classList.remove("open");$("scrim").hidden=$("sheet").hidden;}
  }
  /* Preview one sound by itself, outside the engine. */
  var pv = null, previewGeneration=0;
  function paintPreview(){
    document.querySelectorAll("[data-preview]").forEach(function(btn){var on=pv&&pv.id===btn.dataset.preview;btn.textContent=on?(pv.src?"■":"…"):"▶";btn.classList.toggle("on",!!on);btn.setAttribute("aria-label",(on?"Stop preview ":"Preview ")+(byId(btn.dataset.preview)||{}).name);});
    document.querySelectorAll("[data-loop]").forEach(function(btn){var t=byId(btn.dataset.loop),on=!!(t&&t.loop);btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",String(on));});
    if($("tSolo")&&sel.kind==="track"){var on=pv&&pv.id===sel.id;$("tSolo").textContent=on?(pv.src?"Stop preview":"Cancel preview"):"Preview";}
    if($("tLoop")&&sel.kind==="track"){var t=byId(sel.id),on=!!(t&&t.loop);$("tLoop").classList.toggle("on",on);$("tLoop").setAttribute("aria-pressed",String(on));}
    if(!playing)setPlayUI(!!pv&&!paused);
  }
  function stopPreview(){
    ++previewGeneration;var old=pv;pv=null;
    if(old&&old.src){try{old.src.stop()}catch(e){}}
    if(old)paintPreview();
  }
  function toggleSampleLoop(t){
    if(!t)return;var restart=pv&&pv.id===t.id;
    if(restart)stopPreview();
    t.loop=!t.loop;changed();paintPreview();
    if(restart)preview(t);
    else if(playing)toast("Sample loop changes at its next launch.");
  }
  function preview(t) {
    if(!t)return;
    if(pv&&pv.id===t.id){stopPreview();setStatus("Ready");return;}
    if(playing||paused)stop();else stopPreview();
    ensureCtx(); if (ctx.state === "suspended") { ctx.resume(); } iosUnlock();
    var generation=++previewGeneration;pv={id:t.id,src:null};paintPreview();setStatus("Loading "+t.name);
    load(t).then(async function(b){
      await warpReady;if(generation!==previewGeneration||!pv||pv.id!==t.id)return;
      if(!b){stopPreview();setStatus("Ready");toast("That sound didn't load");return;}
      refreshMaster(true);ensureReturns(true);var pb=playbackConfig(t),settings={rate:pb.rate,reverse:pb.reverse,warp:pb.warp,pitch:pb.pitch*100};
      var s=sourceFor(t,audioFor(D.granular(ctx,b,D.chain(t,project,"track"),Math.random()),settings.reverse),settings),g=ctx.createGain();g.gain.value=t.vol;
      var at=ctx.currentTime+.02,modulation=attachModulation(t,s,g,at),insert=ctx.createGain(),clipFx=D.attach(ctx,insert,bus(t,true).entry,[]),envelope=E.apply(ctx,t,project,s,g,insert,at,b.duration/settings.rate,{reverse:settings.reverse,loop:s.loop,pitchBase:settings.pitch,limit:600});
      pv.src=s;pv.g=g;paintPreview();setStatus("Preview · "+t.name+" · "+settings.rate+"×");
      s.onended=function(){setTimeout(function(){clipFx.dispose()},5500);envelope.dispose();modulation.dispose();try{s.disconnect();g.disconnect()}catch(e){}if(pv&&pv.src===s){pv=null;paused=false;paintPreview();setStatus("Ready");}};
      s.start(at);
    }).catch(function(e){if(generation===previewGeneration){stopPreview();setStatus("Ready");toast("Preview failed: "+e.message)}});
  }

  /* ---------- Sheets: sources, add sounds, ask ---------- */
  function openSheet(html) { $("sheet").innerHTML = html; $("sheet").hidden = false; $("scrim").hidden = false; }
  function closeSheet() { $("sheet").hidden = true; $("scrim").hidden = window.innerWidth > 1000 || !$("insp").classList.contains("open"); }
  function toast(s) { var t = $("toast"); t.textContent = s; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(function () { t.hidden = true; }, 2600); }
  function ask(title, value, okLabel) {
    return new Promise(function (res) {
      openSheet("<h3>" + esc(title) + '</h3><div class="fld" style="grid-template-columns:1fr"><input type="text" id="askIn" value="' + esc(value || "") + '"></div><div class="row"><button class="btn cy" id="askOk">' + esc(okLabel || "Save") + '</button><button class="btn" id="askNo">Cancel</button></div>');
      var i = $("askIn"); i.focus(); i.select();
      var done = function (v) { closeSheet(); res(v); };
      $("askOk").onclick = function () { done(i.value.trim() || null); }; $("askNo").onclick = function () { done(null); };
      i.onkeydown = function (e) { if (e.key === "Enter") { done(i.value.trim() || null); } };
    });
  }
  function counts() { var c = { Folder: 0, Dropbox: 0, Demo: 0, "This browser": 0, Missing: 0 }; cfg.tracks.forEach(function (t) { c[sourceOf(t)]++; }); return c; }
  function paintSources() {
    var c = counts(), led = $("srcLed"), txt;
    if (folder.needsPermission) { txt = "Reconnect " + folder.name; led.className = "led warn"; }
    else if (c.Missing) { txt = c.Missing + " missing"; led.className = "led warn"; }
    else if (folder.name) { txt = folder.name; led.className = "led ok"; }
    else if (c.Dropbox) { txt = "Dropbox"; led.className = "led ok"; }
    else if (c.Demo) { txt = "Demo sounds"; led.className = "led ok"; }
    else { txt = "Sounds"; led.className = "led"; }
    $("srcText").textContent = txt;
  }
  $("srcChip").onclick = function () { if (folder.needsPermission) { reconnectFolder(); } else { sourcesSheet(); } };
  function sourcesSheet() {
    var c = counts(), missing = cfg.tracks.filter(function (t) { return sourceOf(t) === "Missing"; });
    var h = "<h3>Sounds</h3><p class=\"note\">Sounds are matched to files by name. Connect the folder that holds them, or paste Dropbox share links.</p>" +
      "<h4>Folder on this computer</h4><div class=\"row\"><button class=\"btn cy\" id=\"sFolder\">" + (folder.name ? "Change folder" : "Connect folder") + "</button><span class=\"note\">" +
      (folder.name ? esc(folder.name) + ": " + Object.keys(folder.files).length + " audio files, " + c.Folder + " in use" : "Not connected") + "</span></div>" +
      (window.showDirectoryPicker ? "" : "<p class=\"note\">This browser forgets the folder when you close the tab, so you'll connect it again next time. Chrome and Edge remember it.</p>") +
      "<h4>Dropbox</h4><p class=\"note\">In Dropbox, use Share, then Copy link on each file, and paste the links here, one per line. Links whose file name matches a sound get attached to it; the rest become new sounds in " + esc((G(sel.group) || {}).name || "this group") + ".</p>" +
      '<textarea id="sDbx" placeholder="https://www.dropbox.com/scl/fi/…/Part-1.mp3?rlkey=…"></textarea><div class="row" style="margin-top:8px"><button class="btn cy" id="sDbxGo">Add links</button></div>' +
      "<h4>Status</h4><p class=\"note\">" + ["Folder", "Dropbox", "This browser", "Demo", "Missing"].filter(function (k) { return c[k]; }).map(function (k) { return k + ": " + c[k]; }).join("<br>") + "</p>" +
      (missing.length ? '<p class="note">Missing: ' + missing.map(function (t) { return esc(t.file || t.name); }).join(", ") + "</p>" : "") +
      '<div class="row" style="margin-top:14px"><button class="btn" id="sClose">Done</button></div>';
    openSheet(h);
    $("sFolder").onclick = function () { closeSheet(); connectFolder(); };
    $("sClose").onclick = closeSheet;
    $("sDbxGo").onclick = function () {
      var links = $("sDbx").value.split(/\s+/).filter(function (x) { return /^https?:\/\//.test(x); }), attached = 0, added = 0;
      links.forEach(function (u) {
        var name = nameFromUrl(u), k = fileKey(name), hit = cfg.tracks.filter(function (t) { return fileKey(t.file) === k; });
        if (hit.length) { hit.forEach(function (t) { t.url = u; delete peaks[t.id]; delete bufs[t.id]; }); attached++; }
        else if (k) { var g = G(sel.group); var t = newTrack(name.replace(AUDIO_EXT, ""), name, g && g.id || cfg.groups[0].id); t.url = u; cfg.tracks.push(t); added++; }
      });
      changed(); closeSheet(); renderSide(); afterSourcesChanged();
      toast((attached ? attached + " linked" : "") + (attached && added ? ", " : "") + (added ? added + " added" : "") || "No links found");
    };
  }
  function addSoundsSheet(g) {
    var used = {}; cfg.tracks.forEach(function (t) { used[fileKey(t.file)] = true; });
    var free = Object.keys(folder.files).filter(function (k) { return !used[k]; }).sort();
    var h = "<h3>Add sounds to " + esc(g.name) + "</h3>" +
      (folder.name ? "<h4>From " + esc(folder.name) + "</h4>" + (free.length ? '<div id="fList">' + free.map(function (k) { return '<label class="row" style="padding:3px 0"><input type="checkbox" value="' + esc(k) + '"> <span class="mono" style="font-size:12px">' + esc(folder.files[k].name) + "</span></label>"; }).join("") + "</div>" : '<p class="note">Every file in the folder is already in the project.</p>')
        : '<p class="note">Connect a folder to pick from it, or add files from your computer. Added files are kept in this browser.</p>') +
      '<div class="row" style="margin-top:14px">' + (free.length ? '<button class="btn cy" id="aGo">Add selected</button><button class="btn" id="aAll">Select all</button>' : "") +
      (folder.name ? "" : '<button class="btn cy" id="aFolder">Connect folder</button>') + '<button class="btn" id="aFiles">Add files</button><button class="btn" id="aNo">Cancel</button></div>';
    openSheet(h);
    $("aNo").onclick = closeSheet;
    $("aFiles").onclick = function () { addTarget = g; $("addFiles").click(); };
    if ($("aFolder")) { $("aFolder").onclick = function () { closeSheet(); connectFolder(); }; }
    if ($("aAll")) { $("aAll").onclick = function () { $("fList").querySelectorAll("input").forEach(function (i) { i.checked = true; }); }; }
    if ($("aGo")) {
      $("aGo").onclick = function () {
        var picks = Array.prototype.filter.call($("fList").querySelectorAll("input"), function (i) { return i.checked; });
        picks.forEach(function (i) { var f = folder.files[i.value]; cfg.tracks.push(newTrack(f.name.replace(AUDIO_EXT, ""), f.name, g.id)); });
        changed(); closeSheet(); renderSide(); renderMain(); paintSources(); warmAll(); toast(picks.length + " added to " + g.name);
      };
    }
  }
  var addTarget = null;
  function addFileObjects(files, g) {
    var list = Array.prototype.filter.call(files, function (f) { return AUDIO_EXT.test(f.name) || /^audio\//.test(f.type); });
    if (!list.length) { return; }
    Promise.all(list.map(function (f) { var k = fileKey(f.name); return dbPut("audio", "file:" + k, f).then(function (ok) { if (ok) { idbNames["file:" + k] = true; } }); })).then(function () {
      list.forEach(function (f) { if (!cfg.tracks.some(function (t) { return fileKey(t.file) === fileKey(f.name) && t.group === g.id; })) { cfg.tracks.push(newTrack(f.name.replace(AUDIO_EXT, ""), f.name, g.id)); } });
      changed(); closeSheet(); renderSide(); renderMain(); paintSources(); warmAll(); toast(list.length + " added to " + g.name);
    });
  }
  $("addFiles").addEventListener("change", function () { addFileObjects(this.files, addTarget || G(sel.group)); this.value = ""; });
  $("main").addEventListener("dragover", function (e) { e.preventDefault(); });
  $("main").addEventListener("drop", function (e) { e.preventDefault(); if (e.dataTransfer && e.dataTransfer.files.length) { addFileObjects(e.dataTransfer.files, G(sel.group)); } });

  /* ---------- Project files + presets ---------- */
  function paintProject() {
    $("projName").value = project.name;
    $("tempoDelta").value = cfg.masterBpm||""; paintLoop();paintProgress();$("master").value=cfg.masterLevel??80;syncGainFader($("master"));$("masterOut").textContent=mixerDb(+$("master").value/100);if(masterFader){masterFader.gain.value=+$("master").value/100;refreshMaster();ensureReturns();}
    $("preset").innerHTML = project.presets.map(function (p, i) { return '<option value="' + i + '"' + (i === project.active ? " selected" : "") + ">" + esc(p.name) + "</option>"; }).join("") +
      '<option value="new">Save as new preset</option><option value="rename">Rename preset</option>' + (project.presets.length > 1 ? '<option value="delete">Delete this preset</option>' : "");
  }
  $("projName").addEventListener("input", function () { project.name = this.value; changed(); document.title = project.name + " · REACT"; });
  $("preset").addEventListener("change", function () {
    var v = this.value, el = this;
    if (v === "new") {
      ask("Name the new preset", cfg.name + " 2", "Save preset").then(function (n) {
        if (n) { var p = clone(cfg); p.name = n; project.presets.push(p); switchPreset(project.presets.length - 1); toast("Saved preset " + n); } else { paintProject(); }
      });
    } else if (v === "rename") {
      ask("Rename preset", cfg.name).then(function (n) { if (n) { cfg.name = n; changed(); } paintProject(); });
    } else if (v === "delete") {
      ask("Type DELETE to remove " + cfg.name, "", "Delete").then(function (n) {
        if (n === "DELETE") { project.presets.splice(project.active, 1); switchPreset(Math.max(0, project.active - 1)); } else { paintProject(); }
      });
    } else { switchPreset(+v); }
    el.blur();
  });
  function switchPreset(i) {
    var was = playing; stopPreview(); if (playing) { stop(); }
    project.active = i; useActive(); changed();
    sel = { kind: "", group: (cfg.groups[0] || {}).id }; peaks = {}; bufs = {}; disposeBuses(); buses = {}; waveCache = {}; warmQueue = null;
    closeInsp(); renderAll(); warmAll();
    logLine("Preset <b>" + esc(cfg.name) + "</b>."); if (was) { setTimeout(play, 50); }
  }
  function projectJSON() {
    var p = clone(project); p.saved = new Date().toISOString();
    p.presets.forEach(function (s) { s.tracks.forEach(function (t) { delete t._dur; }); });
    return JSON.stringify(p, null, 2);
  }
  function safeName() { return (project.name || "score").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") || "score"; }
  function saveProject() {
    var data = projectJSON();
    var done = function () { dirty = false; $("saveBtn").classList.remove("dirty"); toast("Saved " + project.name); };
    if (fileHandle && fileHandle.createWritable) {
      fileHandle.createWritable().then(function (w) { return w.write(data).then(function () { return w.close(); }); }).then(done).catch(function () { fileHandle = null; saveProject(); });
      return;
    }
    if (window.showSaveFilePicker) {
      window.showSaveFilePicker({ suggestedName: safeName() + ".livingscore.json", types: [{ description: "REACT project", accept: { "application/json": [".json"] } }] })
        .then(function (h) { fileHandle = h; saveProject(); }).catch(function (e) { if (e && e.name !== "AbortError") { download(data); done(); } });
      return;
    }
    download(data); done();
  }
  function download(data) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = safeName() + ".livingscore.json";
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function loadProject(p, handle) {
    if (window.reactStudio && !window.reactStudio.canSwitchProject()) { toast("Stop recording before opening a project"); return; }
    if (!validProject(p)) { toast("That file isn't a REACT project"); return; }
    if (window.reactStudio) { window.reactStudio.beforeProjectChange(); }
    stopPreview(); if (playing) { stop(); }
    project = p; fileHandle = handle || null; useActive();
    try { localStorage.setItem(KEY, JSON.stringify(project)); } catch (e) {}
    dirty = false; $("saveBtn").classList.remove("dirty");
    sel = { kind: "", group: (cfg.groups[0] || {}).id }; peaks = {}; bufs = {}; disposeBuses(); buses = {}; waveCache = {}; warmQueue = null;
    closeInsp(); closeSheet(); renderAll(); warmAll(); toast("Opened " + project.name); if (window.reactStudio) { window.reactStudio.projectChanged(); }
  }
  $("openBtn").onclick = function () {
    if (window.showOpenFilePicker) {
      window.showOpenFilePicker({ types: [{ description: "REACT project", accept: { "application/json": [".json"] } }] }).then(function (hs) {
        var h = hs[0]; return h.getFile().then(function (f) { return f.text(); }).then(function (txt) { loadProject(JSON.parse(txt), h); });
      }).catch(function (e) { if (e && e.name !== "AbortError") { toast("Couldn't open that file"); } });
    } else { $("openFile").click(); }
  };
  $("openFile").addEventListener("change", function () {
    var f = this.files[0]; this.value = ""; if (!f) { return; }
    f.text().then(function (txt) { loadProject(JSON.parse(txt)); }).catch(function () { toast("Couldn't read that file"); });
  });
  $("saveBtn").onclick = saveProject;
  $("menuBtn").onclick = function () {
    openSheet('<h3>Project</h3><div class="row" style="flex-direction:column;align-items:stretch">' +
      '<button class="btn" id="mNew">New empty project</button>' +
      '<button class="btn" id="mDemo">Open the Spyre demo</button>' +
      '<button class="btn" id="mSaveAs">Save a copy</button>' +
      '<button class="btn" id="mClose">Close</button></div>' +
      '<p class="note" style="margin-top:14px">Your work is kept in this browser as you go. Save writes a project file you can keep in Dropbox and open on any computer. The sounds stay in your folder or Dropbox; the project only stores names and links.</p>');
    $("mClose").onclick = closeSheet;
    $("mSaveAs").onclick = function () { closeSheet(); fileHandle = null; saveProject(); };
    confirmTap($("mNew"), dirty ? "Unsaved changes. Tap again" : "Tap again to start fresh", function () { loadProject(BLANK()); });
    confirmTap($("mDemo"), dirty ? "Unsaved changes. Tap again" : "Tap again to open it", function () { loadProject(DEMO()); });
  };
  window.addEventListener("beforeunload", function (e) { if (dirty && fileHandle) { e.preventDefault(); e.returnValue = ""; } });
  var rz = null; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { waveCache = {}; cfg.tracks.forEach(function (t) { drawWave(t); }); drawSpectrum(); $("scrim").hidden = $("sheet").hidden && (window.innerWidth > 1000 || !$("insp").classList.contains("open")); }, 150); });

  var deviceFitFrame=0,deviceManualHeight=null;
  function fitDeviceDock(){cancelAnimationFrame(deviceFitFrame);deviceFitFrame=requestAnimationFrame(function(){var body=document.querySelector(".body"),dock=$("deviceDock"),rack=$("deviceRack");if(!body||!dock||!rack)return;var head=dock.querySelector(".dock-head"),content=Array.from(rack.children).reduce((n,e)=>n+e.getBoundingClientRect().height,0),ideal=Math.ceil(head.offsetHeight+content+2);var available=Math.max(head.offsetHeight,body.clientHeight-$("mixer").offsetHeight-70);body.style.setProperty("--deviceH",Math.min(available,deviceManualHeight??Math.max(104,ideal))+"px");});}
  function setupPanes(){var body=document.querySelector(".body");document.querySelectorAll("[data-resize]").forEach(function(bar){var mode=bar.dataset.resize,prop={left:"--groupWidth",right:"--inspectorWidth",mixer:"--mixerH",devices:"--deviceH"}[mode];bar.onpointerdown=function(e){if(e.button!==0)return;e.preventDefault();bar.setPointerCapture(e.pointerId);var x=e.clientX,y=e.clientY,start=mode==="left"?$("side").offsetWidth:mode==="right"?$("insp").offsetWidth:mode==="mixer"?$("mixer").offsetHeight:$("deviceDock").offsetHeight;bar.onpointermove=function(ev){var delta=mode==="left"?ev.clientX-x:mode==="right"?x-ev.clientX:y-ev.clientY;var lo=mode==="left"?120:mode==="right"?200:mode==="mixer"?215:26,hi=mode==="left"||mode==="right"?Math.min(460,innerWidth*.32):Math.max(lo,body.clientHeight*.55);var size=Math.max(lo,Math.min(hi,start+delta));if(mode==="devices")deviceManualHeight=size;body.style.setProperty(prop,size+"px");};bar.ondblclick=function(){if(mode==="devices"){deviceManualHeight=null;fitDeviceDock();}};bar.onpointerup=bar.onpointercancel=function(){bar.onpointermove=null;if(mode==="mixer")fitDeviceDock();waveCache={};cfg.tracks.forEach(t=>drawWave(t));};};});var ro=new ResizeObserver(function(){if(!playing)cfg.tracks.forEach(t=>drawWave(t));});ro.observe($("main"));var rack=$("deviceRack");var fitObserver=new ResizeObserver(fitDeviceDock);var scan=function(){fitObserver.disconnect();fitObserver.observe($("deviceDock").querySelector(".dock-head"));Array.from(rack.children).forEach(e=>fitObserver.observe(e));fitDeviceDock();};new MutationObserver(scan).observe(rack,{childList:true});window.addEventListener("resize",fitDeviceDock);scan();}
  setupPanes();
  function renderAll() { paintProject(); document.title = project.name + " · REACT"; renderSide(); renderMain(); paintAll(); paintSources(); if (window.innerWidth > 1000 && G(sel.group)) { openGroup(G(sel.group)); } }
  sel.group = (cfg.groups[0] || {}).id;
  closeInsp(); renderAll(); drawSpectrum(); setStatus("Ready");
  window.reactBridge = {
    project: function () { return project; },
    changed: changed, toast: toast,
    context: function () { ensureCtx(); if (ctx.state === "suspended") { ctx.resume(); } return { ctx: ctx, master: masterG }; },
    stopScore: function () { if (playing) { stop(); } else { stopPreview(); } },
    master: function (v) { if(v !== undefined) { $("master").value = v * 100; $("master").dispatchEvent(new Event("input")); } return +$("master").value / 100; },
    fragments: function () { return cfg.tracks.map(function(t){return {id:t.id,name:t.name,file:t.file,color:t.color,envelopeId:t.envelopeId};}); },
    importFragment: function(id) { var t = byId(id); if(t){E.data(t,project,true);changed();} return t ? fetchBytes(t) : Promise.resolve(null); },
    fragmentInfo: function(id) { var t=byId(id); return t?{id:t.id,name:t.name,envelopeId:t.envelopeId}:null; },
    put: function(key,blob) { return dbReady.then(function(){return dbPut("audio",key,blob);}); },
    get: function(key) { return dbReady.then(function(){return dbGet("audio",key);}); },
    toScore: function(name,key,blob,settings) {
      var file=key+"-"+name.replace(/[^a-zA-Z0-9._ -]/g,"_");
      var k="file:"+fileKey(file);
      return dbReady.then(function(){return dbPut("audio",k,blob);}).then(function(ok){
        if(!ok) throw Error("Could not store sound");
        idbNames[k]=true; var g=G(sel.group)||cfg.groups.find(function(x){return !x.free;})||cfg.groups[0];
        if(!g) throw Error("Create a React group first");
        var t=newTrack(name,file,g.id); if(settings&&settings.envelopeId)t.envelopeId=settings.envelopeId; cfg.tracks.push(t); changed(); renderAll(); warmAll(); return t.id;
      });
    }
  };
  window.__ls = { get cfg() { return cfg; }, get live() { return live; }, setMove: setMove, get cur() { return cur; } };
})();
