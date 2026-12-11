import { useLayoutEffect } from "react";

/**
 * Liga um modo na página inteira por um atributo em <html>, lido em globals.css.
 * `text="large"` aumenta a letra; `mode="kids"` troca cores e fonte para crianças.
 */
export function useHtmlFlag(name: "text" | "mode", value: string, enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled) return;
    document.documentElement.dataset[name] = value;
    return () => {
      delete document.documentElement.dataset[name];
    };
  }, [name, value, enabled]);
}
