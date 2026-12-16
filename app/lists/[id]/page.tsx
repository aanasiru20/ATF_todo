import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { addItem, editItem, toggleItem, deleteItem } from "./actions";

export default async function ListPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();

  // RLS means this returns null for a list that doesn't belong to the
  // logged-in user — including one that exists but belongs to someone
  // else — so a guessed/edited URL can't leak another user's list.
  const { data: list } = await supabase
    .from("lists")
    .select("id, name")
    .eq("id", params.id)
    .single();

  if (!list) notFound();

  const { data: items } = await supabase
    .from("items")
    .select("id, text, done")
    .eq("list_id", params.id)
    .order("created_at", { ascending: true });

  const openCount = (items ?? []).filter((i) => !i.done).length;

  return (
    <main className="wrap">
      <p>
        <Link href="/dashboard">&larr; All lists</Link>
      </p>
      <div className="topbar">
        <h1>{list.name}</h1>
        <span className="muted">{openCount} open</span>
      </div>

      <form className="new-row" action={addItem}>
        <input type="hidden" name="listId" value={list.id} />
        <input name="text" type="text" placeholder="Add an item" required />
        <button type="submit">Add</button>
      </form>

      {(items ?? []).length === 0 && (
        <p className="muted">No items yet — add your first one above.</p>
      )}

      {(items ?? []).map((item) => (
        <div className={`item-row ${item.done ? "done" : ""}`} key={item.id}>
          <form action={toggleItem}>
            <input type="hidden" name="id" value={item.id} />
            <input type="hidden" name="listId" value={list.id} />
            <input type="hidden" name="done" value={String(item.done)} />
            <button type="submit" className="ghost" style={{ minWidth: "5.5rem" }}>
              {item.done ? "Mark open" : "Mark done"}
            </button>
          </form>

          <form className="inline-form item-text" action={editItem}>
            <input type="hidden" name="id" value={item.id} />
            <input type="hidden" name="listId" value={list.id} />
            <input name="text" type="text" defaultValue={item.text} />
            <button type="submit" className="ghost">
              Save
            </button>
          </form>

          <form action={deleteItem}>
            <input type="hidden" name="id" value={item.id} />
            <input type="hidden" name="listId" value={list.id} />
            <button type="submit" className="ghost danger">
              Delete
            </button>
          </form>
        </div>
      ))}
    </main>
  );
}
