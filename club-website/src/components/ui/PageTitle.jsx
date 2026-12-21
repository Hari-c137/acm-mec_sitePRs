import { useEffect } from "react";

export default function PageTitle({ children }) {
  useEffect(() => {
    const prev = document.title;
    document.title = children ? `${children} | ACM MEC` : "ACM MEC";
    return () => {
      document.title = prev;
    };
  }, [children]);
  return null;
}
