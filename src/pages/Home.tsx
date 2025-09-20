import { Link } from 'react-router-dom'
import { ArrowRight, Star, Users, Image as ImageIcon, Zap } from 'lucide-react'

export default function Home() {
  const featuredImages = [
    {
      id: '1',
      title: 'Modern Logo Design',
      creator: 'Sarah Johnson',
      price: 25,
      rating: 4.9,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20logo%20design%20colorful%20geometric%20shapes%20professional%20branding&image_size=square_hd',
      category: 'Logo'
    },
    {
      id: '2',
      title: 'Social Media Banner',
      creator: 'Mike Chen',
      price: 15,
      rating: 4.8,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=vibrant%20social%20media%20banner%20template%20modern%20design%20colorful%20gradient&image_size=landscape_16_9',
      category: 'Social Media'
    },
    {
      id: '3',
      title: 'Business Card Template',
      creator: 'Emma Davis',
      price: 20,
      rating: 4.7,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20business%20card%20template%20professional%20minimalist%20design%20corporate&image_size=landscape_4_3',
      category: 'Print'
    },
    {
      id: '4',
      title: 'Website Header',
      creator: 'Alex Rodriguez',
      price: 30,
      rating: 5.0,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20website%20header%20design%20clean%20layout%20professional%20web%20design&image_size=landscape_16_9',
      category: 'Web'
    }
  ]

  const categories = [
    { name: 'Logo Design', count: 1250, icon: '🎨' },
    { name: 'Social Media', count: 890, icon: '📱' },
    { name: 'Print Design', count: 650, icon: '🖨️' },
    { name: 'Web Graphics', count: 420, icon: '💻' },
    { name: 'Illustrations', count: 380, icon: '✏️' },
    { name: 'Photography', count: 290, icon: '📸' }
  ]

  const stats = [
    { label: 'Active Creators', value: '2,500+', icon: Users },
    { label: 'Images Available', value: '15,000+', icon: ImageIcon },
    { label: 'Customizations', value: '8,500+', icon: Zap }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Find &amp; Customize
              <span className="text-primary-600 block">Perfect Images</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover thousands of high-quality images and get them customized by talented creators. 
              From logos to social media graphics, find exactly what you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/gallery"
                className="btn-primary text-lg px-8 py-3 inline-flex items-center"
              >
                Browse Gallery
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="btn-secondary text-lg px-8 py-3"
              >
                Start Creating
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Images</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and highly-rated images from talented creators
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredImages.map((image) => (
              <Link
                key={image.id}
                to={`/image/${image.id}`}
                className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {image.category}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{image.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">by {image.creator}</p>
                  <div className="text-lg font-bold text-primary-600">${image.price}</div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="btn-primary inline-flex items-center"
            >
              View All Images
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the perfect image for your project in our organized categories
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/gallery?category=${encodeURIComponent(category.name)}`}
                className="group p-6 bg-gray-50 hover:bg-primary-50 rounded-lg text-center transition-colors"
              >
                <div className="text-3xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600">{category.count} images</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their perfect images and customizations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/gallery"
              className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Browse Images
            </Link>
            <Link
              to="/register"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Become a Creator
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}