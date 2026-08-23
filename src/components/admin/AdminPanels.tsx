"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, Copy, Link2, Plus, Save, Trash2 } from "lucide-react";
import {
  DEFAULT_SITE_CONTENT,
  type ProjectItem,
  type SiteContent,
  type SkillBar,
  type SocialLink,
  type StatItem,
  type TextCard,
} from "@/lib/site-content-defaults";

const ADMIN_KEY =
  typeof process !== "undefined"
    ? process.env.NEXT_PUBLIC_ADMIN_API_KEY || "iot-admin"
    : "iot-admin";

type Tab =
  | "brand"
  | "home"
  | "about"
  | "landing"
  | "projects"
  | "skills"
  | "contact"
  | "gtm"
  | "utm";

const tabs: { id: Tab; label: string }[] = [
  { id: "brand", label: "Brand" },
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "landing", label: "Landing" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "gtm", label: "GTM" },
  { id: "utm", label: "UTM links" },
];

const CONTENT_TABS: Tab[] = [
  "brand",
  "home",
  "about",
  "landing",
  "projects",
  "skills",
  "contact",
];

const field =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--accent)]";
const labelCls = "block text-sm text-white/65";
const btnGhost =
  "inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/5";

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <label className={labelCls}>
      {label}
      {multiline ? (
        <textarea
          value={value}
          rows={3}
          onChange={(e) => onChange(e.target.value)}
          className={field}
        />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={field} />
      )}
    </label>
  );
}

function CardListEditor({
  items,
  onChange,
  allowAdd,
}: {
  items: TextCard[];
  onChange: (next: TextCard[]) => void;
  allowAdd?: boolean;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-white/10 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs text-white/45">Card {i + 1}</p>
            <button
              type="button"
              className={btnGhost}
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            >
              <Trash2 size={12} /> Remove
            </button>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <Field
              label="Title"
              value={item.title}
              onChange={(title) => {
                const next = [...items];
                next[i] = { ...next[i], title };
                onChange(next);
              }}
            />
            <Field
              label="Body"
              value={item.body}
              multiline
              onChange={(body) => {
                const next = [...items];
                next[i] = { ...next[i], body };
                onChange(next);
              }}
            />
          </div>
        </div>
      ))}
      {allowAdd !== false && (
        <button
          type="button"
          className={btnGhost}
          onClick={() => onChange([...items, { title: "New item", body: "" }])}
        >
          <Plus size={12} /> Add card
        </button>
      )}
    </div>
  );
}

const emptyProject = (): ProjectItem => ({
  title: "New project",
  category: "Frontend",
  image: "/images/captioncraftt.png",
  desc: "",
  tech: ["React"],
  code: "",
  demo: "",
});

