"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Syringe,
  BriefcaseMedical,
  Tablets,
  FlaskConical,
  PackageCheck,
  Beaker,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading, useStaticMobileMotion } from "@/components/common/AnimatedPrimitives";
import { productCategories, productCategorySlug } from "@/data/constants";
import { resolveMediaSrc } from "@/lib/utils";
import { fetchApiJson } from "@/lib/api";

const iconMap: Record<string, LucideIcon> = {
  Syringe,
  BriefcaseMedical,
  Tablets,
  FlaskConical,
  PackageCheck,
  Beaker,
};

export function ProductRangeSection() {
  const staticMotion = useStaticMobileMotion();
  const CardWrapper = staticMotion ? "div" : motion.div;
  const Card = staticMotion ? "article" : motion.article;

  const [categories, setCategories] = useState<any[]>(productCategories);

  useEffect(() => {
    fetchApiJson<any[]>("/api/categories").then((data) => {
      if (data && data.length > 0) {
        setCategories(data);
      }
    });
  }, []);

  return (
    <section className="section bg-cream text-ink ">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="Our Product Range" light centered />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ image, icon, iconName, title, description, category, region }, index) => {
            const activeIcon = iconName || icon;
            const IconComponent = typeof activeIcon === "string" ? iconMap[activeIcon] || Syringe : activeIcon;
            return (
              <CardWrapper
                key={title}
                className="flex"
                {...(!staticMotion
                  ? {
                    initial: { opacity: 0, y: 60 },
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
                  className="group relative flex w-full flex-col overflow-hidden rounded-2xl shadow-xl border border-white/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-golden/20 bg-[url('/bg-theme/bg2.webp')] bg-cover bg-center"
                  {...(!staticMotion
                    ? {
                      whileHover: { y: -6 },
                    }
                    : {})}
                >
                <Link href={`/categories/${productCategorySlug(category)}`} className="flex h-full flex-col">
                  {/* Product Image Container */}
                  {image && (
                    <div className="relative aspect-[3/2] w-full overflow-hidden">
                      <div className="absolute inset-0 z-10 transition-colors duration-500" />
                      <Image
                        src={resolveMediaSrc(image)}
                        alt={`${title} category`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      {IconComponent && (
                        <div className="absolute bottom-4 right-4 z-20 rounded-full border border-white/10 bg-black/60 p-3 shadow-lg backdrop-blur-md transition-transform group-hover:scale-110">
                          <IconComponent className="text-golden" size={24} />
                        </div>
                      )}
                      {/* Myanmar region badge */}
                      {region && (
                        <span className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-full bg-white/40 border border-crimson/60 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-crimson backdrop-blur-md shadow-sm">
                          <MapPin size={10} className="shrink-0" />
                          {region}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Card Content with Glassmorphism */}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    {/* Myanmar-specific label above title */}
                    {region && (
                      <p
                        className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-crimson"
                        style={{ textShadow: "0 0 8px rgba(185, 28, 28, 0.6)" }}
                      >
                        Available Only In {region} Market
                      </p>
                    )}
                    <h3 className="text-xl font-bold tracking-wide text-white">{title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">
                      {description}
                    </p>
                    <span className="mt-8 flex items-center text-sm font-bold text-golden transition-colors group-hover:text-white">
                      <span className="mr-2 uppercase tracking-wider text-xs">Explore Range</span>
                      <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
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
