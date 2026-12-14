"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Database,
  MessageSquareHeart,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { seedWishes } from "@/data/timeline";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { formatIndonesianDate } from "@/lib/utils";
import type { WishEntry } from "@/types";

const LOCAL_STORAGE_KEY = "maganghub-bps-karo-wishes";

export default function WishesPage() {
  const [wishes, setWishes] = useState<WishEntry[]>(seedWishes);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [senderName, setSenderName] = useState("");
  const [roleOrDivision, setRoleOrDivision] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadWishes() {
      if (supabase && isSupabaseConfigured) {
        const { data, error } = await supabase
          .from("wishes")
          .select("*")
          .eq("is_approved", true)
          .order("created_at", { ascending: false });

        if (!cancelled && !error && data) {
          setWishes(data.length > 0 ? (data as WishEntry[]) : seedWishes);
          setLoading(false);
          return;
        }
      }

      // Local fallback when Supabase env is not yet configured
      try {
        const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as WishEntry[];
          if (!cancelled && Array.isArray(parsed) && parsed.length > 0) {
            setWishes(parsed);
          }
        }
      } catch {
        // fallback to seedWishes
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadWishes();

    // Real-time subscription when Supabase is active
    if (supabase && isSupabaseConfigured) {
      const channel = supabase
        .channel("wishes-realtime")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "wishes" },
          (payload) => {
            const newWish = payload.new as WishEntry;
            if (newWish.is_approved) {
              setWishes((prev) =>
                prev.some((w) => w.id === newWish.id) ? prev : [newWish, ...prev]
              );
            }
          }
        )
        .subscribe();

      return () => {
        cancelled = true;
        supabase?.removeChannel(channel);
      };
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const cleanName = senderName.trim();
    const cleanRole = roleOrDivision.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2 || cleanRole.length < 2 || cleanMsg.length < 8) {
      setErrorMessage(
        "Mohon lengkapi nama, peran/divisi, dan pesan minimal 8 karakter."
      );
      return;
    }

    setSubmitting(true);

    if (supabase && isSupabaseConfigured) {
      const { data, error } = await supabase
        .from("wishes")
        .insert([
          {
            sender_name: cleanName,
            role_or_division: cleanRole,
            message: cleanMsg,
            is_approved: true,
          },
        ])
        .select()
        .single();

      setSubmitting(false);

      if (error) {
        setErrorMessage("Gagal mengirim ke Supabase: " + error.message);
        return;
      }

      if (data) {
        setWishes((prev) =>
          prev.some((w) => w.id === (data as WishEntry).id)
            ? prev
            : [data as WishEntry, ...prev]
        );
      }
      setStatusMessage("Pesan apresiasi berhasil dikirim secara real-time!");
    } else {
      const localEntry: WishEntry = {
        id: `local-${Date.now()}`,
        sender_name: cleanName,
        role_or_division: cleanRole,
        message: cleanMsg,
        is_approved: true,
        created_at: new Date().toISOString(),
      };

      const nextWishes = [localEntry, ...wishes];
      setWishes(nextWishes);
      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextWishes));
      } catch {
        // ignore storage errors
      }
      setSubmitting(false);
      setStatusMessage(
        "Pesan tersimpan di mode preview lokal! Hubungkan .env.local Supabase untuk sinkronisasi cloud."
      );
    }

    setSenderName("");
    setRoleOrDivision("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-3">
          <Badge variant="accent">
            <MessageSquareHeart className="h-3 w-3" />
            Real-Time Wall of Wishes
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
            Buku Tamu & Pesan Apresiasi
          </h1>
          <p className="text-base leading-relaxed text-fg-secondary">
            Ruang bagi pembimbing lapangan, pegawai BPS Kabupaten Karo, rekan tim, maupun pengunjung untuk meninggalkan pesan, doa, dan kesan yang tersimpan di kapsul waktu digital ini.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-fg-secondary">
          <Database className="h-3.5 w-3.5 text-accent" />
          {isSupabaseConfigured ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              Terhubung Live ke Supabase
            </span>
          ) : (
            <span>Mode Preview Lokal · Siap dihubungkan Supabase</span>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Form Column */}
        <div className="lg:col-span-4">
          <form
            onSubmit={handleSubmit}
            className="surface-card sticky top-24 rounded-3xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <h2 className="text-lg font-bold text-fg">Tulis Pesan & Kesan</h2>
            </div>

            <div>
              <label
                htmlFor="sender_name"
                className="block text-xs font-semibold text-fg-secondary mb-1.5"
              >
                Nama Lengkap
              </label>
              <input
                id="sender_name"
                type="text"
                required
                maxLength={80}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Contoh: Budi Santoso / Pembimbing IPDS"
                className="w-full rounded-xl border border-line bg-subtle px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="role_or_division"
                className="block text-xs font-semibold text-fg-secondary mb-1.5"
              >
                Jabatan / Tim Kerja / Institusi
              </label>
              <input
                id="role_or_division"
                type="text"
                required
                maxLength={90}
                value={roleOrDivision}
                onChange={(e) => setRoleOrDivision(e.target.value)}
                placeholder="Contoh: Staf BPS Kab. Karo · Statistik Sosial"
                className="w-full rounded-xl border border-line bg-subtle px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="wish_message"
                  className="block text-xs font-semibold text-fg-secondary"
                >
                  Pesan / Doa / Kesan
                </label>
                <span className="font-mono text-[11px] text-fg-muted">
                  {message.length}/400
                </span>
              </div>
              <textarea
                id="wish_message"
                required
                rows={4}
                maxLength={400}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan apresiasi atau kenangan bersama tim MagangHub BPS Kab. Karo..."
                className="w-full rounded-xl border border-line bg-subtle px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted focus:border-accent focus:outline-none resize-none"
              />
            </div>

            {errorMessage && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-500">
                {errorMessage}
              </p>
            )}

            {statusMessage && (
              <p className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{statusMessage}</span>
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={submitting}
            >
              <Send className="h-4 w-4" />
              {submitting ? "Mengirim..." : "Kirim ke Wall of Wishes"}
            </Button>
          </form>
        </div>

        {/* Wishes Feed */}
        <div className="lg:col-span-8">
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="surface-card h-40 animate-pulse rounded-2xl p-6"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {wishes.map((wish, idx) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.25) }}
                  className="surface-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <p className="text-sm leading-relaxed text-fg">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-sm font-bold text-fg">
                      {wish.sender_name}
                    </p>
                    <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-fg-muted">
                      <span className="truncate">{wish.role_or_division}</span>
                      <span className="shrink-0 font-mono text-[11px]">
                        {formatIndonesianDate(wish.created_at)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
