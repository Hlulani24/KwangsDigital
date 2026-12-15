import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Star, Trash2 } from "lucide-react";
import { uploadProductImage } from "../../lib/images.js";

/** Photo list for an item: upload (many), make cover (first), remove. */
export default function PhotoField({ images = [], onChange, max = 8, alpha = false, size = 1100, contain = false }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFiles(e) {
    const files = [...e.target.files].slice(0, max - images.length);
    e.target.value = "";
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      const added = [];
      for (const f of files) added.push({ src: await uploadProductImage(f, { alpha, max: size }), label: "" });
      onChange([...images, ...added]);
    } catch (err) {
      setError(err.message || "Upload failed.");
    }
    setBusy(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {images.map((im, i) => (
          <div key={`${im.src}-${i}`} className="group relative h-28 w-24 overflow-hidden rounded-xl border border-white/15">
            <img src={im.src} alt="" className={`h-full w-full ${contain ? "bg-white/10 object-contain p-2" : "object-cover"}`} />
            {i === 0 && <span className="absolute left-1 top-1 rounded bg-sun px-1.5 py-0.5 text-[0.55rem] font-extrabold uppercase text-ink">Cover</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/80 p-1">
              {i !== 0 ? (
                <button type="button" onClick={() => onChange([images[i], ...images.filter((_, n) => n !== i)])} aria-label="Make cover photo" className="grid h-7 w-7 place-items-center rounded-full hover:text-sun"><Star size={14} /></button>
              ) : <span />}
              <button type="button" onClick={() => onChange(images.filter((_, n) => n !== i))} aria-label="Remove photo" className="grid h-7 w-7 place-items-center rounded-full text-ruby hover:bg-ruby/20"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
        {images.length < max && (
          <button type="button" onClick={() => input.current?.click()} disabled={busy} className="grid h-28 w-24 place-items-center rounded-xl border border-dashed border-sun/50 text-xs font-semibold text-bone/70 transition hover:border-sun hover:text-sun">
            <span className="flex flex-col items-center gap-1">
              {busy ? <Loader2 size={20} className="animate-spin" /> : <ImagePlus size={20} />}
              {busy ? "Uploading" : "Add photo"}
            </span>
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/*" multiple className="sr-only" onChange={onFiles} />
      {error && <p className="mt-2 text-sm font-semibold text-ruby">{error}</p>}
      <p className="mt-2 text-xs text-bone/40">Photos are shrunk automatically. </p>
    </div>
  );
}
