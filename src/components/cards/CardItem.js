"use client";

import {
  Droplets,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";

function SocialIcon({ href, icon: Icon, label }) {
  const enabled = Boolean(href);

  if (enabled) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-600 transition-all duration-300 hover:scale-110 hover:bg-brand-600 hover:text-white hover:shadow-glow dark:bg-brand-950 dark:text-brand-400 dark:hover:bg-brand-600 dark:hover:text-white"
      >
        <Icon className="h-4 w-4" />
      </a>
    );
  }

  return (
    <span
      aria-label={`${label} not available`}
      className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full bg-slate-100 text-slate-400 opacity-40 dark:bg-slate-800 dark:text-slate-500"
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

export default function CardItem({ card }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 p-6 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-glow dark:border-slate-700/60 dark:bg-slate-900/70">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex flex-col items-center text-center">
        
        <div className="relative aspect-[2/3] w-48 overflow-hidden rounded-xl border-2 border-white shadow-soft ring-2 ring-brand-500/10 transition-transform duration-500 group-hover:scale-102 dark:border-slate-800">
          <Image
            src={card.imageUrl || "/placeholder.jpg"}
            alt={card.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 192px, 192px"
            priority={false}
            unoptimized // <--- এই লাইনটি এখানে যোগ করা হয়েছে
          />
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
          {card.name}
        </h3>

        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600 dark:bg-red-950 dark:text-red-400">
          <Droplets className="h-3 w-3" />
          {card.bloodGroup}
        </span>

        <div className="mt-4 w-full space-y-2 text-left text-sm text-slate-600 dark:text-slate-400">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200">
                {card.district}
              </strong>
              <br />
              {card.address}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-brand-500" />
            <a
              href={`tel:${card.phoneNumber}`}
              className="transition-colors hover:text-brand-600"
            >
              {card.phoneNumber}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-brand-500" />
            <a
              href={`mailto:${card.email}`}
              className="transition-colors hover:text-brand-600"
            >
              {card.email}
            </a>
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <SocialIcon
            href={card.facebook}
            icon={Facebook}
            label="Facebook"
          />
          <SocialIcon
            href={card.instagram}
            icon={Instagram}
            label="Instagram"
          />
          <SocialIcon
            href={card.linkedin}
            icon={Linkedin}
            label="LinkedIn"
          />
          <SocialIcon
            href={card.email ? `mailto:${card.email}` : null}
            icon={Mail}
            label="Email"
          />
        </div>
      </div>
    </article>
  );
}