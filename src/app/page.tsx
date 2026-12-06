import Link from "next/link";
import { ArrowRight, CheckCircle2, LockKeyhole, QrCode, ShieldCheck, Zap } from "lucide-react";
export default function Home() {
  return <main className="min-h-screen overflow-hidden">
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white"><QrCode size={23}/></span><span className="text-xl font-extrabold tracking-tight text-brand-900">AJUDA <span className="text-brand-600">ONLINE</span></span></Link>
      <Link href="/admin/login" className="rounded-xl border border-emerald-100 bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-sm hover:bg-brand-50">Área administrativa</Link>
    </header>
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 md:grid-cols-[1.05fr_.95fr] md:pt-24">
      <div><div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700"><ShieldCheck size={16}/> Pagamentos com segurança</div>
        <h1 className="max-w-xl text-5xl font-extrabold leading-[1.08] tracking-tight text-brand-900 md:text-6xl">Receber pagamentos ficou <span className="text-brand-600">mais simples.</span></h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">Crie uma cobrança, compartilhe seu link e receba pagamentos via Pix de forma prática e segura.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/admin/login" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-brand-700">Acessar painel <ArrowRight size={18}/></Link></div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500"><span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-brand-600"/> Link exclusivo de cobrança</span><span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-brand-600"/> Pix fácil e rápido</span></div>
      </div>
      <div className="relative"><div className="absolute -inset-8 rounded-full bg-emerald-100/60 blur-3xl"/><div className="relative rounded-[2rem] border border-emerald-100 bg-white p-7 shadow-soft md:p-9">
        <div className="flex items-center justify-between"><div><p className="text-sm font-semibold text-slate-500">Experiência de pagamento</p><p className="mt-1 text-xl font-extrabold text-brand-900">Simples e confiável</p></div><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600"><LockKeyhole/></span></div>
        <div className="my-8 rounded-2xl bg-brand-50 p-6"><div className="flex items-center gap-3 text-brand-700"><QrCode/><span className="font-bold">Pagamento via Pix</span></div><div className="mx-auto my-6 grid h-40 w-40 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><QrCode size={112} strokeWidth={1.3}/></div><p className="text-center text-sm text-slate-500">QR Code gerado para cada cobrança</p></div>
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-brand-600"><Zap size={20}/></span><div><p className="font-bold text-brand-900">Praticidade em cada etapa</p><p className="text-sm text-slate-500">Compartilhe seu link onde quiser</p></div></div>
        <p className="mt-6 text-center text-xs text-slate-400">Pagamentos processados com segurança pelo Mercado Pago.</p>
      </div></div>
    </section>
    <footer className="border-t border-emerald-100 bg-white"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row"><span>© {new Date().getFullYear()} Ajuda Online</span><span className="flex items-center gap-2"><ShieldCheck size={15}/> Processamento seguro pelo Mercado Pago</span></div></footer>
  </main>;
}
