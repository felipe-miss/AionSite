"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/src/components/ui/SiteLink";
import { ArrowLeft, BookOpen, Clock, Send } from "lucide-react";
import type { BlogPost } from "@/src/data/blog-posts";
import { initialCmsContent } from "@/src/cms/site-content";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Container } from "@/src/components/ui/Container";
import { FormInput } from "@/src/components/ui/FormInput";
import { FormTextarea } from "@/src/components/ui/FormTextarea";
import { cn } from "@/src/lib/utils";
import { ArticleEngagementTracker } from "@/src/components/analytics/ArticleEngagementTracker";

export function BlogPostPage({ post }: { post: BlogPost }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submissionPending = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionPending.current) return;
    submissionPending.current = true;
    setStatus("sending");
    try {
      const request = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subject: `Blog: ${post.title}` }),
      };
      const res = await fetch("/api/contact.php", request);
      const result = await res.json();
      if (res.ok && result?.ok === true) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      submissionPending.current = false;
    }
  };

  return (
    <>
      <ArticleEngagementTracker articleId={post.id} articleTitle={post.title} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pb-20 pt-12 md:pb-24 md:pt-24">
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/13 blur-[130px]" />
        <div className="absolute left-1/4 top-1/2 -z-10 h-[250px] w-[350px] rounded-full bg-blue-600/9 blur-[100px]" />
        <Container className="text-center">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            <ArrowLeft size={14} />
            Volver al blog
          </Link>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300">
              <BookOpen size={11} />
              {post.badgeText}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Clock size={11} />
              {post.readTime}
            </span>
          </div>
          <h1 className="mx-auto mt-6 max-w-4xl text-display font-display font-bold text-white">
            {post.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            {post.excerpt}
          </p>
          <p className="mt-4 text-sm text-slate-600">{post.date}</p>
        </Container>
      </section>

      {/* 3-column layout */}
      <section className="bg-slate-950 pb-28 pt-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[300px_1fr_300px] lg:items-start lg:gap-14">

            {/* Left: TOC */}
            <aside className="hidden lg:block md:sticky top-28">
              <div className="sticky top-24 rounded-xl border border-white/8 bg-slate-900/40 p-5 backdrop-blur-sm">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Contenido
                </p>
                <ul className="space-y-1">
                  {post.headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={cn(
                          "flex items-start gap-2 rounded-md px-2 py-1.5 text-sm transition-all duration-150 hover:bg-white/5 hover:text-white",
                          h.level === 2
                            ? "font-medium text-slate-300"
                            : "pl-5 text-slate-500"
                        )}
                      >
                        <span className="mt-px shrink-0 font-mono text-xs text-blue-500/60">
                          {h.level === 2 ? "#" : "##"}
                        </span>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Center: Article */}
            <article className="min-w-0">
              {post.blocks.map((block, i) => {
                if (block.type === "h2") {
                  return (
                    <h2
                      key={i}
                      id={block.id}
                      className="mt-14 scroll-mt-28 font-display text-2xl font-bold text-white first:mt-0 md:text-3xl"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "h3") {
                  return (
                    <h3
                      key={i}
                      id={block.id}
                      className="mt-8 scroll-mt-28 text-xl font-semibold text-white"
                    >
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={i}
                      className="my-6 border-l-2 border-blue-500 pl-5 italic leading-relaxed text-slate-300"
                    >
                      {block.text}
                    </blockquote>
                  );
                }
                return (
                  <p key={i} className="mt-4 leading-[1.85] text-slate-400">
                    {block.text}
                  </p>
                );
              })}
            </article>

            {/* Right: Contact form */}
            <aside className="md:sticky top-28">
              <div className="sticky top-24">
                <Card className="p-6">
                  <h3 className="mb-1 font-display text-lg font-bold text-white">
                    ¿Tienes un proyecto?
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-400">
                    Cuéntanos qué necesitas y te respondemos en menos de 24 horas.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <FormInput
                      label="Nombre"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      maxLength={100}
                      placeholder="Tu nombre"
                    />
                    <FormInput
                      label="Correo electrónico"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="tu@correo.com"
                    />
                    <FormTextarea
                      label="Mensaje"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      maxLength={5000}
                      placeholder="¿En qué podemos ayudarte?"
                      rows={4}
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      disabled={status === "sending" || status === "sent"}
                      className="w-full rounded-lg gap-2 font-semibold disabled:cursor-not-allowed disabled:pointer-events-auto"
                    >
                      <Send size={14} />
                      {status === "sending"
                        ? "Enviando…"
                        : status === "sent"
                          ? "¡Mensaje enviado!"
                          : "Enviar mensaje"}
                    </Button>

                    {status === "sent" && (
                      <p className="text-center text-xs text-green-400">
                        Nos pondremos en contacto pronto.
                      </p>
                    )}
                    {status === "error" && (
                      <p className="text-center text-xs text-red-400">
                        Algo salió mal. Inténtalo de nuevo.
                      </p>
                    )}
                  </form>
                </Card>
              </div>
            </aside>
          </div>
        </Container>
      </section>

    </>
  );
}
