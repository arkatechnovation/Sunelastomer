"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Syringe,
  BriefcaseMedical,
  Tablets,
  FlaskConical,
  PackageCheck,
  Beaker,
  type LucideIcon
} from "lucide-react";
import { SectionHeading, useStaticMobileMotion } from "@/components/common/AnimatedPrimitives";
import { getBannerSrc, resolveMediaSrc } from "@/lib/utils";
import { fetchApiJson } from "@/lib/api";
import { productCategories, productCategorySlug } from "@/data/constants";
import { products, type Product } from "@/data/products";
import ReactMarkdown from "react-markdown";

const categoryLandingBanner =
  "/banners/desktop/banner.webp";

export function ProductsPage() {
  const desktopBanner = getBannerSrc(categoryLandingBanner, "desktop");
  const mobileBanner = getBannerSrc(categoryLandingBanner, "mobile");

  return (
    <main>
      <link rel="preload" as="image" href={mobileBanner} media="(max-width: 767px)" fetchPriority="high" />
      <link rel="preload" as="image" href={desktopBanner} media="(min-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/bg-theme/bg2.webp" fetchPriority="high" />
      {/* Dynamic Responsive Banner Header */}
      <section className="relative h-[280px] md:h-[450px] w-full overflow-hidden bg-ink pt-16 md:pt-24 text-white">
        <picture className="absolute inset-0 block h-full w-full">
          <source media="(min-width: 768px)" srcSet={desktopBanner} />
          <img
            src={mobileBanner}
            alt="Assorted pharmaceutical medicines"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-black/45 z-10" />
        <div className="absolute inset-0 flex items-center z-20">
          <div className="mx-auto w-full max-w-7xl px-8 lg:px-1 flex flex-col items-start">
            <motion.div
              key="products-landing-hero"
              className="border-l-[6px] border-crimson pl-4"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-golden">
                  Categories
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                Choose a product category.
              </h1>
            </motion.div>
          </div>
        </div>
      </section>
      <CategoryLanding />
    </main>
  );
}

function CategoryLanding() {
  const staticMotion = useStaticMobileMotion();
  const CardWrapper = staticMotion ? "div" : motion.div;
  const Card = staticMotion ? "article" : motion.article;
  const [localProducts, setLocalProducts] = useState<Product[]>(products);
  const [localCategories, setLocalCategories] = useState<any[]>(productCategories);

  useEffect(() => {
    async function loadData() {
      const [prods, cats] = await Promise.all([
        fetchApiJson<Product[]>("/api/products"),
        fetchApiJson<any[]>("/api/categories"),
      ]);
      if (prods && prods.length > 0) setLocalProducts(prods);
      if (cats && cats.length > 0) setLocalCategories(cats);
    }
    loadData();
  }, []);

  return (
    <section className="section bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {localCategories.map((cat, index) => {
            const { title, image, description, category, region } = cat;
            const count = localProducts.filter((product) => {
              if (!product || !product.category || !category) return false;
              const slug1 = product.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
              const slug2 = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
              return slug1 === slug2;
            }).length;

            const iconMap: Record<string, LucideIcon> = {
              Syringe,
              BriefcaseMedical,
              Tablets,
              FlaskConical,
              PackageCheck,
              Beaker,
            };

            const activeIcon = cat.iconName || cat.icon;
            const IconComponent = typeof activeIcon === "string"
              ? iconMap[activeIcon] || Beaker
              : activeIcon || Beaker;

            return (
              <CardWrapper
                key={title}
                className="flex"
                {...(!staticMotion
                  ? {
                      initial: false,
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.1 },
                      transition: {
                        type: "spring",
                        stiffness: 100,
                        damping: 16,
                        delay: (index % 3) * 0.08,
                      },
                    }
                  : {})}
              >
                <Card
                  className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[url('/bg-theme/bg2.webp')] bg-cover bg-center shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-golden/20"
                  {...(!staticMotion
                    ? {
                        whileHover: { y: -6 },
                      }
                    : {})}
                >
                <Link href={`/categories/${productCategorySlug(category)}`} className="flex h-full flex-col">
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <div className="absolute inset-0 z-10 transition-colors duration-500" />
                    <Image
                      src={resolveMediaSrc(image || "/category-img/antibiotics-oral.webp")}
                      alt={`${title} category`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 right-4 z-20 rounded-full border border-white/10 bg-black/60 p-3 shadow-lg backdrop-blur-md transition-transform group-hover:scale-110">
                      <IconComponent className="text-golden" size={24} />
                    </div>
                    <span className="absolute bottom-4 left-4 z-20 rounded-full bg-black/60 px-3 py-1 text-xs font-black text-golden backdrop-blur-md">
                      {count} Products
                    </span>
                    {/* Myanmar region badge */}
                    {region && (
                      <span className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-full bg-white/20 border border-crimson/60 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-crimson backdrop-blur-sm shadow-sm">
                        <MapPin size={10} className="shrink-0" />
                        {region}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h2 className="text-xl font-bold tracking-wide text-white">{title}</h2>
                    <div className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300 prose prose-invert prose-neutral max-w-none">
                      <ReactMarkdown>{description || ""}</ReactMarkdown>
                    </div>
                    <span className="mt-8 flex items-center text-sm font-bold text-golden transition-colors group-hover:text-white">
                      <span className="mr-2 text-xs uppercase tracking-wider">Explore Range</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
                    </span>
                  </div>
                </Link>
                </Card>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
