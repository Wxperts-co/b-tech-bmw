import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import BmwModelDetailContent, {
  type BmwModelItem,
} from "@/components/inner-page/BmwModelDetailContent";
import modelsData from "@/data/models.json";
import { buildPageMetadata, MODEL_SEO } from "@/lib/seo";

const models = modelsData as BmwModelItem[];

export function generateStaticParams() {
  return models.map((model) => ({
    slug: model.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const model = models.find((item) => item.slug === slug);

  if (!model) {
    return {
      title: "BMW Model Not Found",
    };
  }

  const seo = MODEL_SEO[model.slug];
  return buildPageMetadata({
    title: seo?.title || `${model.heroTitle} | Btech BMW`,
    description: seo?.description || model.heroDescription,
    path: `/models/${model.slug}`,
    image: model.image,
    imageAlt: seo?.imageAlt || model.heroTitle,
  });
}

export default async function BmwModelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const model = models.find((item) => item.slug === slug);

  if (!model) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <BmwModelDetailContent model={model} allModels={models} />
      </main>
      <Footer />
    </>
  );
}
