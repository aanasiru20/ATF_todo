"use client";

import { deleteList } from "./actions";

export default function DeleteListButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  return (
    <form
      action={deleteList}
      onSubmit={(e) => {
        if (!confirm(`Delete "${name}"? This also deletes its items.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="ghost danger">
        Delete
      </button>
    </form>
  );
}
