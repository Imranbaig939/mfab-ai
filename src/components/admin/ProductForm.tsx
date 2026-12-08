"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  saveProductAction,
  deleteProductImageAction,
  type ActionResult,
} from "@/lib/admin-actions";

type CategoryOption = { id: string; name: string };
type ImageRow = { id: string; path: string };

type ProductFormValues = {
  id?: string;
  title?: string;
  slug?: string;
  description?: string | null;
  dateLabel?: string | null;
  projectType?: string;
  industry?: string;
  timeline?: string;
  liveUrl?: string | null;
  overview?: string;
  challenge?: string;
  approach?: string;
  featuresIntro?: string | null;
  featuresJson?: string;
  result?: string;
  relatedSlugsJson?: string;
  dataAosDelay?: number;
  cls?: string;
  showOnHome?: boolean;
  showOnHome2?: boolean;
  showOnHome3?: boolean;
  showInCatalog?: boolean;
  published?: boolean;
  categoryId?: string | null;
  coverImage?: string | null;
  brochurePath?: string | null;
  images?: ImageRow[];
  imageMaxHeight?: number;
  titleFontSize?: number;
  bodyFontSize?: number;
  heroMaxHeight?: number;
};

const initial: ActionResult | null = null;

function parseLines(json?: string): string {
  try {
    const arr = JSON.parse(json || "[]");
    return Array.isArray(arr) ? arr.join("\n") : "";
  } catch {
    return "";
  }
}

function parseCsv(json?: string): string {
  try {
    const arr = JSON.parse(json || "[]");
    return Array.isArray(arr) ? arr.join(", ") : "";
  } catch {
    return "";
  }
}

