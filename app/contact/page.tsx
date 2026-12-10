// app/contact/page.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Mail, School, Linkedin, Github, ArrowLeft, Send, Copy, Check } from 'lucide-react';
import { personalInfo } from '@/lib/data';

type TurnstileRenderOptions = {
  sitekey: string;
  theme?: 'auto' | 'light' | 'dark';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: TurnstileRenderOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export default function ContactPage() {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSchoolEmail, setCopiedSchoolEmail] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const mountTurnstile = useCallback(() => {
    if (!turnstileSiteKey || !turnstileContainerRef.current || !window.turnstile) {
      return;
    }

    if (turnstileWidgetIdRef.current) {
      window.turnstile.remove(turnstileWidgetIdRef.current);
      turnstileWidgetIdRef.current = null;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      theme: 'auto',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(null),
      'error-callback': () => setTurnstileToken(null),
    });
  }, [turnstileSiteKey]);

  useEffect(() => {
    if (!turnstileSiteKey) {
      return;
    }

    if (window.turnstile) {
      mountTurnstile();
      return;
    }

    const scriptId = 'cf-turnstile-script';
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    const handleLoad = () => mountTurnstile();

    if (existingScript) {
      existingScript.addEventListener('load', handleLoad);
      return () => existingScript.removeEventListener('load', handleLoad);
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = handleLoad;
    document.head.appendChild(script);

    return () => {
      script.onload = null;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [mountTurnstile, turnstileSiteKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!turnstileToken) {
      setSubmitStatus({
        type: 'error',
        message: 'Merci de valider le contrôle anti-spam avant envoi.'
      });
      return;
    }

    setIsSending(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...formData, turnstileToken })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }

      setSubmitStatus({
        type: 'success',
        message: 'Message envoyé avec succès. Merci pour votre prise de contact !'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTurnstileToken(null);
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : "Impossible d'envoyer le message pour le moment."
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopySchoolEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.emailecole);
      setCopiedSchoolEmail(true);
      setTimeout(() => setCopiedSchoolEmail(false), 1800);
    } catch {
      setCopiedSchoolEmail(false);
    }
  };

  const inputClass =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500';
  const labelClass = 'mb-1.5 block text-sm font-medium';

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft size={16} /> Retour au portfolio
      </Link>

      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">Me contacter</h1>
      <p className="mt-3 max-w-2xl text-zinc-700 dark:text-zinc-300">
        Une opportunité de contrat pro ou de stage pour 2026-2027 ? Une question technique ?
        Écrivez-moi via le formulaire ou directement par email.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_16rem]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Nom</label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                placeholder="Jean Dupont"
                className={inputClass}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                placeholder="nom@entreprise.fr"
                className={inputClass}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className={labelClass}>Sujet</label>
            <input
              id="subject"
              type="text"
              required
              value={formData.subject}
              placeholder="Proposition de stage, contrat pro..."
              className={inputClass}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>Message</label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData.message}
              placeholder="Bonjour Kyllian, j'aimerais échanger avec vous concernant..."
              className={inputClass}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          {turnstileSiteKey ? (
            <div ref={turnstileContainerRef} />
          ) : (
            <p className="text-sm text-red-600 dark:text-red-400">
              Captcha non configuré. Ajoute NEXT_PUBLIC_TURNSTILE_SITE_KEY dans l'environnement.
            </p>
          )}

          {submitStatus && (
            <p
              role="status"
              className={`rounded-md border px-3 py-2 text-sm ${
                submitStatus.type === 'success'
                  ? 'border-green-300 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200'
                  : 'border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200'
              }`}
            >
              {submitStatus.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending || !turnstileToken || !turnstileSiteKey}
            className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {isSending ? 'Envoi en cours...' : 'Envoyer le message'} <Send size={16} />
          </button>
        </form>

        <aside className="space-y-8 text-sm">
          <div>
            <h2 className="mb-3 font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Email</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-zinc-500" />
                <div>
                  <a href={`mailto:${personalInfo.email}`} className="break-all hover:underline">{personalInfo.email}</a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1 flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    {copiedEmail ? <Check size={12} /> : <Copy size={12} />} {copiedEmail ? 'Copié' : 'Copier'}
                  </button>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <School size={16} className="mt-0.5 shrink-0 text-zinc-500" />
                <div>
                  <a href={`mailto:${personalInfo.emailecole}`} className="break-all hover:underline">{personalInfo.emailecole}</a>
                  <button
                    type="button"
                    onClick={handleCopySchoolEmail}
                    className="mt-1 flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    {copiedSchoolEmail ? <Check size={12} /> : <Copy size={12} />} {copiedSchoolEmail ? 'Copié' : 'Copier'}
                  </button>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Réseaux</h2>
            <ul className="space-y-2">
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <Linkedin size={16} className="text-zinc-500" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <Github size={16} className="text-zinc-500" /> GitHub
                </a>
              </li>
            </ul>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400">
            Basé à {personalInfo.location}, mobile selon le projet.
          </p>
        </aside>
      </div>
    </main>
  );
}
