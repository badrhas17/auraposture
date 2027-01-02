"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, MessageSquare, Send } from "lucide-react";
import { COMMENTS_CONFIG } from "@/lib/config";

interface CommentItem {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
}

interface CommentsSectionProps {
  slug: string;
}

function formatCommentDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function GiscusEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || container.childNodes.length > 0) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", COMMENTS_CONFIG.giscusRepo);
    script.setAttribute("data-repo-id", COMMENTS_CONFIG.giscusRepoId);
    script.setAttribute("data-category", COMMENTS_CONFIG.giscusCategory);
    script.setAttribute("data-category-id", COMMENTS_CONFIG.giscusCategoryId);
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", "light");
    script.setAttribute("data-lang", "en");
    script.setAttribute("data-loading", "lazy");

    container.appendChild(script);
  }, []);

  return <div ref={containerRef} className="mt-6" />;
}

export function CommentsSection({ slug }: CommentsSectionProps) {
  const headingId = useId();
  const nameId = useId();
  const bodyId = useId();
  const statusId = useId();

  const useGiscus = Boolean(
    COMMENTS_CONFIG.giscusRepoId && COMMENTS_CONFIG.giscusCategoryId
  );

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loadingList, setLoadingList] = useState(!useGiscus);
  const [authorName, setAuthorName] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (useGiscus) return;
    let active = true;

    async function loadComments() {
      try {
        const res = await fetch(
          `/api/comments?slug=${encodeURIComponent(slug)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as { comments?: CommentItem[] };
        if (active && Array.isArray(data.comments)) {
          setComments(data.comments);
        }
      } catch {
        // Keep empty list on transient fetch issue
      } finally {
        if (active) setLoadingList(false);
      }
    }

    void loadComments();
    return () => {
      active = false;
    };
  }, [slug, useGiscus]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (authorName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }
    if (body.trim().length < 5) {
      setStatus("error");
      setFeedback("Please write a short comment (at least 5 characters).");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          authorName,
          body,
          website,
        }),
      });

      const data = (await res.json()) as {
        comment?: CommentItem | null;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to post your comment right now.");
        return;
      }

      if (data.comment) {
        setComments((prev) => [data.comment as CommentItem, ...prev]);
      }

      setAuthorName("");
      setBody("");
      setWebsite("");
      setStatus("success");
      setFeedback(data.message || "Thank you! Your comment has been published.");
    } catch {
      setStatus("error");
      setFeedback("Temporary network error. Please try again.");
    }
  }

  return (
    <section
      id="comments"
      aria-labelledby={headingId}
      className="mt-14 scroll-mt-24 border-t border-charcoal/8 pt-10"
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sand text-sage-600">
          <MessageSquare className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-600">
            Discussion
          </p>
          <h2
            id={headingId}
            className="font-serif text-2xl font-medium text-charcoal sm:text-3xl"
          >
            Join the conversation
          </h2>
        </div>
      </div>

      {useGiscus ? (
        <GiscusEmbed />
      ) : (
        <div className="mt-6 space-y-8">
          <form
            action="/api/comments"
            method="POST"
            onSubmit={handleSubmit}
            aria-labelledby={headingId}
            className="glass-card rounded-3xl p-6 sm:p-7"
            noValidate
          >
            <p className="text-sm text-warm-gray">
              Which habit resonates most with your day? Share your experience or
              desk setup tip below.
            </p>

            {/* Hidden anti-spam honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor={`${nameId}-website`}>Website</label>
              <input
                id={`${nameId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor={nameId}
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/80"
                >
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id={nameId}
                  name="authorName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  autoComplete="name"
                  placeholder="Alex M."
                  value={authorName}
                  onChange={(e) => {
                    setAuthorName(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-invalid={status === "error" && authorName.trim().length < 2 ? "true" : "false"}
                  className="min-h-12 w-full rounded-2xl border border-charcoal/12 bg-white/85 px-4 text-base text-charcoal placeholder:text-warm-gray/70 focus:border-sage-600 focus:outline-none sm:max-w-sm"
                />
              </div>

              <div>
                <label
                  htmlFor={bodyId}
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/80"
                >
                  Your comment <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={bodyId}
                  name="body"
                  required
                  minLength={5}
                  maxLength={1200}
                  rows={4}
                  placeholder="Share which habit you're working on this week..."
                  value={body}
                  onChange={(e) => {
                    setBody(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-invalid={status === "error" && body.trim().length < 5 ? "true" : "false"}
                  className="w-full rounded-2xl border border-charcoal/12 bg-white/85 px-4 py-3 text-base text-charcoal placeholder:text-warm-gray/70 focus:border-sage-600 focus:outline-none"
                />
              </div>
            </div>

            {status === "error" && feedback ? (
              <p
                id={statusId}
                role="alert"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </p>
            ) : null}

            {status === "success" && feedback ? (
              <div
                id={statusId}
                role="status"
                aria-live="polite"
                className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sage-200 bg-sage-50 p-3.5 text-xs text-sage-900"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                <p>{feedback}</p>
              </div>
            ) : null}

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-xs text-warm-gray">
                No account required · Plain text only
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary min-h-11 px-5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Publishing..." : "Post comment"}
                </span>
              </button>
            </div>
          </form>

          {loadingList ? (
            <p className="text-sm text-warm-gray">Loading comments...</p>
          ) : comments.length > 0 ? (
            <ol className="space-y-4">
              {comments.map((item) => (
                <li
                  key={item.id}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-100 font-serif text-base font-semibold text-sage-700"
                    >
                      {item.authorName.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        {item.authorName}
                      </p>
                      <time
                        dateTime={item.createdAt}
                        className="text-xs text-warm-gray"
                      >
                        {formatCommentDate(item.createdAt)}
                      </time>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-charcoal/85">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-warm-gray">
              No comments yet — be the first to share your thoughts above.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
