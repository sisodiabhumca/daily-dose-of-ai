import Hero from './components/hero/Hero';
import FeaturedPosts from './components/featured-posts/FeaturedPosts';
import Newsletter from './components/newsletter/Newsletter';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedPosts />
      <Newsletter />
      {/* Additional sections will go here */}
    </div>
  );
}
