import BlogComponent15 from '@/components/ui/shadcn-studio-blog-component-15'
import type { BlogPost } from '@/components/ui/shadcn-studio-blog-component-15'

const blogPosts: BlogPost[] = [
  {
    title: 'Design Smarter: How User Behavior Shapes Winning Products',
    description: 'Learn how to discover what users truly want and build with confidence.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/5a/5afcc48500cb8102f52dd4b2ebe50a6c2bb9a95acb390d64b74a790b6a4fb832.png',
    imageAlt: 'Design workspace with color swatches',
    date: 'March 12, 2025',
    category: 'Product',
    author: 'Phillip Palmer',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  },
  {
    title: 'Nail Your First Launch: A Checklist for Product Debut Success',
    description: 'Avoid common launch traps and create excitement from day one.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/2f/2f234b04c93c00884ab422780061f42de9974989d02eca3666743627c78be86b.png',
    imageAlt: 'Product launch analytics',
    date: 'January 20, 2025',
    category: 'Startup Growth',
    author: 'Michael Brown',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  },
  {
    title: 'Why Fast Apps Win: The Blueprint for Lightning-Quick Experiences',
    description: 'Explore proven strategies to boost speed and delight users every time.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/9c/9c1b21565b2efc9d498ce8b730d4c088ae7e3a33728989d4ed529213c1cc542e.png',
    imageAlt: 'Mobile app development',
    date: 'February 28, 2025',
    category: 'Product',
    author: 'Jane Smith',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  },
  {
    title: 'Scaling Design the Right Way with a Solid Component System',
    description: 'Build consistency, save time, and ship optimized UI every release.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/85/853d93c6f31b9273849dc44193063adf317bb305f8374f351915f0dd1d085669.png',
    imageAlt: 'Component design system',
    date: 'March 05, 2025',
    category: 'Design',
    author: 'Dylan Field',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  },
  {
    title: 'Product KPIs That Actually Matter And How to Track Them',
    description: 'Measure progress the right way to build momentum and stay focused.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/ad/adf58f38082afb941a7c97f0b37ca50f05456916589e20ae0304a05a1e480219.png',
    imageAlt: 'Team analyzing KPIs',
    date: 'January 09, 2025',
    category: 'Design',
    author: 'Nina Rich',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  },
  {
    title: 'How AI-Driven Workflows Are Transforming Product Development',
    description: 'Discover smarter ways to ideate, design, and build using AI tools.',
    imageUrl: 'https://cdn.21st.dev/assets/mirror/75/75999762d3fd1256825a9d734402b3539a9ebc872cf90e359db7cb4303506211.png',
    imageAlt: 'AI in product development',
    date: 'March 05, 2025',
    category: 'Startup Growth',
    author: 'Startup Growth',
    authorLink: '#',
    blogLink: '#',
    categoryLink: '#'
  }
]

const BlogSection = () => {
  return <BlogComponent15 blogPosts={blogPosts} categories={['Product', 'Design', 'Startup Growth']} />
}

export default BlogSection
