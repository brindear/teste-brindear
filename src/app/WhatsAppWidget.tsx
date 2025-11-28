"use client";

import { useEffect } from "react";

export default function WhatsAppWidget() {
  useEffect(() => {
    function loadWidget() {
      const existing = document.querySelector("#zapWidgetScript");
      if (existing) return; // evita duplicar

      const script = document.createElement("script");
      script.id = "zapWidgetScript";
      script.src =
        "https://integrazap.com.br/gadget-v.1/wapp-flutuante.js?x=a46a993bd404788f604e2b8451fb0600&y=350942207099&z=brindear.com.br";
      script.async = true;

      document.body.appendChild(script);
    }

    if (document.readyState === "complete") {
      loadWidget();
    } else {
      window.addEventListener("load", loadWidget);
      return () => window.removeEventListener("load", loadWidget);
    }
  }, []);

  return null;
}
