"use server";
import { randomUUID } from "node:crypto";
import { requireAdminSession } from "./session";
export async function authorizeUpload(bucket: string, filename: string) {
  if (bucket !== "media" && bucket !== "documents")
    throw new Error("Invalid upload destination.");
  const { client } = await requireAdminSession(true);
  const path =
    randomUUID() +
    "-" +
    filename
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .slice(-150);
  const { data, error } = await client.storage
    .from(bucket)
    .createSignedUploadUrl(path);
  if (error || !data)
    throw new Error("Unable to authorize upload. Sign in again.");
  return { path, token: data.token };
}
