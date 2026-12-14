import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-accent">
        404 · Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-2 text-2xl font-extrabold text-fg sm:text-3xl">
        Koordinat Halaman Tidak Tersedia
      </h1>
      <p className="mt-2 text-sm text-fg-secondary">
        Sepertinya tautan yang Anda tuju belum terdaftar atau telah berpindah. Silakan kembali ke beranda atau gunakan <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs">Ctrl + K</kbd>.
      </p>
      <div className="mt-6">
        <Link href="/">
          <Button variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </div>
  );
}
