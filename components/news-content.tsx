"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { newsData } from "@/data/news";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, X } from "lucide-react";
import { Pagination } from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

export default function NewsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");
  const categoryParam = searchParams.get("category");

  // Pagination settings
  const ITEMS_PER_PAGE = 4;
  const [currentPage, setCurrentPage] = useState(
    pageParam ? Number.parseInt(pageParam) : 1
  );
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam || null
  );

  // Get filtered articles based on selected category
  const getFilteredArticles = () => {
    if (!selectedCategory) {
      return newsData.allArticles;
    }
    return newsData.getArticlesByCategory(selectedCategory.replace(/-/g, " "));
  };

  const filteredArticles = getFilteredArticles();
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);

  // Get current page articles
  const getCurrentArticles = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  };

  const currentArticles = getCurrentArticles();

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const params = new URLSearchParams();
    params.set("page", page.toString());
    if (selectedCategory) {
      params.set("category", selectedCategory);
    }
    router.push(`/news?${params.toString()}`, { scroll: false });

    // Scroll to top of article section
    document
      .getElementById("news-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Handle category filter
  const handleCategoryFilter = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setCurrentPage(1); // Reset to first page when filtering

    const params = new URLSearchParams();
    params.set("category", categorySlug);
    params.set("page", "1");
    router.push(`/news?${params.toString()}`, { scroll: false });

    // Scroll to top of article section
    document
      .getElementById("news-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Clear category filter
  const clearCategoryFilter = () => {
    setSelectedCategory(null);
    setCurrentPage(1);
    router.push("/news", { scroll: false });

    // Scroll to top of article section
    document
      .getElementById("news-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Update state when URL params change
  useEffect(() => {
    if (pageParam) {
      setCurrentPage(Number.parseInt(pageParam));
    }
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory(null);
    }
  }, [pageParam, categoryParam]);

  // Reset page when category changes
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [selectedCategory, totalPages, currentPage]);

  // Animation variants for list items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Get category name for display
  const getCategoryDisplayName = (slug: string) => {
    const category = newsData.categories.find((cat) => cat.slug === slug);
    return category
      ? category.name
      : slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <section id="news-section" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">
                  {selectedCategory
                    ? `${getCategoryDisplayName(selectedCategory)} News`
                    : "Latest News"}
                </h2>
                {selectedCategory && (
                  <div className="flex items-center gap-2 mt-2">
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {getCategoryDisplayName(selectedCategory)}
                      <button
                        onClick={clearCategoryFilter}
                        className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                        aria-label="Clear filter"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {filteredArticles.length} article
                      {filteredArticles.length !== 1 ? "s" : ""} found
                    </span>
                  </div>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                {totalPages > 0
                  ? `Showing page ${currentPage} of ${totalPages}`
                  : "No articles found"}
              </div>
            </div>

            {currentArticles.length > 0 ? (
              <>
                <motion.div
                  className="space-y-12"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  key={`page-${currentPage}-category-${selectedCategory}`}
                >
                  {currentArticles.map((article, index) => (
                    <motion.div
                      key={`${article.slug}-${index}`}
                      variants={itemVariants}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-background rounded-lg overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="relative h-64 md:h-full">
                        <Image
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <Badge className="mb-2">{article.category}</Badge>
                        <h3 className="text-2xl font-bold mb-2">
                          <Link
                            href={`/news/${article.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>
                        <div className="flex items-center text-sm text-muted-foreground mb-4">
                          <div className="flex items-center mr-4">
                            <Calendar className="h-4 w-4 mr-1" />
                            {article.date}
                          </div>
                          {article.author && (
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-1" />
                              {article.author}
                            </div>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-4">
                          {article.excerpt}
                        </p>
                        <Button variant="outline" asChild>
                          <Link
                            href={`/news/${article.slug}`}
                            className="flex items-center"
                          >
                            Read More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {totalPages > 1 && (
                  <div className="mt-12">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      className="py-4"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground mb-4">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No articles found in this category</p>
                  <p className="text-sm">
                    Try selecting a different category or clear the filter to
                    see all articles.
                  </p>
                </div>
                <Button onClick={clearCategoryFilter} variant="outline">
                  Show All Articles
                </Button>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-muted p-6 rounded-lg mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Categories</h3>
                {selectedCategory && (
                  <Button
                    onClick={clearCategoryFilter}
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    Clear Filter
                  </Button>
                )}
              </div>
              <ul className="space-y-2">
                {newsData.categories.map((category, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleCategoryFilter(category.slug)}
                      className={`w-full flex items-center justify-between py-2 px-2 rounded hover:bg-background transition-colors text-left ${
                        selectedCategory === category.slug
                          ? "bg-primary text-primary-foreground"
                          : "hover:text-primary"
                      }`}
                    >
                      <span>{category.name}</span>
                      <Badge
                        variant={
                          selectedCategory === category.slug
                            ? "secondary"
                            : "outline"
                        }
                        className={
                          selectedCategory === category.slug
                            ? "bg-primary-foreground text-primary"
                            : ""
                        }
                      >
                        {category.count}
                      </Badge>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-muted p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Press Releases</h3>
              <ul className="space-y-4">
                {newsData.pressReleases.map((release, index) => (
                  <li
                    key={index}
                    className="border-b border-border pb-4 last:border-0 last:pb-0"
                  >
                    <Link
                      href={`/news/${release.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      <h4 className="font-medium">{release.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {release.date}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full mt-4" asChild>
                <Link href="/news/press-releases">All Press Releases</Link>
              </Button>
            </div>

            <div className="bg-primary text-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Media Contact</h3>
              <p className="mb-4">
                For media inquiries, please contact our communications
                department:
              </p>
              <ul className="space-y-2 mb-6">
                <li>Email: info@navaldockyardltd.com</li>
                <li>Phone: +234 704 7000 236, +234 903 9113 471</li>
              </ul>
              <Button variant="secondary" asChild>
                <Link href="/contact">Contact Media Relations</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