export default function ProductForm({
  categories,
  product,
}: {
  categories: CategoryOption[];
  product?: ProductFormValues | null;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(saveProductAction, initial);

  useEffect(() => {
    if (state?.success && state.technicalDetails) {
      router.push(`/admin/products/${state.technicalDetails}`);
      router.refresh();
    } else if (state?.success && !product?.id) {
      router.push("/admin/products");
      router.refresh();
    } else if (state?.success) {
      router.refresh();
    }
  }, [state, router, product?.id]);

  return (
    <div className="admin-form-stack">
      <form action={formAction} className="admin-form" encType="multipart/form-data">
        {product?.id ? <input type="hidden" name="id" value={product.id} /> : null}

        <div className="admin-grid">
          <label>
            Title
            <input name="title" required defaultValue={product?.title || ""} />
          </label>
          <label>
            Slug
            <input
              name="slug"
              placeholder="auto-from-title"
              defaultValue={product?.slug || ""}
            />
          </label>
        </div>

        <label>
          Category
          <select name="categoryId" defaultValue={product?.categoryId || ""}>
            <option value="">Uncategorized</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Short description
          <textarea name="description" defaultValue={product?.description || ""} />
        </label>

        <div className="admin-grid">
          <label>
            Date label
            <input name="dateLabel" defaultValue={product?.dateLabel || ""} />
          </label>
          <label>
            Project type
            <input name="projectType" defaultValue={product?.projectType || ""} />
          </label>
          <label>
            Industry
            <input name="industry" defaultValue={product?.industry || ""} />
          </label>
          <label>
            Timeline
            <input name="timeline" defaultValue={product?.timeline || ""} />
          </label>
        </div>

        <label>
          Live URL
          <input name="liveUrl" defaultValue={product?.liveUrl || ""} />
        </label>

        <label>
          Overview
          <textarea name="overview" defaultValue={product?.overview || ""} />
        </label>
        <label>
          Challenge
          <textarea name="challenge" defaultValue={product?.challenge || ""} />
        </label>
        <label>
          Approach
          <textarea name="approach" defaultValue={product?.approach || ""} />
        </label>
        <label>
          Features intro
          <input
            name="featuresIntro"
            defaultValue={product?.featuresIntro || ""}
          />
        </label>
        <label>
          Features (one per line)
          <textarea
            name="features"
            defaultValue={parseLines(product?.featuresJson)}
          />
        </label>
        <label>
          Result
          <textarea name="result" defaultValue={product?.result || ""} />
        </label>
        <label>
          Related slugs (comma separated)
          <input
            name="relatedSlugs"
            defaultValue={parseCsv(product?.relatedSlugsJson)}
          />
        </label>

        <div className="admin-grid">
          <label>
            Cover image
            <input type="file" name="coverImage" accept="image/jpeg,image/png,image/webp" />
            {product?.coverImage ? (
              <span className="admin-muted">Current: {product.coverImage}</span>
            ) : null}
          </label>
          <label>
            Gallery images
            <input
              type="file"
              name="galleryImages"
              accept="image/jpeg,image/png,image/webp"
              multiple
            />
          </label>
          <label>
            Brochure (PDF)
            <input type="file" name="brochure" accept="application/pdf" />
            {product?.brochurePath ? (
              <span className="admin-muted">Current: {product.brochurePath}</span>
            ) : null}
          </label>
        </div>

        {product?.brochurePath ? (
          <label className="admin-checks">
            <input type="checkbox" name="removeBrochure" />
            Remove current brochure
          </label>
        ) : null}

        <div className="admin-card">
          <h3>Public display sizes</h3>
          <p className="admin-muted">
            Controls how this product&apos;s image and text appear on the website.
          </p>
          <div className="admin-grid" style={{ marginTop: 12 }}>
            <label>
              Card image max height (px)
              <input
                type="number"
                name="imageMaxHeight"
                min={160}
                max={1200}
                defaultValue={product?.imageMaxHeight ?? 480}
              />
            </label>
            <label>
              Detail hero max height (px)
              <input
                type="number"
                name="heroMaxHeight"
                min={240}
                max={1600}
                defaultValue={product?.heroMaxHeight ?? 640}
              />
            </label>
            <label>
              Title text size (px)
              <input
                type="number"
                name="titleFontSize"
                min={14}
                max={72}
                defaultValue={product?.titleFontSize ?? 28}
              />
            </label>
            <label>
              Body text size (px)
              <input
                type="number"
                name="bodyFontSize"
                min={12}
                max={32}
                defaultValue={product?.bodyFontSize ?? 16}
              />
            </label>
          </div>
        </div>

        <div className="admin-checks">
          <label>
            <input
              type="checkbox"
              name="published"
              defaultChecked={product?.published ?? true}
            />
            Published
          </label>
          <label>
            <input
              type="checkbox"
              name="showOnHome"
              defaultChecked={product?.showOnHome ?? true}
            />
            Show on Home
          </label>
          <label>
            <input
              type="checkbox"
              name="showOnHome2"
              defaultChecked={product?.showOnHome2 ?? false}
            />
            Show on Home 2
          </label>
          <label>
            <input
              type="checkbox"
              name="showOnHome3"
              defaultChecked={product?.showOnHome3 ?? false}
            />
            Show on Home 3
          </label>
          <label>
            <input
              type="checkbox"
              name="showInCatalog"
              defaultChecked={product?.showInCatalog ?? true}
            />
            Show in catalog
          </label>
        </div>

        <div className="admin-grid">
          <label>
            AOS delay
            <input
              type="number"
              name="dataAosDelay"
              defaultValue={product?.dataAosDelay ?? 300}
            />
          </label>
          <label>
            CSS class
            <input name="cls" defaultValue={product?.cls || ""} />
          </label>
        </div>

        {state && !state.success ? (
          <p className="admin-error" role="alert">
            {state.userMessage || "Save failed."}
          </p>
        ) : null}
        {state?.success ? (
          <p className="admin-muted">Saved successfully.</p>
        ) : null}

        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save product"}
        </button>
      </form>

      {product?.images?.length ? (
        <div className="admin-card" style={{ marginTop: 16 }}>
          <h3>Gallery</h3>
          <table className="admin-table">
            <tbody>
              {product.images.map((image) => (
                <tr key={image.id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="admin-thumb" src={image.path} alt="" />
                  </td>
                  <td>{image.path}</td>
                  <td>
                    <form action={deleteProductImageAction}>
                      <input type="hidden" name="id" value={image.id} />
                      <button className="admin-btn danger" type="submit">
                        Remove
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
