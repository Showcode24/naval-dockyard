import { newsData } from "@/data/news"
import NewsDetailPageClient from "@/components/NewsDetailPage"
import { notFound } from "next/navigation"


export function generateStaticParams() {
  // Use ALL articles instead of just filtered ones
  const allArticles = newsData.allArticles

  console.log('All article slugs:', allArticles.map(a => a.slug))
  
  // Return an array of objects with the slug parameter
  return allArticles.map((article) => ({
    slug: article.slug,
  }))
}

// Make the component async and await params
export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Await the params before using them
  const { slug } = await params
  
  console.log('Looking for slug:', slug)
  
  // Search in ALL articles, not just featured/recent/press releases
  const article = newsData.allArticles.find(
    (article) => article.slug === slug,
  )

  console.log('Found article:', article ? article.title : 'NOT FOUND')

  // If no article is found, return 404
  if (!article) {
    notFound()
  }

  return <NewsDetailPageClient article={article} />
}