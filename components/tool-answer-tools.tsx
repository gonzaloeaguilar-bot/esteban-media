"use client";

import { useId, useState } from "react";

import {
  THUMB,
  UPLOAD_DEFAULT,
  WPM_PRESETS,
  YT_AUDIO_KBPS,
  YT_BITRATES,
  fmtDuration,
  fmtNum,
  fmtSize,
  sizeMb,
  uploadSeconds,
  wordsFor,
} from "@/lib/tool-answer-pages";

type Locale = "en" | "es";

/**
 * Interactive parts of the tool-answer pages. Progressive enhancement: the
 * server HTML already carries the default answer (inside <output>) and the page
 * sections carry the formula and tables, so a crawler without JavaScript reads
 * every number. JavaScript only recomputes for the visitor's own inputs.
 *
 * Analytics: every input carries `data-filter`, so the shared layer
 * (public/track.js) emits the contract's `filter_apply` with filter_name and the
 * value; the root `data-section` gives each event its position. No custom event.
 */

const field =
  "mt-2 min-h-12 w-full rounded-lg border border-[#c9bfb2] bg-white px-3 text-base text-[#101214]";
const box = "rounded-2xl border border-[#ddd4c8] bg-[#fbf6ef] p-5 sm:p-8";
const out = "mt-6 block rounded-xl border border-[#d6ccc0] bg-white p-5 text-base leading-7 text-[#101214]";

function num(v: string, fallback: number, max = 100000): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : fallback;
}

