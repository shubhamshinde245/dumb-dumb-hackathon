import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  Star,

  Calendar,
  ExternalLink,
  Instagram,
  Globe,
  Mail,
  Heart,
  Download,
  Grid,
  List,
  Filter,
  Search
} from 'lucide-react'
import type { User as ProfileType, Image } from '../types'

export default function Profile() {
  const { username } = useParams<{ username: string }>()
  const { user } = useAuth()
  
  const [profile, setProfile] = useState<ProfileType | null>(null)
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [isOwnProfile, setIsOwnProfile] = useState(false)

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'logo', label: 'Logo Design' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'print', label: 'Print Design' },
    { value: 'web', label: 'Web Graphics' },
    { value: 'illustration', label: 'Illustrations' },
    { value: 'photography', label: 'Photography' }
  ]

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock profile data
        const mockProfile: ProfileType = {
          id: 'profile-1',
          email: 'sarah@example.com',
          name: 'Sarah Johnson',
          bio: 'Professional graphic designer with 8+ years of experience in branding and logo design. I specialize in creating memorable visual identities that help businesses stand out. Passionate about minimalist design and modern aesthetics.',
          avatar: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20graphic%20designer%20portrait%20friendly%20creative&image_size=square`,
          accountType: 'creator',
          socialLinks: {
            instagram: '@designpro_sarah',
            behance: 'sarahdesigns',
            website: 'https://sarahdesigns.com'
          },
          createdAt: '2023-06-01T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
        
        // Mock images
        const mockImages: Image[] = [
          {
            id: '1',
            title: 'Modern Logo Collection',
            description: 'A set of modern minimalist logos perfect for startups',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20logo%20collection%20startup&image_size=landscape_4_3`,
            category: 'logo',
            tags: ['logo', 'modern', 'minimalist', 'startup'],
            price: 45.00,
            creatorId: 'user-1',
            isCustomizable: true,
            customizationOptions: ['colors', 'text'],
            downloads: 89,
            likes: 34,
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z'
          },
          {
            id: '2',
            title: 'Social Media Templates',
            description: 'Instagram and Facebook post templates',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=social%20media%20templates%20instagram%20facebook%20posts&image_size=square`,
            category: 'social-media',
            tags: ['social', 'instagram', 'facebook', 'templates'],
            price: 25.00,
            creatorId: 'user-1',
            isCustomizable: true,
            customizationOptions: ['colors', 'text', 'images'],
            downloads: 156,
            likes: 67,
            createdAt: '2024-01-10T14:20:00Z',
            updatedAt: '2024-01-10T14:20:00Z'
          },
          {
            id: '3',
            title: 'Business Card Designs',
            description: 'Professional business card layouts',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20card%20designs%20layouts&image_size=landscape_4_3`,
            category: 'print',
            tags: ['business-card', 'professional', 'print'],
            price: 35.00,
            creatorId: 'user-1',
            isCustomizable: true,
            customizationOptions: ['text', 'colors'],
            downloads: 78,
            likes: 23,
            createdAt: '2024-01-08T09:15:00Z',
            updatedAt: '2024-01-08T09:15:00Z'
          },
          {
            id: '4',
            title: 'Website Headers',
            description: 'Modern website header designs',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20website%20header%20designs%20web%20graphics&image_size=landscape_16_9`,
            category: 'web',
            tags: ['web', 'header', 'website', 'modern'],
            price: 30.00,
            creatorId: 'user-1',
            isCustomizable: true,
            customizationOptions: ['colors'],
            downloads: 92,
            likes: 41,
            createdAt: '2024-01-05T16:45:00Z',
            updatedAt: '2024-01-05T16:45:00Z'
          },
          {
            id: '5',
            title: 'Illustration Pack',
            description: 'Hand-drawn illustrations for various uses',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=hand%20drawn%20illustrations%20pack%20various%20uses&image_size=square`,
            category: 'illustration',
            tags: ['illustration', 'hand-drawn', 'creative'],
            price: 55.00,
            creatorId: 'user-1',
            isCustomizable: false,
            downloads: 63,
            likes: 28,
            createdAt: '2024-01-02T11:30:00Z',
            updatedAt: '2024-01-02T11:30:00Z'
          },
          {
            id: '6',
            title: 'Photography Presets',
            description: 'Lightroom presets for portrait photography',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=lightroom%20presets%20portrait%20photography&image_size=landscape_4_3`,
            category: 'photography',
            tags: ['photography', 'presets', 'lightroom', 'portrait'],
            price: 40.00,
            creatorId: 'user-1',
            isCustomizable: false,
            downloads: 124,
            likes: 56,
            createdAt: '2023-12-28T09:20:00Z',
            updatedAt: '2023-12-28T09:20:00Z'
          }
        ]
        
        setProfile(mockProfile)
        setImages(mockImages)
        
        // Check if this is the current user's profile
        setIsOwnProfile(user?.email === 'sarah@example.com') // Mock check
        
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [username, user])

  const filteredImages = images.filter(image => {
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = categoryFilter === 'all' || image.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h2>
          <p className="text-gray-600 mb-4">The profile you're looking for doesn't exist.</p>
          <Link to="/gallery" className="btn-primary">
            Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <img
              src={profile.avatar || `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20designer%20avatar&image_size=square`}
              alt={profile.name}
              className="w-32 h-32 rounded-full object-cover mx-auto md:mx-0"
            />
            
            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{profile.email}</p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Joined {new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
                {profile.accountType === 'creator' && (
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    Creator
                  </div>
                )}
              </div>
              
              <p className="text-gray-700 mb-6 max-w-2xl leading-relaxed">{profile.bio}</p>
              
              {/* Social Links */}
              <div className="flex items-center justify-center md:justify-start space-x-4">
                {profile.socialLinks?.website && (
                   <a
                     href={profile.socialLinks.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-600 hover:text-primary-700"
                  >
                    <Globe className="w-5 h-5 mr-1" />
                    Portfolio
                  </a>
                )}
                
                {profile.socialLinks?.instagram && (
                  <a
                    href={`https://instagram.com/${profile.socialLinks.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-600 hover:text-primary-700"
                  >
                    <Instagram className="w-5 h-5 mr-1" />
                    Instagram
                  </a>
                )}
                
                {profile.socialLinks?.website && (
                  <a
                    href={profile.socialLinks.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-600 hover:text-primary-700"
                  >
                    <ExternalLink className="w-5 h-5 mr-1" />
                    Website
                  </a>
                )}
                
                {!isOwnProfile && (
                  <button className="flex items-center bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                    <Mail className="w-5 h-5 mr-2" />
                    Contact
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Section */}
        {profile.accountType === 'creator' && (
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <h2 className="text-2xl font-bold text-gray-900">
                  Portfolio ({images.length} images)
                </h2>
                
                <div className="flex items-center space-x-4">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md ${
                        viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-600'
                      }`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md ${
                        viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600'
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Search and Filter */}
              <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search images..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="input-field w-full sm:w-auto"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="p-6">
              {filteredImages.length > 0 ? (
                <div className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-6'
                }>
                  {filteredImages.map((image) => (
                    <div key={image.id} className={viewMode === 'grid'
                      ? 'bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow'
                      : 'flex bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow'
                    }>
                      <img
                        src={image.imageUrl}
                        alt={image.title}
                        className={viewMode === 'grid'
                          ? 'w-full h-48 object-cover'
                          : 'w-48 h-32 object-cover flex-shrink-0'
                        }
                      />
                      <div className={viewMode === 'grid' ? 'p-4' : 'p-4 flex-1'}>
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 truncate">{image.title}</h3>
                          <span className="text-lg font-bold text-primary-600 ml-2">${image.price}</span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{image.description}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-4">
                            <span className="flex items-center">
                              <Download className="w-4 h-4 mr-1" />
                              {image.downloads}
                            </span>
                            <span className="flex items-center">
                              <Heart className="w-4 h-4 mr-1" />
                              {image.likes}
                            </span>
                          </div>
                          <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                            {image.category.replace('-', ' ')}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {image.tags.slice(0, 3).map((tag, index) => (
                            <span
                              key={index}
                              className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                          {image.tags.length > 3 && (
                            <span className="text-xs text-gray-500">+{image.tags.length - 3} more</span>
                          )}
                        </div>
                        
                        <Link
                          to={`/image/${image.id}`}
                          className="btn-primary text-sm w-full text-center"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                    <Filter className="w-full h-full" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
                  <p className="text-gray-600">
                    {searchTerm || categoryFilter !== 'all'
                      ? 'Try adjusting your search or filter.'
                      : 'This creator hasn\'t uploaded any images yet.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* For non-creators */}
        {profile.accountType !== 'creator' && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Customer Profile</h2>
            <p className="text-gray-600">
              This user is a customer and doesn't have a public portfolio.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}