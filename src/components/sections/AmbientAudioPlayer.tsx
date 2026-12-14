"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Optional ambient audio player for Memories page.
 * Plays `/audio/ambient.mp3` if available, or falls back smoothly to a
 * gentle synthesized Web Audio API warm chord pad when toggled by the user.
 */
export function AmbientAudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [sourceMode, setSourceMode] = useState<"synth" | "file">("synth");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const stopSynth = useCallback(() => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    oscNodesRef.current = [];
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/audio/ambient.mp3", { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) {
          setSourceMode("file");
        }
      })
      .catch(() => {
        // Fallback to gentle ambient Web Audio pad
      });
    return () => {
      active = false;
      stopSynth();
    };
  }, [stopSynth]);

  const startSynth = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : 0.045;
    masterGain.connect(ctx.destination);

    // Warm Cmaj9 ambient chord frequencies
    const freqs = [261.63, 329.63, 392.0, 493.88];
    const oscs = freqs.map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(masterGain);
      osc.start();
      return osc;
    });

    audioCtxRef.current = ctx;
    gainNodeRef.current = masterGain;
    oscNodesRef.current = oscs;
  };

  const togglePlay = async () => {
    if (sourceMode === "file" && audioRef.current) {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      }
      return;
    }

    if (playing) {
      stopSynth();
      setPlaying(false);
    } else {
      startSynth();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextMuted ? 0 : 0.045;
    }
  };

  return (
    <div className="surface-card inline-flex items-center gap-3 rounded-2xl px-4 py-2.5">
      {sourceMode === "file" && (
        <audio ref={audioRef} src="/audio/ambient.mp3" loop preload="none" />
      )}
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-xl",
          playing ? "bg-accent text-white" : "bg-subtle text-fg-secondary"
        )}
      >
        <Music className={cn("h-4 w-4", playing && "animate-pulse")} />
      </div>

      <div className="text-left">
        <p className="text-xs font-bold text-fg">Latar Musik Kapsul Waktu</p>
        <p className="text-[11px] text-fg-muted">
          {playing ? "Sedang diputar · Tanah Karo Ambient" : "Opsional · Klik putar"}
        </p>
      </div>

      <div className="flex items-center gap-1.5 pl-2">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-white hover:bg-accent-hover transition-colors cursor-pointer"
          aria-label={playing ? "Jeda musik latar" : "Putar musik latar"}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-subtle text-fg-secondary hover:text-fg transition-colors cursor-pointer"
          aria-label={muted ? "Bunyikan audio" : "Bisukan audio"}
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
