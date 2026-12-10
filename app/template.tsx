import { ViewTransition } from "react";

/**
 * A template mounts afresh on every navigation, so pages fade out and in (see "Page transitions" in globals.css).
 * The header and footer live in the layout and stay put.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
