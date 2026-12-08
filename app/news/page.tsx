import { Suspense } from "react"
import AnimatedHero from "@/components/ui/animated-hero"
import NewsContent from "@/components/news-content"


export default function NewsPage() {
  return (
    <>
      <AnimatedHero
        title="News & Updates"
        subtitle="Stay informed about the latest developments at Naval Dockyard"
        backgroundImage="/images/img/contact-us.jpg"
      />

      <Suspense fallback={<NewsLoadingSkeleton />}>
        <NewsContent />
      </Suspense>
    </>
  )
}

function NewsLoadingSkeleton() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="h-8 bg-muted rounded w-48 mb-8 animate-pulse" />
            <div className="space-y-12">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-background rounded-lg border border-border p-6"
                >
                  <div className="h-64 bg-muted rounded animate-pulse" />
                  <div className="space-y-4">
                    <div className="h-6 bg-muted rounded w-20 animate-pulse" />
                    <div className="h-8 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded w-32 animate-pulse" />
                    <div className="h-16 bg-muted rounded animate-pulse" />
                    <div className="h-10 bg-muted rounded w-24 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-muted p-6 rounded-lg mb-8 h-64 animate-pulse" />
            <div className="bg-muted p-6 rounded-lg mb-8 h-64 animate-pulse" />
            <div className="bg-muted p-6 rounded-lg h-64 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
