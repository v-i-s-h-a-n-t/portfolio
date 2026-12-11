import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { ProfilePortrait } from "@/components/shared/profile-portrait";
import { SocialLinks } from "@/components/shared/social-links";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Introduction() {
  return (
    <section aria-labelledby="introduction-heading" className="space-y-8">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_240px] md:items-center md:gap-16">
        <div className="min-w-0 space-y-6">
          <p className="flex items-center gap-2.5 font-mono text-xs leading-relaxed text-primary sm:text-sm">
            <span
              className="size-2 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            {profile.role}
          </p>
          <div className="space-y-4">
            <p className="text-lg text-muted-foreground">Hi, I&apos;m</p>
            <h1
              className="font-heading text-4xl font-semibold tracking-[-0.045em]"
              id="introduction-heading"
            >
              {profile.name}
              <span className="text-primary">.</span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              I build software, explore emerging technologies and enjoy solving
              complex problems through engineering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a className={buttonVariants({ size: "lg" })} href="#selected-work">
              Explore my work <ArrowDown aria-hidden="true" />
            </a>
            <Link
              className={buttonVariants({ variant: "outline", size: "lg" })}
              href="/resume"
            >
              Résumé <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              Based in {profile.location}
            </p>
            <SocialLinks links={profile.socials} />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[240px] md:mx-0">
          <div className="rounded-2xl border border-border bg-card p-2">
            <ProfilePortrait
              image={{
                src: "/images/vishant-kumar.jpg",
                alt: "Portrait of Vishant Kumar",
              }}
            />
            <p className="px-2 pt-3 pb-1 font-mono text-xs text-muted-foreground">
              {profile.name} · {profile.location}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
        <p>{profile.degree}</p>
        <p>{profile.university}</p>
      </div>
    </section>
  );
}
