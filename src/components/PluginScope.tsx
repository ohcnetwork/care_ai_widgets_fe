import * as React from "react";

/**
 * Plugin CSS is scoped to this class as an ancestor selector, so every tree
 * (including portals rendered into document.body) must be wrapped in it.
 * Utilities on the wrapper itself do not match, so style a child instead.
 */
export function PluginScope({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="care_ai_widgets_fe-container"
      style={{ display: "contents" }}
    >
      {children}
    </div>
  );
}
