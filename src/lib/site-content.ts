import { promises as fs } from "fs";
import path from "path";
import mongoose, { Schema, models, model } from "mongoose";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";
import {
  DEFAULT_SITE_CONTENT,
  mergeContent,
  type SiteContent,
} from "@/lib/site-content-defaults";

export type { SiteContent, StatItem, TextCard, ProjectItem, SkillBar, SocialLink } from "@/lib/site-content-defaults";
export { DEFAULT_SITE_CONTENT, mergeContent } from "@/lib/site-content-defaults";

type ContentDoc = { content: SiteContent; updatedAt?: Date };

const ContentSchema = new Schema<ContentDoc>(
  {
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export const SiteContentModel =
  models.SiteContent || model<ContentDoc>("SiteContent", ContentSchema);

const FALLBACK_FILE = path.join(process.cwd(), ".data", "site-content.json");

async function readFallback(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(FALLBACK_FILE, "utf8");
    return mergeContent(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
}

async function writeFallback(data: SiteContent) {
  await fs.mkdir(path.dirname(FALLBACK_FILE), { recursive: true });
  await fs.writeFile(FALLBACK_FILE, JSON.stringify(data, null, 2), "utf8");
}

export async function getSiteContent(): Promise<SiteContent> {
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await SiteContentModel.findOne().lean();
    if (!doc?.content) {
      const created = await SiteContentModel.create({ content: DEFAULT_SITE_CONTENT });
      return mergeContent(created.content);
    }
    return mergeContent(doc.content as Partial<SiteContent>);
  }
  return readFallback();
}

export async function setSiteContent(content: SiteContent): Promise<SiteContent> {
  const clean = mergeContent(content);
  if (isMongoConfigured()) {
    await connectMongo();
    await SiteContentModel.findOneAndUpdate(
      {},
      { content: clean },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    return clean;
  }
  await writeFallback(clean);
  return clean;
}

void mongoose;
