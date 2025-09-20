import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Filter, Grid, List, Star, Heart, Download } from 'lucide-react'
import type { Image as ImageType } from '../types'

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [images, setImages] = useState<ImageType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [priceRange, setPriceRange] = useState([0, 100])
  const [showFilters, setShowFilters] = useState(false)

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'logo', label: 'Logo Design' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'print', label: 'Print Design' },
    { value: 'web', label: 'Web Graphics' },
    { value: 'illustration', label: 'Illustrations' },
    { value: 'photography', label: 'Photography' }
  ]

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' }
  ]

  // Mock data - in real app, this would come from Supabase
  const mockImages: ImageType[] = [
    {
      id: '1',
      title: 'Modern Logo Design',
      description: 'Clean and professional logo design perfect for startups',
      imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20logo%20design%20colorful%20geometric%20shapes%20professional%20branding&image_size=square_hd',
      category: 'logo',
      tags: ['logo', 'branding', 'modern', 'minimalist'],
      price: 25,
      isCustomizable: true,
      creatorId: 'creator1',
      downloads: 156,
      likes: 89,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      title: 'Social Media Banner Template',
      description: 'Eye-catching banner template for social media campaigns',
      imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=vibrant%20social%20media%20banner%20template%20modern%20design%20colorful%20gradient&image_size=landscape_16_9',
      category: 'social-media',
      tags: ['social media', 'banner', 'template', 'marketing'],
      price: 15,
      isCustomizable: true,
      creatorId: 'creator2',
      downloads: 203,
      likes: 145,
      createdAt: '2024-01-14T15:30:00Z',
      updatedAt: '2024-01-14T15:30:00Z'
    },
    {
      id: '3',
      title: 'Business Card Design',
      description: 'Elegant business card template with modern typography',
      imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20business%20card%20template%20professional%20minimalist%20design%20corporate&image_size=landscape_4_3',
      category: 'print',
      tags: ['business card', 'print', 'corporate', 'professional'],
      price: 20,
      isCustomizable: false,
      creatorId: 'creator3',
      downloads: 98,
      likes: 67,
      createdAt: '2024-01-13T09:15:00Z',
      updatedAt: '2024-01-13T09:15:00Z'
    },
    {
      id: '4',
      title: 'Website Header Illustration',
      description: 'Custom illustration perfect for website headers and landing pages',
      imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20website%20header%20design%20clean%20layout%20professional%20web%20design&image_size=landscape_16_9',
      category: 'web',
      tags: ['web', 'header', 'illustration', 'landing page'],
      price: 30,
      isCustomizable: true,
      creatorId: 'creator4',
      downloads: 234,
      likes: 189,
      createdAt: '2024-01-12T14:20:00Z',
      updatedAt: '2024-01-12T14:20:00Z'
    }
  ]

  useEffect(() => {
    // Simulate API call
    setLoading(true)
    setTimeout(() => {
      setImages(mockImages)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    // Update URL params when filters change
    const params = new URLSearchParams()
    if (searchTerm) params.set('search', searchTerm)
    if (selectedCategory !== 'all') params.set('category', selectedCategory)
    if (sortBy !== 'newest') params.set('sort', sortBy)
    setSearchParams(params)
  }, [searchTerm, selectedCategory, sortBy, setSearchParams])

  const filteredImages = images.filter(image => {
    const matchesSearch = searchTerm === '' || 
      image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || image.category === selectedCategory
    const matchesPrice = image.price >= priceRange[0] && image.price <= priceRange[1]
    
    return matchesSearch && matchesCategory && matchesPrice
  })

  const sortedImages = [...filteredImages].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return 5.0 - 5.0 // Default rating comparison
      case 'popular':
        return (b.downloads || 0) - (a.downloads || 0)
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Image Gallery</h1>
              <p className="text-gray-600 mt-1">
                Discover {images.length} high-quality images from talented creators
              </p>
            </div>
            
            {/* Search */}
            <div className="flex-1 max-w-lg">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search images, tags, or creators..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10 w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-64 space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-1 text-gray-500 hover:text-gray-700"
                >
                  <Filter className="w-5 h-5" />
                </button>
              </div>
              
              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input-field w-full"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    {sortedImages.length} images found
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-field text-sm"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  
                  {/* View Mode */}
                  <div className="flex border border-gray-300 rounded-md">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 border-l border-gray-300 ${viewMode === 'list' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Images Grid/List */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
                    <div className="aspect-square bg-gray-200"></div>
                    <div className="p-4 space-y-2">
                      <div className="h-4 bg-gray-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {sortedImages.map((image) => (
                  <div key={image.id} className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden ${
                    viewMode === 'list' ? 'flex' : ''
                  }`}>
                    <Link to={`/image/${image.id}`} className={viewMode === 'list' ? 'flex w-full' : 'block'}>
                      <div className={`${viewMode === 'list' ? 'w-48 h-32' : 'aspect-square'} overflow-hidden`}>
                        <img
                          src={image.imageUrl}
                          alt={image.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                            {categories.find(c => c.value === image.category)?.label}
                          </span>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center text-yellow-500">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">5.0</span>
                            </div>
                            <div className="flex items-center text-gray-500">
                              <Download className="w-4 h-4" />
                              <span className="text-sm ml-1">{image.downloads}</span>
                            </div>
                          </div>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{image.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <img
                              src={`https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20designer%20avatar&image_size=square`}
                              alt="Creator"
                              className="w-6 h-6 rounded-full mr-2"
                            />
                            <span className="text-sm text-gray-600">Creator</span>
                          </div>
                          <div className="text-lg font-bold text-primary-600">${image.price}</div>
                        </div>
                      </div>
                    </Link>
                    <div className="p-4 pt-0 flex items-center justify-between">
                      <button className="text-gray-500 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && sortedImages.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}