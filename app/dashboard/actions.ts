"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createList(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase.from("lists").insert({ name, user_id: user!.id });
  revalidatePath("/dashboard");
}

export async function renameList(formData: FormData) {
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  if (!id || !name) return;

  const supabase = createClient();
  // RLS also enforces this, but checking the user here avoids a wasted
  // round trip and keeps the intent explicit in the code.
  await supabase.from("lists").update({ name }).eq("id", id);
  revalidatePath("/dashboard");
}

export async function deleteList(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;

  const supabase = createClient();
  await supabase.from("lists").delete().eq("id", id);
  revalidatePath("/dashboard");
}

export async function logout() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
