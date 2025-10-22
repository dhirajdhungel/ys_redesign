import { Link } from "react-router-dom";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "../../data/blogPosts";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Blog() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="font-accent text-white mb-6">Insights & Case Studies</h1>
          <p className="text-white/90 text-[18px] max-w-[700px] mx-auto">
            Explore our latest thoughts on technology, development best practices, and real-world success stories
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-[#E0E0E0]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#333333]">Filter by:</span>
            <Badge className="bg-[#00725f] text-white hover:bg-[#00725f] cursor-pointer">
              All Posts
            </Badge>
            {categories.map((category) => (
              <Badge 
                key={category}
                variant="outline" 
                className="border-[#00725f] text-[#00725f] hover:bg-[#00725f] hover:text-white cursor-pointer transition-colors"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-8">
            <h2>Featured Article</h2>
          </div>
          
          <Link to={`/blog/${featuredPost.slug}`}>
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-[#E0E0E0] bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-[400px]">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-[#CDAF6F] text-white hover:bg-[#CDAF6F]">
                    {featuredPost.category}
                  </Badge>
                </div>
                
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 text-[#333333]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  
                  <h2 className="mb-4 hover:text-[#00A88B] transition-colors">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-[#333333] mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[#00725f] hover:text-[#00A88B] transition-colors">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <h2>Latest Articles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-[#E0E0E0] h-full flex flex-col">
                  <div className="relative h-[200px]">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-[#00725f] text-white hover:bg-[#00725f]">
                      {post.category}
                    </Badge>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center gap-4 mb-3 text-[#333333]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span className="text-[14px]">{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span className="text-[14px]">{post.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="mb-3 hover:text-[#00A88B] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-[#333333] mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-2 text-[#00725f] hover:text-[#00A88B] transition-colors mt-auto">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Stay Updated</h2>
          <p className="text-white/90 mb-8">
            Subscribe to our newsletter for the latest insights, case studies, and technology trends
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-[500px] mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-grow px-4 py-3 rounded-lg bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#CDAF6F]"
            />
            <button className="bg-[#CDAF6F] text-white px-8 py-3 rounded-lg hover:bg-[#b89a5f] transition-all duration-300 uppercase tracking-wider whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
