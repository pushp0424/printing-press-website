import { NextResponse } from "next/server";
import { getSupabase, getSupabaseAdmin, isAdminPasscode } from "@/lib/supabase";

export async function GET(request: Request) {
  if (!isAdminPasscode(request.headers.get("x-admin-passcode"))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data || []);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to load inquiries." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const supabase = getSupabase();
    const { error } = await supabase.from("inquiries").insert([{ ...body, source: body.source || "contact", status: "new" }]);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to submit inquiry." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!isAdminPasscode(request.headers.get("x-admin-passcode"))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id, status } = await request.json();
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to update inquiry." }, { status: 500 });
  }
}
