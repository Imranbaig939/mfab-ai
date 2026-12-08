"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
  type ActionResult,
} from "@/lib/admin-actions";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  _count: { products: number };
};

const initial: ActionResult | null = null;

export default function CategoriesManager({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const router = useRouter();
  const [createState, createAction, createPending] = useActionState(
    createCategoryAction,
    initial,
  );

  useEffect(() => {
    if (createState?.success) {
      router.refresh();
    }
  }, [createState, router]);

  return (
    <>
      <div className="admin-card">
        <h2>Add category</h2>
        <form action={createAction} className="admin-form">
          <label>
            Name
            <input name="name" required placeholder="e.g. Mobile App Dev" />
          </label>
          {createState && !createState.success ? (
            <p className="admin-error">{createState.userMessage}</p>
          ) : null}
          <button
            className="admin-btn secondary"
            type="submit"
            disabled={createPending}
          >
            {createPending ? "Creating…" : "Create category"}
          </button>
        </form>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Sort</th>
              <th>Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td colSpan={5} style={{ padding: 0 }}>
                  <form
                    action={updateCategoryAction}
                    className="admin-grid"
                    style={{
                      padding: 8,
                      gridTemplateColumns: "2fr 1.5fr 80px 80px auto",
                      alignItems: "center",
                    }}
                  >
                    <input type="hidden" name="id" value={category.id} />
                    <input name="name" defaultValue={category.name} required />
                    <span className="admin-muted">{category.slug}</span>
                    <input
                      type="number"
                      name="sortOrder"
                      defaultValue={category.sortOrder}
                    />
                    <span>{category._count.products}</span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="admin-btn" type="submit">
                        Save
                      </button>
                      <button
                        className="admin-btn danger"
                        type="submit"
                        formAction={deleteCategoryAction}
                        disabled={category._count.products > 0}
                        title={
                          category._count.products > 0
                            ? "Reassign products first"
                            : "Delete category"
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </form>
                </td>
              </tr>
            ))}
            {!categories.length ? (
              <tr>
                <td colSpan={5}>No categories yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
