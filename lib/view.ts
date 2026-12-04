/** Class that ties a block to one of the two views. Admins always see every
 * block, so no view class is applied for them. */
export function viewClass(isAdmin: boolean, view: "rec" | "mgr"): string {
  if (isAdmin) return "";
  return view === "rec" ? "rec-only" : "mgr-only";
}
