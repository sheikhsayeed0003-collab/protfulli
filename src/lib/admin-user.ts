import bcrypt from "bcryptjs";
import mongoose, { Schema, models, model } from "mongoose";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";

export type AdminUserDoc = {
  email: string;
  passwordHash: string;
  name: string;
};

const AdminUserSchema = new Schema<AdminUserDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Admin" },
  },
  { timestamps: true },
);

export const AdminUserModel =
  models.AdminUser || model<AdminUserDoc>("AdminUser", AdminUserSchema);

export async function ensureAdminUser() {
  if (!isMongoConfigured()) {
    throw new Error("MongoDB is not configured");
  }

  await connectMongo();

  const email = (process.env.ADMIN_EMAIL || "admin@iotprogrammers.com").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "Admin@123456";
  const existing = await AdminUserModel.findOne({ email }).lean();

  if (existing) {
    return { email: existing.email, name: existing.name, created: false };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const created = await AdminUserModel.create({
    email,
    passwordHash,
    name: "IoT Admin",
  });

  return { email: created.email, name: created.name, created: true };
}

export async function verifyAdminCredentials(email: string, password: string) {
  if (!isMongoConfigured()) {
    throw new Error("MongoDB is not configured");
  }

  await ensureAdminUser();
  await connectMongo();

  const user = await AdminUserModel.findOne({
    email: email.toLowerCase().trim(),
  });

  if (!user) return null;

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;

  return { id: String(user._id), email: user.email, name: user.name };
}

void mongoose;
