"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { newsData } from "@/data/news"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"
import { Pagination } from "@/components/ui/pagination"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"

export default function NewsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pageParam = searchParams.get("page")

  // Pagination settings
  const ITEMS_PER_PAGE = 4
  const [currentPage, setCurrentPage] = useState(pageParam ? Number.parseInt(pageParam) : 1)

  // Combine featured and recent articles for pagination
  const allArticles = [...newsData.featuredArticles, ...newsData.recentArticles]
  const totalPages = Math.ceil(allArticles.length / ITEMS_PER_PAGE)

  // Get current page articles
  const getCurrentArticles = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return allArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }

  const currentArticles = getCurrentArticles()

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    router.push(`/news?page=${page}`, { scroll: false })

    // Scroll to top of article section
    document.getElementById("news-section")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Update current page when URL param changes
  useEffect(() => {
    if (pageParam) {
      setCurrentPage(Number.parseInt(pageParam))
    }
  }, [pageParam])

  // Animation variants for list items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section id="news-section" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Latest News</h2>
              <div className="text-sm text-muted-foreground">
                Showing page {currentPage} of {totalPages}
              </div>
            </div>

            <motion.div
              className="space-y-12"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              key={`page-${currentPage}`}
            >
              {currentArticles.map((article, index) => (
                <motion.div
                  key={index}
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
                      <Link href={`/news/${article.slug}`} className="hover:text-primary transition-colors">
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
                    <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                    <Button variant="outline" asChild>
                      <Link href={`/news/${article.slug}`} className="flex items-center">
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
          </div>

          <div className="lg:col-span-1">
            <div className="bg-muted p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Categories</h3>
              <ul className="space-y-2">
                {newsData.categories.map((category, index) => (
                  <li key={index}>
                    <Link
                      href={`/news/category/${category.slug}`}
                      className="flex items-center justify-between py-2 hover:text-primary transition-colors"
                    >
                      <span>{category.name}</span>
                      <Badge variant="outline">{category.count}</Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-muted p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Press Releases</h3>
              <ul className="space-y-4">
                {newsData.pressReleases.map((release, index) => (
                  <li key={index} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <Link href={`/news/${release.slug}`} className="hover:text-primary transition-colors">
                      <h4 className="font-medium">{release.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{release.date}</p>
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
              <p className="mb-4">For media inquiries, please contact our communications department:</p>
              <ul className="space-y-2 mb-6">
                <li>Email: info@navaldockyardltd.com</li>
                <li>Phone: +234 913 9381 685</li>
              </ul>
              <Button variant="secondary" asChild>
                <Link href="/contact">Contact Media Relations</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
