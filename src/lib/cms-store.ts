import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { INITIAL_CMS_STATE, type AdminCmsState } from "@/lib/admin-cms-data";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms-content.json");

export async function readCmsState(): Promise<AdminCmsState> {
  try {
    const raw = await readFile(CMS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AdminCmsState>;
    return { ...INITIAL_CMS_STATE, ...parsed };
  } catch {
    return INITIAL_CMS_STATE;
  }
}

export async function writeCmsState(next: AdminCmsState): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(CMS_FILE, JSON.stringify(next, null, 2), "utf8");
}

export async function deleteCmsState(): Promise<void> {
  try {
    await unlink(CMS_FILE);
  } catch {
    // file does not exist
  }
}
