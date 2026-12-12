import type { MetadataRoute } from "next";
import { saasProducts } from "@/data/saas-products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://visionsolutions.com.br";
  const staticRoutes = [
    "",
    "/produtos",
    "/servicos",
    "/tecnologia",
    "/sobre",
    "/contato",
    "/privacidade",
    "/termos",
  ];

  const productRoutes = saasProducts.map((product) => `/produtos/${product.slug}`);

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/produtos") ? 0.85 : 0.7,
  }));
}
