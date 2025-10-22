import { useParams, Link } from "react-router-dom";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Calendar, Clock, ArrowLeft, Share2, User } from "lucide-react";
import { blogPosts } from "../../data/blogPosts";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="mb-6">Article Not Found</h1>
          <Link to="/blog">
            <Button className="bg-[#00725f] text-white hover:bg-[#00A88B]">
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter(p => p.slug !== slug && (
      p.category === post.category || 
      p.tags.some(tag => post.tags.includes(tag))
    ))
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[900px] mx-auto px-6">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <Badge className="bg-[#CDAF6F] text-white hover:bg-[#CDAF6F] mb-4">
            {post.category}
          </Badge>

          <h1 className="font-accent text-white mb-6">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-6 text-white/90 mb-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author.name}</span>
              <span className="text-white/70">•</span>
              <span className="text-white/70">{post.author.role}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-[#00725f]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-[#f7f6f4] pb-12">
        <div className="max-w-[900px] mx-auto px-6">
          <Card className="overflow-hidden border-[#E0E0E0]">
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-[500px] object-cover"
            />
          </Card>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-[900px] mx-auto px-6">
          <article className="prose prose-lg max-w-none">
            {/* Introduction */}
            <p className="text-[18px] text-[#333333] leading-relaxed mb-12">
              {post.content.introduction}
            </p>

            {/* Sections */}
            {post.content.sections.map((section, index) => (
              <div key={index} className="mb-12">
                <h2 className="text-[#00725f] mb-6">{section.heading}</h2>
                
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-[#333333] leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}

                {section.list && (
                  <Card className="p-8 bg-[#f7f6f4] border-[#E0E0E0] my-8">
                    <ul className="space-y-3">
                      {section.list.map((item, lIndex) => (
                        <li key={lIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#00725f] mt-2 flex-shrink-0" />
                          <span className="text-[#333333]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            ))}

            {/* Conclusion */}
            <div className="mt-16 p-8 bg-gradient-to-br from-[#00725f] to-[#00A88B] rounded-lg">
              <h2 className="text-white mb-4">Conclusion</h2>
              <p className="text-white/90 leading-relaxed">
                {post.content.conclusion}
              </p>
            </div>
          </article>

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-[#E0E0E0]">
            <div className="flex items-center justify-between">
              <div>
                <p className="mb-2">Written by</p>
                <p className="text-[#00725f]">{post.author.name}</p>
                <p className="text-[#333333]">{post.author.role}</p>
              </div>
              <Button 
                variant="outline" 
                className="border-[#00725f] text-[#00725f] hover:bg-[#00725f] hover:text-white"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-[#f7f6f4]">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="mb-12">Related Articles</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.slug} to={`/blog/${relatedPost.slug}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-[#E0E0E0] h-full">
                    <div className="relative h-[200px]">
                      <ImageWithFallback
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-[#00725f] text-white hover:bg-[#00725f]">
                        {relatedPost.category}
                      </Badge>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="mb-3 hover:text-[#00A88B] transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      
                      <p className="text-[#333333] line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="mb-6">Ready to Start Your Project?</h2>
          <p className="text-[#333333] text-[18px] mb-8">
            Let's discuss how we can help transform your vision into reality
          </p>
          <Link to="/contact">
            <Button 
              size="lg"
              className="bg-[#00725f] text-white hover:bg-[#00A88B] transition-all duration-300 uppercase tracking-wider"
            >
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
