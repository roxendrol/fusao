import { useEffect, useState } from "react";
import Stage from "./components/Stage";
import Content from "./components/Content";
import Admin from "./admin/Admin";
import { ContentProvider, DEFAULTS, loadContent, type SiteContent } from "./content";

const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

export default function App() {
  const [c, setC] = useState<SiteContent | null>(null);

  useEffect(() => {
    if (isAdmin) return;
    let done = false;
    const finish = (x: SiteContent) => {
      if (done) return;
      done = true;
      setC(x);
    };
    const t = window.setTimeout(() => finish(DEFAULTS), 3000);
    loadContent().then((x) => {
      window.clearTimeout(t);
      finish(x);
    });
    return () => {
      done = true;
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!c) return;
    document.title = c.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.seo.description);
  }, [c]);

  if (isAdmin) return <Admin />;
  if (!c) return null;
  return (
    <ContentProvider value={c}>
      <Stage />
      <Content />
    </ContentProvider>
  );
}
