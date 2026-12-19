import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock, Loader2, MessageCircle } from 'lucide-react';
import { documentToReactComponents, type Options } from '@contentful/rich-text-react-renderer';
import { BLOCKS, INLINES } from '@contentful/rich-text-types';
import { useApp } from '../context/AppContext';
import { fetchBlogPost, formatBlogDate, type CmsBlogPost } from '../data/blog';
import { waLink } from '../data/site';

const richTextOptions: Options = {
  renderNode: {
    [BLOCKS.HEADING_2]: (_node, children) => (
      <h2 className="text-2xl font-extrabold text-[#141617] mt-8 mb-3">{children}</h2>
    ),
    [BLOCKS.HEADING_3]: (_node, children) => (
      <h3 className="text-xl font-extrabold text-[#141617] mt-6 mb-2">{children}</h3>
    ),
    [BLOCKS.HEADING_4]: (_node, children) => (
      <h4 className="text-lg font-bold text-[#141617] mt-5 mb-2">{children}</h4>
    ),
    [BLOCKS.PARAGRAPH]: (_node, children) => (
      <p className="text-[15px] leading-relaxed text-gray-700 mb-4">{children}</p>
    ),
    [BLOCKS.UL_LIST]: (_node, children) => (
      <ul className="list-disc ps-6 mb-4 space-y-1.5 text-[15px] leading-relaxed text-gray-700">
        {children}
      </ul>
    ),
    [BLOCKS.OL_LIST]: (_node, children) => (
      <ol className="list-decimal ps-6 mb-4 space-y-1.5 text-[15px] leading-relaxed text-gray-700">
        {children}
      </ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node, children) => <li>{children}</li>,
    [BLOCKS.QUOTE]: (_node, children) => (
      <blockquote className="border-s-4 border-[#fe3106] bg-[#fff7f5] rounded-e-xl px-5 py-3 my-5 text-gray-700 italic">
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => <hr className="my-8 border-gray-200" />,
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const target = node.data?.target as
        | {
            fields?: {
              title?: string;
              description?: string;
              file?: { url?: string; details?: { image?: { width: number; height: number } } };
            };
          }
        | undefined;
      const raw = target?.fields?.file?.url;
      if (!raw) return null;
      const src = raw.startsWith('//') ? `https:${raw}` : raw;
      const alt = target?.fields?.description || target?.fields?.title || '';
      return (
        <figure className="my-6">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-auto rounded-2xl border border-gray-100"
          />
          {alt && <figcaption className="text-xs text-gray-500 mt-2 text-center">{alt}</figcaption>}
        </figure>
      );
    },
    [INLINES.HYPERLINK]: (node, children) => (
      <a
        href={String(node.data?.uri || '#')}
        target="_blank"
        rel="noreferrer"
        className="text-[#fe3106] font-semibold underline underline-offset-2"
      >
        {children}
      </a>
    ),
  },
};

const UtterancesComments: React.FC<{ slug: string }> = ({ slug }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const script = document.createElement('script');
    script.src = 'https://utteranc.es/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('repo', 'DM7exe/alfa-mek');
    script.setAttribute('issue-term', `conseils/${slug}`);
    script.setAttribute('theme', 'github-light');
    ref.current.appendChild(script);
    return () => {
      if (ref.current) ref.current.innerHTML = '';
    };
  }, [slug]);
  return <div ref={ref} />;
};

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';
  const [post, setPost] = useState<CmsBlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setPost(null);
    if (!slug) {
      setLoading(false);
      return;
    }
    fetchBlogPost(slug)
      .then((result) => {
        if (alive) setPost(result.post);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-[#f9f9fb] py-24 min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#fe3106] animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-[#f9f9fb] py-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-[#141617]">
            {isAr ? 'المقال غير موجود' : 'Article introuvable'}
          </h1>
          <p className="text-sm text-gray-600">
            {isAr
              ? 'ربما تم حذف هذا المقال أو تغيير رابطه.'
              : 'Cet article n’existe pas ou n’est plus publié.'}
          </p>
          <Link
            to="/conseils"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#fe3106]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isAr ? 'العودة إلى النصائح' : 'Retour aux conseils'}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <article className="max-w-3xl mx-auto px-4">
        <Link
          to="/conseils"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#fe3106] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isAr ? 'كل المقالات' : 'Tous les conseils'}</span>
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {post.tag && (
              <span className="px-2.5 py-1 rounded-full bg-[#fff2ef] text-[#fe3106] font-bold">
                {post.tag}
              </span>
            )}
            {post.date && (
              <span className="inline-flex items-center gap-1.5 text-gray-500">
                <CalendarDays className="w-3.5 h-3.5" />
                {formatBlogDate(post.date)}
              </span>
            )}
            {post.readTime && (
              <span className="inline-flex items-center gap-1.5 text-gray-400">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-extrabold text-[#141617] leading-tight">{post.title}</h1>

          {post.excerpt && (
            <p className="text-base font-medium text-gray-700 leading-relaxed">{post.excerpt}</p>
          )}

          {post.cover && (
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-auto rounded-2xl border border-gray-100"
            />
          )}

          <div className="pt-4 border-t border-gray-100">
            {post.body ? (
              documentToReactComponents(post.body, richTextOptions)
            ) : (
              <p className="text-sm text-gray-500">
                {isAr ? 'لا يوجد محتوى لهذا المقال.' : 'Le contenu de cet article est vide.'}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#141617] mb-4">
            {isAr ? 'التعليقات' : 'Commentaires'}
          </h2>
          <UtterancesComments slug={post.slug} />
        </div>

        <div className="mt-6 bg-[#0f2342] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-lg">
              {isAr ? 'محتاج عرض سعر أو استشارة؟' : 'Besoin d’un devis ou d’un conseil ?'}
            </h2>
            <p className="text-xs text-blue-100 mt-1">
              {isAr
                ? 'فريقنا في مكناس يجاوبك بسرعة.'
                : 'Notre équipe à Meknès vous répond rapidement.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={waLink(lang)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() =>
                openQuoteWithSubject(isAr ? 'طلب عرض سعر من المدونة' : `Devis — article : ${post.title}`)
              }
              className="px-4 py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'طلب عرض سعر' : 'Demander un devis'}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};
