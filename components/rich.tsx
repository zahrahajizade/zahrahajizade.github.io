import Markdown from "react-markdown";
import math from "remark-math";
import katex from "rehype-katex";
export default function Rich({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="studio-prose">
      <Markdown
        skipHtml
        remarkPlugins={[math]}
        rehypePlugins={[[katex, { trust: false, maxExpand: 300, maxSize: 10 }]]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          img: ({ src, alt }) =>
            typeof src === "string" && /^\/images\/[\w.-]+$/.test(src) ? (
              <img src={src} alt={alt || ""} loading="lazy" />
            ) : null,
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
