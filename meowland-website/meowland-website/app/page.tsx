"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Cat, Heart, MessageCircle, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fallbackData, type MeowlandData } from "@/lib/discord";

function number(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export default function Home() {
  const [server, setServer] = useState<MeowlandData>(fallbackData);
  const [live, setLive] = useState(false);

  useEffect(() => {
    fetch("/api/discord")
      .then((response) => response.json())
      .then((data) => {
        setServer(data);
        setLive(Boolean(data.live));
      })
      .catch(() => setLive(false));
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#111014] text-[#f4eee8]">
      <header className="site-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img src={server.iconUrl} alt="MeowLand server icon" className="h-9 w-9 rounded-full object-cover" />
            <span className="text-[13px] font-bold tracking-[.2em]">MEOWLAND</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-white/60 sm:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#community" className="hover:text-white">The community</a>
          </nav>
          <a href={server.inviteUrl} target="_blank" rel="noreferrer">
            <Button size="sm">Join Discord <ArrowUpRight size={14} /></Button>
          </a>
        </div>
      </header>

      <section id="top" className="hero-section relative">
        <div className="hero-art" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[620px] max-w-6xl items-center px-5 py-20 md:px-8 lg:grid-cols-[1fr_.85fr]">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.23em] text-[#d8a16b]">
              <span className="h-px w-7 bg-[#d8a16b]" /> The official community of Mew & Gxnai
            </p>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-.045em] sm:text-6xl lg:text-[4.5rem]">
              Your little place<br />on the <span className="text-[#d9a06b]">internet.</span>
            </h1>
            <p className="mt-7 max-w-lg text-[15px] leading-8 text-[#c2b9b5]">
              Welcome to MeowLand 🐾 Hang out, meet people, level up and unlock exclusive cat roles. A chill, friendly space to make yourself at home.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={server.inviteUrl} target="_blank" rel="noreferrer"><Button>Come hang out <ArrowUpRight size={16} /></Button></a>
              <a href="#about"><Button variant="outline">Take a look</Button></a>
            </div>
            <div className="mt-9 flex items-center gap-2 text-xs text-white/45">
              <span className={`h-2 w-2 rounded-full ${live ? "bg-emerald-400" : "bg-amber-400"}`} />
              {live ? "Discord stats are live" : "Community stats"}
              <span className="px-1 text-white/20">·</span> SFW community
            </div>
          </div>
          <div className="hidden lg:block" />
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 py-9 md:px-8">
        <div className="stats-strip grid grid-cols-3 divide-x divide-white/10">
          <Stat icon={<Users size={16} />} label="Lovely members" value={number(server.members)} />
          <Stat icon={<span className="online-dot" />} label="Around right now" value={number(server.online)} />
          <Stat icon={<Zap size={16} />} label="Server boosts" value={`${number(server.boosts)} · Tier ${server.boostTier}`} />
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">A GOOD PLACE TO LAND</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A server with a little bit of everything.</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">Whether you want to chat, find people to hang out with or work your way towards a new role, there's room for you here.</p>
        </div>
        <div id="community" className="mt-12 grid gap-4 md:grid-cols-3">
          <InfoCard icon={<MessageCircle />} title="Find your people" text="Drop into the conversation, meet the community and make some new friends." />
          <InfoCard icon={<Cat />} title="Level up" text="Be active, level up and unlock exclusive cat-themed roles along the way." />
          <InfoCard icon={<ShieldCheck />} title="Keep it welcoming" text="A SFW, moderated space built around keeping the atmosphere friendly." />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="join-panel relative overflow-hidden rounded-2xl border border-white/10 px-7 py-12 text-center sm:px-12 sm:py-16">
          <div className="relative z-10 mx-auto max-w-xl">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#d9a06b]/30 text-[#d9a06b]"><Heart size={19} /></div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">See you in MeowLand.</h2>
            <p className="mt-4 text-sm leading-7 text-white/55">The door's open. Come say hi to Mew, Gxnai and the rest of the community.</p>
            <a href={server.inviteUrl} target="_blank" rel="noreferrer" className="mt-7 inline-block"><Button>Join the server <ArrowUpRight size={16} /></Button></a>
            <p className="mt-4 text-[11px] text-white/35">discord.gg/mewland · Free to join</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[.08]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span className="flex items-center gap-2"><img src={server.iconUrl} alt="" className="h-5 w-5 rounded-full" /> MeowLand community</span>
          <span>Not affiliated with Discord, Inc.</span>
          <a href={server.inviteUrl} target="_blank" rel="noreferrer" className="hover:text-white">discord.gg/mewland <ArrowUpRight className="inline" size={12} /></a>
        </div>
      </footer>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="flex flex-col items-center gap-2 px-2 py-4 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
    <span className="text-[#d9a06b]">{icon}</span>
    <div><div className="text-lg font-semibold tracking-tight sm:text-xl">{value}</div><div className="mt-1 text-[11px] text-white/40">{label}</div></div>
  </div>;
}

function InfoCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <Card className="info-card p-6">
    <div className="mb-5 text-[#d9a06b]">{icon}</div>
    <h3 className="text-base font-semibold">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-white/45">{text}</p>
  </Card>;
}
