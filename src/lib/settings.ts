import { promises as fs } from "fs";
import path from "path";
import mongoose, { Schema, models, model } from "mongoose";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";

export type SettingsDoc = {
  gtmId: string;
  updatedAt?: Date;
};

const SettingsSchema = new Schema<SettingsDoc>(
  {
    gtmId: { type: String, default: "" },
  },
  { timestamps: true },
);

export const SettingsModel =
  models.Settings || model<SettingsDoc>("Settings", SettingsSchema);

const FALLBACK_FILE = path.join(process.cwd(), ".data", "settings.json");

async function readFallback(): Promise<SettingsDoc> {
  try {
    const raw = await fs.readFile(FALLBACK_FILE, "utf8");
    return JSON.parse(raw) as SettingsDoc;
  } catch {
    return { gtmId: process.env.NEXT_PUBLIC_GTM_ID || "" };
  }
}

async function writeFallback(data: SettingsDoc) {
  await fs.mkdir(path.dirname(FALLBACK_FILE), { recursive: true });
  await fs.writeFile(FALLBACK_FILE, JSON.stringify(data, null, 2), "utf8");
}

export async function getGtmId(): Promise<string> {
  if (isMongoConfigured()) {
    await connectMongo();
    let doc = await SettingsModel.findOne().lean();
    if (!doc) {
      const created = await SettingsModel.create({
        gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
      });
      return created.gtmId || "";
    }
    return doc.gtmId || "";
  }
  const fallback = await readFallback();
  return fallback.gtmId || "";
}

export async function setGtmId(gtmId: string): Promise<string> {
  const clean = gtmId.trim();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await SettingsModel.findOneAndUpdate(
      {},
      { gtmId: clean },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    return doc.gtmId || "";
  }
  await writeFallback({ gtmId: clean });
  return clean;
}

// silence unused import warning if tree-shaken
void mongoose;
