import Link from "next/link";
import type { AnchorHTMLAttributes, BlockquoteHTMLAttributes } from "react";

function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href = "", children, ...rest } = props;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="font-medium text-sage-600 hover:text-charcoal">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-sage-600 hover:text-charcoal"
      {...rest}
    >
      {children}
    </a>
  );
}

function MdxBlockquote(props: BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  return <blockquote {...props} />;
}

export const mdxComponents = {
  a: MdxLink,
  blockquote: MdxBlockquote,
};
