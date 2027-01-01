import { AjrakButton } from "@ajrak/components";
import { AjrakSystemPage } from "@ajrak/patterns";
import { href, routePath } from "../routes";

/** Shown for unknown paths and missing records. */
export function NotFoundPage({ title }: { title?: string }) {
  return (
    <AjrakSystemPage
      kind="not-found"
      title={title}
      actions={
        <AjrakButton variant="contained" href={href(routePath({ name: "home" }))}>
          Go home
        </AjrakButton>
      }
    />
  );
}
