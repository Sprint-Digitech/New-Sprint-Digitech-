"use client";
import { useEffect } from "react";

interface BodyClassSetterProps {
  className?: string;
  bodyStyle?: string;
}

export default function BodyClassSetter({ className, bodyStyle }: BodyClassSetterProps) {
  useEffect(() => {
    if (className) {
      document.body.className = className;
    }
    if (bodyStyle) {
      document.body.setAttribute("style", bodyStyle);
    }
    return () => {
      document.body.className = "";
      document.body.removeAttribute("style");
    };
  }, [className, bodyStyle]);

  return null;
}
