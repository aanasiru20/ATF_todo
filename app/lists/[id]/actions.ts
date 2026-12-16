"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addItem(formData: FormData) {
  const listId = String(formData.get("listId") || "");
  const text = String(formData.get("text") || "").trim();
  if (!listId || !text) return;

  const supabase = createClient();
  await supabase.from("items").insert({ list_id: listId, text });
  revalidatePath(`/lists/${listId}`);
}

export async function editItem(formData: FormData) {
  const id = String(formData.get("id") || "");
  const listId = String(formData.get("listId") || "");
  const text = String(formData.get("text") || "").trim();
  if (!id || !text) return;

  const supabase = createClient();
  await supabase.from("items").update({ text }).eq("id", id);
  revalidatePath(`/lists/${listId}`);
}

export async function toggleItem(formData: FormData) {
  const id = String(formData.get("id") || "");
  const listId = String(formData.get("listId") || "");
  const done = formData.get("done") === "true";
  if (!id) return;

  const supabase = createClient();
  await supabase.from("items").update({ done: !done }).eq("id", id);
  revalidatePath(`/lists/${listId}`);
}

export async function deleteItem(formData: FormData) {
  const id = String(formData.get("id") || "");
  const listId = String(formData.get("listId") || "");
  if (!id) return;

  const supabase = createClient();
  await supabase.from("items").delete().eq("id", id);
  revalidatePath(`/lists/${listId}`);
}
