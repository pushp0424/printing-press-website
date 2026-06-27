import { NextResponse } from "next/server";
import { gallery } from "@/lib/data";
import { getSupabase, getSupabaseAdmin, isAdminPasscode } from "@/lib/supabase";

export async function GET() {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from("gallery_images").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json(gallery);
    return NextResponse.json(data && data.length ? data : gallery);
  } catch {
    return NextResponse.json(gallery);
  }
}

export async function POST(request: Request) {
  if (!isAdminPasscode(request.headers.get("x-admin-passcode"))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("gallery_images").insert([body]);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to add image." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminPasscode(request.headers.get("x-admin-passcode"))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await request.json();
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("gallery_images").delete().eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to delete image." }, { status: 500 });
  }
}
