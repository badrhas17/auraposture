import Link from "next/link";
import type { AnchorHTMLAttributes, BlockquoteHTMLAttributes } from "react";

function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href = "", children, ...rest } = props;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="font-medium text-sage-700 hover:text-sage-900">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-sage-700 hover:text-sage-900"
      {...rest}
    >
      {children}
    </a>
  );
}

function MdxBlockquote(props: BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  return (
    <blockquote
      className="rounded-r-2xl border-l-4 border-sage-500 bg-sage-50/80 px-5 py-4 text-ink-700 not-italic"
      {...props}
    />
  );
}

export const mdxComponents = {
  a: MdxLink,
  blockquote: MdxBlockquote,
};
