"use client";
export default function Error({ reset }: { reset: () => void }) { return <main className="flex min-h-screen items-center justify-center bg-cream px-5 text-center"><div><h1 className="font-serif text-3xl text-forest">Status booking bermasalah</h1><button onClick={reset} className="mt-6 rounded-xl bg-forest px-5 py-3 font-semibold text-cream">Coba lagi</button></div></main>; }
