import { useEffect } from "react";

/** Sets the browser tab title for the current page. */
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · WorldAtlas` : "WorldAtlas · Explore every country";
  }, [title]);
};
