/**
 * One way to put structured data on a page.
 *
 * A plain server component rather than next/script: JSON-LD has to be in the
 * server-rendered HTML for crawlers that do not execute JavaScript, and
 * next/script's non-blocking strategies do not guarantee that.
 *
 * The payload is typed loosely on purpose — schema.org graphs are open-ended,
 * and a hand-written interface per node type would be a maintenance burden
 * with no real safety benefit. `JsonLdValue` still rules out functions,
 * symbols and other things that would silently serialise to nothing.
 */

/**
 * Readonly variants are part of the union because the NAP and social config in
 * lib/site.ts are declared `as const`, and a `readonly` tuple is not assignable
 * to a mutable array type.
 */
export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | readonly JsonLdValue[]
  | { readonly [key: string]: JsonLdValue };

export interface JsonLdProps {
  /** A schema.org node, or a full @graph document. */
  data: JsonLdValue;
  /** Distinguishes multiple blocks on one page in devtools. */
  id?: string;
}

export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      // The payload is built from our own modules, never from user input.
      // JSON.stringify drops undefined values, which is what lets callers
      // spread conditional properties without emitting nulls.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
