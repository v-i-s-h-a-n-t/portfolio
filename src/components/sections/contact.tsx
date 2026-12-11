import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SocialLinks } from "@/components/shared/social-links";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="rounded-xl border border-primary/20 bg-accent/40 p-6 sm:p-10"
    >
      <p className="mb-5 font-mono text-xs tracking-wider text-primary uppercase">
        04 / Get in touch
      </p>
      <h2
        className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
        id="contact-heading"
      >
        Good things start with a conversation.
      </h2>
      <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
        Always interested in learning, collaborating and exploring new
        opportunities in software engineering.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
        <Link className={buttonVariants({ size: "lg" })} href="/contact">
          Let&apos;s connect <ArrowUpRight aria-hidden="true" />
        </Link>
        <SocialLinks links={profile.socials} />
      </div>
    </section>
  );
}
