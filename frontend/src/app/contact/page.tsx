import { ArrowUpRight } from "lucide-react";
import { Chapter, Scene } from "@/components/bare/Exhibit";
import { Connection } from "@/components/bare/Computing";
import { channels, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/contact", "Kontak", "Hubungi Samuel Indra Bastian untuk berdiskusi tentang Linux, pemrograman low-level, dan elektronika.");

export default function Contact() {
  return <section className="frame page-top contact-page">
    <Chapter id="KONTAK" label="Buka sambungan" />
    <header className="contact-title entrance"><h1>Mari <em>terhubung.</em></h1><p className="lead">Saya senang berdiskusi tentang Linux, elektronika, atau hubungan keduanya. Jika menghubungi saya soal rangkaian atau program, sertakan konteks singkat dan pertanyaan yang sedang kamu telusuri.</p></header>
    <div className="contact-layout">
      <Scene art={<Connection />} label="Jalur sinyal" />
      <div className="contact-panel"><h2>Tulis pesan</h2><p>Hubungi saya langsung melalui email atau pilih kanal komunikasi di bawah.</p><a className="action action-solid" href={channels[0].href}>Buka email <ArrowUpRight size={17} aria-hidden /></a></div>
      <ul className="contact-channels">{channels.map(({ href, label, detail }) => <li key={href}><a href={href}><span><strong>{label}</strong><span>{detail}</span></span><ArrowUpRight size={19} aria-hidden /></a></li>)}</ul>
    </div>
  </section>;
}
