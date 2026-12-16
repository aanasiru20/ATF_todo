import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createList, renameList, logout } from "./actions";
import DeleteListButton from "./DeleteListButton";

export default async function DashboardPage() {
  const supabase = createClient();

  const { data: lists } = await supabase
    .from("lists")
    .select("id, name")
    .order("created_at", { ascending: false });

  const listsWithCounts = await Promise.all(
    (lists ?? []).map(async (list) => {
      const { count } = await supabase
        .from("items")
        .select("id", { count: "exact", head: true })
        .eq("list_id", list.id)
        .eq("done", false);
      return { ...list, openCount: count ?? 0 };
    })
  );

  return (
    <main className="wrap">
      <div className="topbar">
        <h1>Your lists</h1>
        <form action={logout}>
          <button type="submit" className="ghost">
            Log out
          </button>
        </form>
      </div>

      <form className="new-row" action={createList}>
        <input name="name" type="text" placeholder="New list name" required />
        <button type="submit">Add list</button>
      </form>

      {listsWithCounts.length === 0 && (
        <p className="muted">No lists yet — create your first one above.</p>
      )}

      {listsWithCounts.map((list) => (
        <div className="list-row" key={list.id}>
          <div>
            <Link href={`/lists/${list.id}`}>{list.name}</Link>
            <div className="muted">{list.openCount} open</div>
          </div>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <form className="inline-form" action={renameList}>
              <input type="hidden" name="id" value={list.id} />
              <input
                name="name"
                type="text"
                defaultValue={list.name}
                aria-label={`Rename ${list.name}`}
                style={{ width: "9rem" }}
              />
              <button type="submit" className="ghost">
                Rename
              </button>
            </form>
            <DeleteListButton id={list.id} name={list.name} />
          </div>
        </div>
      ))}
    </main>
  );
}