export function AdminControlCenter() {
  const [tab, setTab] = useState<Tab>("brand");
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [gtmId, setGtmId] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void Promise.all([
      fetch("/api/settings/content").then((r) => r.json()),
      fetch("/api/settings/gtm").then((r) => r.json()),
    ]).then(([c, g]) => {
      if (c?.home) setContent(c);
      setGtmId(g.gtmId || "");
    });
  }, []);

  async function saveContent() {
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/settings/content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": ADMIN_KEY,
        },
        body: JSON.stringify(content),
      });
      if (!res.ok) throw new Error("fail");
      const data = await res.json();
      setContent(data);
      setStatus("Content saved — refresh the site to see changes");
    } catch {
      setStatus("Failed — check ADMIN_API_KEY");
    } finally {
      setLoading(false);
    }
  }

  async function saveGtm(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/settings/gtm", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": ADMIN_KEY,
        },
        body: JSON.stringify({ gtmId }),
      });
      if (!res.ok) throw new Error("fail");
      const data = await res.json();
      setGtmId(data.gtmId || "");
      setStatus("GTM saved");
    } catch {
      setStatus("Failed — check ADMIN_API_KEY");
    } finally {
      setLoading(false);
    }
  }

  const showSave = CONTENT_TABS.includes(tab);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              tab === t.id
                ? "bg-[var(--accent)] text-[#04120f]"
                : "border border-white/10 text-white/70 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "brand" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">Brand & footer</h2>
          <Field
            label="Brand name"
            value={content.brand.name}
            onChange={(name) => setContent((c) => ({ ...c, brand: { ...c.brand, name } }))}
          />
          <Field
            label="Footer blurb"
            multiline
            value={content.brand.footerBlurb}
            onChange={(footerBlurb) =>
              setContent((c) => ({ ...c, brand: { ...c.brand, footerBlurb } }))
            }
          />
        </section>
      )}

      {tab === "home" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">Home page</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Eyebrow"
              value={content.home.eyebrow}
              onChange={(eyebrow) => setContent((c) => ({ ...c, home: { ...c.home, eyebrow } }))}
            />
            <Field
              label="Headline (before accent)"
              value={content.home.headlineBefore}
              onChange={(headlineBefore) =>
                setContent((c) => ({ ...c, home: { ...c.home, headlineBefore } }))
              }
            />
            <Field
              label="Headline accent"
              value={content.home.headlineAccent}
              onChange={(headlineAccent) =>
                setContent((c) => ({ ...c, home: { ...c.home, headlineAccent } }))
              }
            />
            <Field
              label="Primary CTA"
              value={content.home.primaryCta}
              onChange={(primaryCta) =>
                setContent((c) => ({ ...c, home: { ...c.home, primaryCta } }))
              }
            />
            <Field
              label="Secondary CTA"
              value={content.home.secondaryCta}
              onChange={(secondaryCta) =>
                setContent((c) => ({ ...c, home: { ...c.home, secondaryCta } }))
              }
            />
          </div>
          <Field
            label="Subhead"
            multiline
            value={content.home.subhead}
            onChange={(subhead) => setContent((c) => ({ ...c, home: { ...c.home, subhead } }))}
          />

          <h3 className="pt-2 text-sm font-semibold text-white/80">Stats</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {content.home.stats.map((stat, i) => (
              <div key={i} className="grid grid-cols-2 gap-2">
                <Field
                  label="Value"
                  value={stat.value}
                  onChange={(value) => {
                    const stats = [...content.home.stats] as StatItem[];
                    stats[i] = { ...stats[i], value };
                    setContent((c) => ({ ...c, home: { ...c.home, stats } }));
                  }}
                />
                <Field
                  label="Label"
                  value={stat.label}
                  onChange={(label) => {
                    const stats = [...content.home.stats] as StatItem[];
                    stats[i] = { ...stats[i], label };
                    setContent((c) => ({ ...c, home: { ...c.home, stats } }));
                  }}
                />
              </div>
            ))}
          </div>

          <h3 className="pt-2 text-sm font-semibold text-white/80">Services cards (home)</h3>
          <CardListEditor
            items={content.home.differences}
            onChange={(differences) =>
              setContent((c) => ({ ...c, home: { ...c.home, differences } }))
            }
          />

          <h3 className="pt-2 text-sm font-semibold text-white/80">Build path + CTA</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Path label"
              value={content.home.pathLabel}
              onChange={(pathLabel) => setContent((c) => ({ ...c, home: { ...c.home, pathLabel } }))}
            />
            <Field
              label="Path title"
              value={content.home.pathTitle}
              onChange={(pathTitle) => setContent((c) => ({ ...c, home: { ...c.home, pathTitle } }))}
            />
          </div>
          <Field
            label="Path body"
            multiline
            value={content.home.pathBody}
            onChange={(pathBody) => setContent((c) => ({ ...c, home: { ...c.home, pathBody } }))}
          />
          {content.home.pathSteps.map((step, i) => (
            <Field
              key={i}
              label={`Step ${i + 1}`}
              value={step}
              onChange={(v) => {
                const pathSteps = [...content.home.pathSteps];
                pathSteps[i] = v;
                setContent((c) => ({ ...c, home: { ...c.home, pathSteps } }));
              }}
            />
          ))}
          <Field
            label="CTA title"
            value={content.home.ctaTitle}
            onChange={(ctaTitle) => setContent((c) => ({ ...c, home: { ...c.home, ctaTitle } }))}
          />
          <Field
            label="CTA body"
            multiline
            value={content.home.ctaBody}
            onChange={(ctaBody) => setContent((c) => ({ ...c, home: { ...c.home, ctaBody } }))}
          />
          <Field
            label="CTA button"
            value={content.home.ctaButton}
            onChange={(ctaButton) => setContent((c) => ({ ...c, home: { ...c.home, ctaButton } }))}
          />
        </section>
      )}

      {tab === "about" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">About section</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Title"
              value={content.about.title}
              onChange={(title) => setContent((c) => ({ ...c, about: { ...c.about, title } }))}
            />
            <Field
              label="Heading"
              value={content.about.heading}
              onChange={(heading) => setContent((c) => ({ ...c, about: { ...c.about, heading } }))}
            />
          </div>
          <Field
            label="Subtitle"
            multiline
            value={content.about.subtitle}
            onChange={(subtitle) => setContent((c) => ({ ...c, about: { ...c.about, subtitle } }))}
          />
          <h3 className="text-sm font-semibold text-white/80">Paragraphs</h3>
          {content.about.paragraphs.map((p, i) => (
            <div key={i} className="space-y-2">
              <Field
                label={`Paragraph ${i + 1}`}
                multiline
                value={p}
                onChange={(v) => {
                  const paragraphs = [...content.about.paragraphs];
                  paragraphs[i] = v;
                  setContent((c) => ({ ...c, about: { ...c.about, paragraphs } }));
                }}
              />
              <button
                type="button"
                className={btnGhost}
                onClick={() =>
                  setContent((c) => ({
                    ...c,
                    about: {
                      ...c.about,
                      paragraphs: c.about.paragraphs.filter((_, idx) => idx !== i),
                    },
                  }))
                }
              >
                <Trash2 size={12} /> Remove paragraph
              </button>
            </div>
          ))}
          <button
            type="button"
            className={btnGhost}
            onClick={() =>
              setContent((c) => ({
                ...c,
                about: { ...c.about, paragraphs: [...c.about.paragraphs, ""] },
              }))
            }
          >
            <Plus size={12} /> Add paragraph
          </button>

          <Field
            label="Tags (comma separated)"
            value={content.about.tags.join(", ")}
            onChange={(v) =>
              setContent((c) => ({
                ...c,
                about: {
                  ...c.about,
                  tags: v
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                },
              }))
            }
          />

          <h3 className="text-sm font-semibold text-white/80">Skill bars</h3>
          {content.about.skills.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-white/10 p-3 md:grid-cols-[1fr_100px_auto]">
              <Field
                label="Name"
                value={s.name}
                onChange={(name) => {
                  const skills = [...content.about.skills] as SkillBar[];
                  skills[i] = { ...skills[i], name };
                  setContent((c) => ({ ...c, about: { ...c.about, skills } }));
                }}
              />
              <Field
                label="%"
                value={String(s.percent)}
                onChange={(percent) => {
                  const skills = [...content.about.skills] as SkillBar[];
                  skills[i] = { ...skills[i], percent: Number(percent) || 0 };
                  setContent((c) => ({ ...c, about: { ...c.about, skills } }));
                }}
              />
              <button
                type="button"
                className={`${btnGhost} self-end`}
                onClick={() =>
                  setContent((c) => ({
                    ...c,
                    about: {
                      ...c.about,
                      skills: c.about.skills.filter((_, idx) => idx !== i),
                    },
                  }))
                }
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
          <button
            type="button"
            className={btnGhost}
            onClick={() =>
              setContent((c) => ({
                ...c,
                about: {
                  ...c.about,
                  skills: [...c.about.skills, { name: "New skill", percent: 80 }],
                },
              }))
            }
          >
            <Plus size={12} /> Add skill bar
          </button>
        </section>
      )}

      {tab === "landing" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">Landing page</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Label"
              value={content.landing.label}
              onChange={(label) => setContent((c) => ({ ...c, landing: { ...c.landing, label } }))}
            />
            <Field
              label="CTA"
              value={content.landing.cta}
              onChange={(cta) => setContent((c) => ({ ...c, landing: { ...c.landing, cta } }))}
            />
            <Field
              label="Headline before"
              value={content.landing.headlineBefore}
              onChange={(headlineBefore) =>
                setContent((c) => ({ ...c, landing: { ...c.landing, headlineBefore } }))
              }
            />
            <Field
              label="Headline accent"
              value={content.landing.headlineAccent}
              onChange={(headlineAccent) =>
                setContent((c) => ({ ...c, landing: { ...c.landing, headlineAccent } }))
              }
            />
          </div>
          <Field
            label="Subhead"
            multiline
            value={content.landing.subhead}
            onChange={(subhead) => setContent((c) => ({ ...c, landing: { ...c.landing, subhead } }))}
          />
          <h3 className="text-sm font-semibold text-white/80">Service pillars</h3>
          <CardListEditor
            items={content.landing.pillars}
            onChange={(pillars) => setContent((c) => ({ ...c, landing: { ...c.landing, pillars } }))}
          />
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Partners label"
              value={content.landing.partnersLabel}
              onChange={(partnersLabel) =>
                setContent((c) => ({ ...c, landing: { ...c.landing, partnersLabel } }))
              }
            />
            <Field
              label="Partners CTA"
              value={content.landing.partnersCta}
              onChange={(partnersCta) =>
                setContent((c) => ({ ...c, landing: { ...c.landing, partnersCta } }))
              }
            />
          </div>
          <Field
            label="Partners title"
            value={content.landing.partnersTitle}
            onChange={(partnersTitle) =>
              setContent((c) => ({ ...c, landing: { ...c.landing, partnersTitle } }))
            }
          />
          <Field
            label="Partners body"
            multiline
            value={content.landing.partnersBody}
            onChange={(partnersBody) =>
              setContent((c) => ({ ...c, landing: { ...c.landing, partnersBody } }))
            }
          />
        </section>
      )}

      {tab === "projects" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Projects ({content.projects.length})</h2>
            <button
              type="button"
              className={btnGhost}
              onClick={() =>
                setContent((c) => ({ ...c, projects: [...c.projects, emptyProject()] }))
              }
            >
              <Plus size={12} /> Add project
            </button>
          </div>
          <p className="text-sm text-white/50">
            Image path like <code className="text-[var(--accent)]">/images/yourfile.png</code> (put
            files in <code className="text-[var(--accent)]">public/images/</code>).
          </p>
          {content.projects.map((p, i) => (
            <div key={i} className="space-y-3 rounded-xl border border-white/10 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/80">#{i + 1}</p>
                <button
                  type="button"
                  className={btnGhost}
                  onClick={() =>
                    setContent((c) => ({
                      ...c,
                      projects: c.projects.filter((_, idx) => idx !== i),
                    }))
                  }
                >
                  <Trash2 size={12} /> Remove
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <Field
                  label="Title"
                  value={p.title}
                  onChange={(title) => {
                    const projects = [...content.projects];
                    projects[i] = { ...projects[i], title };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
                <Field
                  label="Category"
                  value={p.category}
                  onChange={(category) => {
                    const projects = [...content.projects];
                    projects[i] = { ...projects[i], category };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
                <Field
                  label="Image path"
                  value={p.image}
                  onChange={(image) => {
                    const projects = [...content.projects];
                    projects[i] = { ...projects[i], image };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
                <Field
                  label="Tech (comma separated)"
                  value={p.tech.join(", ")}
                  onChange={(v) => {
                    const projects = [...content.projects];
                    projects[i] = {
                      ...projects[i],
                      tech: v
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
                <Field
                  label="Demo URL"
                  value={p.demo || ""}
                  onChange={(demo) => {
                    const projects = [...content.projects];
                    projects[i] = { ...projects[i], demo };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
                <Field
                  label="Code URL"
                  value={p.code || ""}
                  onChange={(code) => {
                    const projects = [...content.projects];
                    projects[i] = { ...projects[i], code };
                    setContent((c) => ({ ...c, projects }));
                  }}
                />
              </div>
              <Field
                label="Description"
                multiline
                value={p.desc}
                onChange={(desc) => {
                  const projects = [...content.projects];
                  projects[i] = { ...projects[i], desc };
                  setContent((c) => ({ ...c, projects }));
                }}
              />
            </div>
          ))}
        </section>
      )}

      {tab === "skills" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">Skills marquee</h2>
          <Field
            label="Skills (comma separated)"
            multiline
            value={content.skillsList.join(", ")}
            onChange={(v) =>
              setContent((c) => ({
                ...c,
                skillsList: v
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              }))
            }
          />
          <p className="text-xs text-white/45">{content.skillsList.length} skills</p>
        </section>
      )}

      {tab === "contact" && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">Contact page</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Label"
              value={content.contact.label}
              onChange={(label) => setContent((c) => ({ ...c, contact: { ...c.contact, label } }))}
            />
            <Field
              label="Headline before"
              value={content.contact.headlineBefore}
              onChange={(headlineBefore) =>
                setContent((c) => ({ ...c, contact: { ...c.contact, headlineBefore } }))
              }
            />
            <Field
              label="Headline accent"
              value={content.contact.headlineAccent}
              onChange={(headlineAccent) =>
                setContent((c) => ({ ...c, contact: { ...c.contact, headlineAccent } }))
              }
            />
            <Field
              label="Phone"
              value={content.contact.phone}
              onChange={(phone) => setContent((c) => ({ ...c, contact: { ...c.contact, phone } }))}
            />
            <Field
              label="Email"
              value={content.contact.email}
              onChange={(email) => setContent((c) => ({ ...c, contact: { ...c.contact, email } }))}
            />
            <Field
              label="Location"
              value={content.contact.location}
              onChange={(location) =>
                setContent((c) => ({ ...c, contact: { ...c.contact, location } }))
              }
            />
            <Field
              label="WhatsApp URL"
              value={content.contact.whatsapp}
              onChange={(whatsapp) =>
                setContent((c) => ({ ...c, contact: { ...c.contact, whatsapp } }))
              }
            />
          </div>
          <Field
            label="Subhead"
            multiline
            value={content.contact.subhead}
            onChange={(subhead) => setContent((c) => ({ ...c, contact: { ...c.contact, subhead } }))}
          />

          <h3 className="text-sm font-semibold text-white/80">Social links</h3>
          {content.contact.socials.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-white/10 p-3 md:grid-cols-[1fr_1fr_auto]">
              <Field
                label="Label"
                value={s.label}
                onChange={(label) => {
                  const socials = [...content.contact.socials] as SocialLink[];
                  socials[i] = { ...socials[i], label };
                  setContent((c) => ({ ...c, contact: { ...c.contact, socials } }));
                }}
              />
              <Field
                label="URL"
                value={s.url}
                onChange={(url) => {
                  const socials = [...content.contact.socials] as SocialLink[];
                  socials[i] = { ...socials[i], url };
                  setContent((c) => ({ ...c, contact: { ...c.contact, socials } }));
                }}
              />
              <button
                type="button"
                className={`${btnGhost} self-end`}
                onClick={() =>
                  setContent((c) => ({
                    ...c,
                    contact: {
                      ...c.contact,
                      socials: c.contact.socials.filter((_, idx) => idx !== i),
                    },
                  }))
                }
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
          <button
            type="button"
            className={btnGhost}
            onClick={() =>
              setContent((c) => ({
                ...c,
                contact: {
                  ...c.contact,
                  socials: [...c.contact.socials, { label: "Link", url: "https://" }],
                },
              }))
            }
          >
            <Plus size={12} /> Add social
          </button>
        </section>
      )}

      {tab === "gtm" && (
        <form onSubmit={saveGtm} className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
          <h2 className="text-lg font-semibold">GTM Configuration</h2>
          <Field label="GTM Container ID" value={gtmId} onChange={setGtmId} />
          <button type="submit" disabled={loading} className="nx-btn-primary disabled:opacity-60">
            {loading ? "Saving…" : "Save GTM"}
          </button>
        </form>
      )}

      {tab === "utm" && <UtmLinkGenerator />}

      {showSave && (
        <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#0a1218]/95 p-4 backdrop-blur">
          <button
            type="button"
            disabled={loading}
            onClick={() => void saveContent()}
            className="nx-btn-primary disabled:opacity-60"
          >
            <Save size={16} /> {loading ? "Saving…" : "Save all content"}
          </button>
          {status && <p className="text-sm text-[#66fc90]">{status}</p>}
        </div>
      )}

      {!showSave && status && <p className="text-sm text-[#66fc90]">{status}</p>}
    </div>
  );
}

export function UtmLinkGenerator() {
  const [origin, setOrigin] = useState("");
  const [path, setPath] = useState("/landing");
  const [model, setModel] = useState("iot-live-orb");
  const [utm, setUtm] = useState({
    utm_source: "linkedin",
    utm_medium: "cpc",
    utm_campaign: "3d_launch",
    utm_content: "hero_orb",
    utm_term: "professional-tech",
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const preview = useMemo(() => {
    if (!origin) return "";
    const url = new URL(path || "/", origin);
    url.searchParams.set("model", model);
    Object.entries(utm).forEach(([k, v]) => {
      if (v) url.searchParams.set(k, v);
    });
    return url.toString();
  }, [origin, path, model, utm]);

  async function copy() {
    await navigator.clipboard.writeText(preview);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0e2135] p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Link2 size={18} /> Campaign & 3D Model URL Generator
      </h2>
      <p className="text-sm text-white/55">
        Domain auto-detected: <span className="text-white/80">{origin || "…"}</span>
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <label className={labelCls}>
          Path
          <select value={path} onChange={(e) => setPath(e.target.value)} className={field}>
            <option value="/">Home (/)</option>
            <option value="/landing">Landing page</option>
            <option value="/contact">Contact</option>
          </select>
        </label>
        <label className={labelCls}>
          3D Model
          <select value={model} onChange={(e) => setModel(e.target.value)} className={field}>
            <option value="iot-live-orb">Live Orb</option>
            <option value="iot-device-core">Device Core</option>
          </select>
        </label>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {(
          [
            ["utm_source", "utm_source"],
            ["utm_medium", "utm_medium"],
            ["utm_campaign", "utm_campaign"],
            ["utm_content", "utm_content"],
            ["utm_term", "utm_term"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className={labelCls}>
            {label}
            <input
              value={utm[key]}
              onChange={(e) => setUtm((u) => ({ ...u, [key]: e.target.value }))}
              className={field}
            />
          </label>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-[var(--bg)] p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-white/45">Live preview</p>
        <p className="mt-2 break-all text-sm text-[#00f3d1]">{preview}</p>
      </div>

      <button type="button" onClick={() => void copy()} className="nx-btn-primary">
        {copied ? (
          <>
            Copied <Check size={16} />
          </>
        ) : (
          <>
            Copy Link <Copy size={16} />
          </>
        )}
      </button>
    </div>
  );
}

export function GtmConfigPanel() {
  return <AdminControlCenter />;
}