export function WordsTool({ locale }: { locale: Locale }) {
  const id = useId();
  const [minutes, setMinutes] = useState("10");
  const [wpm, setWpm] = useState("150");
  const m = num(minutes, 10, 1440);
  const w = num(wpm, 150, 400);
  const es = locale === "es";
  return (
    <div data-section="tool_words_per_minute" className={box}>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor={`${id}-m`} className="block text-sm font-medium">
            {es ? "Duración del video (minutos)" : "Video length (minutes)"}
          </label>
          <input id={`${id}-m`} name="minutes" data-filter="video_minutes" type="number" min="0.5" max="1440" step="0.5" inputMode="decimal" value={minutes} onChange={(e) => setMinutes(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-w`} className="block text-sm font-medium">
            {es ? "Ritmo (palabras por minuto)" : "Speaking pace (words per minute)"}
          </label>
          <input id={`${id}-w`} name="wpm" data-filter="words_per_minute" type="number" min="60" max="300" step="5" inputMode="numeric" value={wpm} onChange={(e) => setWpm(e.target.value)} className={field} list={`${id}-presets`} />
          <datalist id={`${id}-presets`}>
            {WPM_PRESETS.map((p) => (<option key={p} value={p} />))}
          </datalist>
        </div>
      </form>
      <output htmlFor={`${id}-m ${id}-w`} aria-live="polite" className={out} data-calc-result>
        <span className="block font-serif text-2xl leading-tight sm:text-3xl">
          {es
            ? `${fmtNum(wordsFor(m, w))} palabras`
            : `${fmtNum(wordsFor(m, w))} words`}
        </span>
        <span className="mt-2 block text-[#3f4548]">
          {es
            ? `${m} minutos x ${w} palabras por minuto = ${fmtNum(wordsFor(m, w))} palabras habladas.`
            : `${m} minutes x ${w} words per minute = ${fmtNum(wordsFor(m, w))} spoken words.`}
        </span>
      </output>
    </div>
  );
}

export function UploadTool({ locale }: { locale: Locale }) {
  const id = useId();
  const es = locale === "es";
  const [minutes, setMinutes] = useState(String(UPLOAD_DEFAULT.minutes));
  const [video, setVideo] = useState(String(UPLOAD_DEFAULT.videoMbps));
  const [audio, setAudio] = useState(String(UPLOAD_DEFAULT.audioKbps));
  const [speed, setSpeed] = useState(String(UPLOAD_DEFAULT.uploadMbps));
  const m = num(minutes, UPLOAD_DEFAULT.minutes, 1440);
  const v = num(video, UPLOAD_DEFAULT.videoMbps, 1000);
  const a = Number(audio) >= 0 ? Number(audio) : UPLOAD_DEFAULT.audioKbps;
  const s = num(speed, UPLOAD_DEFAULT.uploadMbps, 10000);
  const mb = sizeMb(m, v, a);
  const secs = uploadSeconds(mb, s);
  return (
    <div data-section="tool_upload_time" className={box}>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor={`${id}-m`} className="block text-sm font-medium">{es ? "Duración (minutos)" : "Length (minutes)"}</label>
          <input id={`${id}-m`} name="minutes" data-filter="video_minutes" type="number" min="0.5" max="1440" step="0.5" inputMode="decimal" value={minutes} onChange={(e) => setMinutes(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-v`} className="block text-sm font-medium">{es ? "Bitrate de video (Mbps)" : "Video bitrate (Mbps)"}</label>
          <input id={`${id}-v`} name="video_mbps" data-filter="video_bitrate_mbps" type="number" min="0.5" max="1000" step="0.5" inputMode="decimal" value={video} onChange={(e) => setVideo(e.target.value)} className={field} list={`${id}-vp`} />
          <datalist id={`${id}-vp`}>
            {YT_BITRATES.flatMap((b) => (b.low === b.high ? [b.low] : [b.low, b.high])).map((x) => (<option key={x} value={x} />))}
          </datalist>
        </div>
        <div>
          <label htmlFor={`${id}-a`} className="block text-sm font-medium">{es ? "Audio" : "Audio"}</label>
          <select id={`${id}-a`} name="audio_kbps" data-filter="audio_kbps" value={audio} onChange={(e) => setAudio(e.target.value)} className={field}>
            <option value={YT_AUDIO_KBPS.mono}>{es ? "Mono, 128 kbps" : "Mono, 128 kbps"}</option>
            <option value={YT_AUDIO_KBPS.stereo}>{es ? "Estéreo, 384 kbps" : "Stereo, 384 kbps"}</option>
            <option value={YT_AUDIO_KBPS.surround}>5.1, 512 kbps</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-s`} className="block text-sm font-medium">{es ? "Tu velocidad de subida (Mbps)" : "Your upload speed (Mbps)"}</label>
          <input id={`${id}-s`} name="upload_mbps" data-filter="upload_speed_mbps" type="number" min="0.5" max="10000" step="0.5" inputMode="decimal" value={speed} onChange={(e) => setSpeed(e.target.value)} className={field} />
        </div>
      </form>
      <output htmlFor={`${id}-m ${id}-v ${id}-a ${id}-s`} aria-live="polite" className={out} data-calc-result>
        <span className="block font-serif text-2xl leading-tight sm:text-3xl">
          {es ? `${fmtSize(mb)}, sube en ${fmtDuration(secs)}` : `${fmtSize(mb)}, uploads in ${fmtDuration(secs)}`}
        </span>
        <span className="mt-2 block text-[#3f4548]">
          {es
            ? `Tamaño: (${v} + ${a / 1000}) x ${fmtNum(Math.round(m * 60))} segundos / 8 = ${mb.toFixed(1)} MB. Subida: ${mb.toFixed(1)} x 8 / ${s} Mbps = ${Math.round(secs)} segundos.`
            : `Size: (${v} + ${a / 1000}) x ${fmtNum(Math.round(m * 60))} seconds / 8 = ${mb.toFixed(1)} MB. Upload: ${mb.toFixed(1)} x 8 / ${s} Mbps = ${Math.round(secs)} seconds.`}
        </span>
      </output>
    </div>
  );
}

export function ThumbnailTool({ locale }: { locale: Locale }) {
  const id = useId();
  const es = locale === "es";
  const [kind, setKind] = useState<"video" | "short">("video");
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const w = num(width, 1, 20000);
  const h = num(height, 1, 20000);
  const ratio = w / h;
  const target = kind === "video" ? 16 / 9 : 9 / 16;
  const ratioOk = Math.abs(ratio - target) / target < 0.02;
  const minOk = kind === "video" ? w >= THUMB.videoMinWidth : h >= THUMB.shortsMinHeight;
  const recW = kind === "video" ? 3840 : 2160;
  const full = w >= recW;
  const verdict = (() => {
    if (!minOk) return es ? "Es más pequeña que el mínimo de YouTube." : "This is below YouTube's minimum.";
    if (!ratioOk) return es ? `Cumple el mínimo, pero la proporción no es ${kind === "video" ? "16:9" : "9:16"}.` : `This meets the minimum, but the ratio is not ${kind === "video" ? "16:9" : "9:16"}.`;
    return full
      ? es ? "Cumple el mínimo, la proporción y la resolución recomendada." : "This meets the minimum, the ratio and the recommended resolution."
      : es ? "Cumple el mínimo y la proporción; una imagen más grande es mejor si puedes." : "This meets the minimum and the ratio; a larger image is better if you can make one.";
  })();
  return (
    <div data-section="tool_thumbnail_check" className={box}>
      <form className="grid gap-4 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor={`${id}-k`} className="block text-sm font-medium">{es ? "Tipo" : "Type"}</label>
          <select id={`${id}-k`} name="kind" data-filter="thumbnail_type" value={kind} onChange={(e) => { const k = e.target.value as "video" | "short"; setKind(k); setWidth(k === "video" ? "1920" : "1080"); setHeight(k === "video" ? "1080" : "1920"); }} className={field}>
            <option value="video">{es ? "Video (16:9)" : "Video (16:9)"}</option>
            <option value="short">{es ? "Short (9:16)" : "Short (9:16)"}</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-w`} className="block text-sm font-medium">{es ? "Ancho (px)" : "Width (px)"}</label>
          <input id={`${id}-w`} name="width" data-filter="thumbnail_width" type="number" min="1" max="20000" inputMode="numeric" value={width} onChange={(e) => setWidth(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-h`} className="block text-sm font-medium">{es ? "Alto (px)" : "Height (px)"}</label>
          <input id={`${id}-h`} name="height" data-filter="thumbnail_height" type="number" min="1" max="20000" inputMode="numeric" value={height} onChange={(e) => setHeight(e.target.value)} className={field} />
        </div>
      </form>
      <output htmlFor={`${id}-k ${id}-w ${id}-h`} aria-live="polite" className={out} data-calc-result>
        <span className="block font-serif text-2xl leading-tight sm:text-3xl">{verdict}</span>
        <span className="mt-2 block text-[#3f4548]">
          {es
            ? `${w} x ${h} px, proporción ${ratio.toFixed(2)} (16:9 es 1.78, 9:16 es 0.56).`
            : `${w} x ${h} px, ratio ${ratio.toFixed(2)} (16:9 is 1.78, 9:16 is 0.56).`}
        </span>
      </output>
    </div>
  );
}
