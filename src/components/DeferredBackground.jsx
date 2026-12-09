import { useEffect, useState } from "react";
import useVisible from "./useVisible.js";

export default function DeferredBackground({ as: Tag = "div", style, ...props }) {
  const [ref, visible] = useVisible();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { if (visible) setLoaded(true); }, [visible]);
  return <Tag {...props} ref={ref} style={{ ...style, backgroundImage: loaded ? style?.backgroundImage : undefined }} />;
}
