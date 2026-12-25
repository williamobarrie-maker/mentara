import { connection } from "next/server";

// Setup check: reports whether each Supabase setting is present and working.
// It never returns the values themselves. Remove or lock down before launch.

async function check(url: string, key: string, admin = false): Promise<boolean> {
  try {
    const path = admin ? "/auth/v1/admin/users?per_page=1" : "/auth/v1/settings";
    const res = await fetch(`${url}${path}`, {
      headers: { apikey: key, ...(admin ? { Authorization: `Bearer ${key}` } : {}) },
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function GET() {
  await connection();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const publishable = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
  const secret = process.env.SUPABASE_SECRET_KEY ?? "";

  const urlLooksRight = /^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url);

  return Response.json({
    supabaseUrl: { set: url !== "", formatLooksRight: urlLooksRight },
    publishableKey: {
      set: publishable !== "",
      formatLooksRight: publishable.startsWith("sb_publishable_"),
      works: urlLooksRight && publishable ? await check(url, publishable) : false,
    },
    secretKey: {
      set: secret !== "",
      formatLooksRight: secret.startsWith("sb_secret_"),
      works: urlLooksRight && secret ? await check(url, secret, true) : false,
    },
  });
}
