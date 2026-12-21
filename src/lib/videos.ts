// قائمة موحدة لفيديوهات الموقع (ملفات محلية ويوتيوب) لصفحات المشاهدة /videos
import { ARTICLE_VIDEOS, YT_VIDEOS } from "@/lib/article-videos";
import { allArticles } from "@/lib/articles";

export type SiteVideo = {
  id: string; kind: "local" | "yt"; title: string; description: string; uploadDate: string; duration: string;
  slug: string; articleTitle: string; thumb: string; src?: string;
};

export function siteVideos(): SiteVideo[] {
  const arts = new Map(allArticles().map((a) => [a.slug, a.title]));
  const out: SiteVideo[] = [];
  for (const [slug, v] of Object.entries(ARTICLE_VIDEOS)) {
    if (!arts.has(slug)) continue;
    out.push({ id: slug, kind: "local", title: v.title, description: v.description, uploadDate: v.uploadDate, duration: v.duration, slug, articleTitle: arts.get(slug)!, thumb: v.poster, src: v.src });
  }
  for (const [slug, list] of Object.entries(YT_VIDEOS)) {
    if (!arts.has(slug)) continue;
    for (const y of list) {
      if (out.some((o) => o.id === y.id)) continue;
      out.push({ id: y.id, kind: "yt", title: y.title, description: y.description, uploadDate: y.uploadDate, duration: y.duration, slug, articleTitle: arts.get(slug)!, thumb: `https://i.ytimg.com/vi/${y.id}/hqdefault.jpg` });
    }
  }
  return out.sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
}
