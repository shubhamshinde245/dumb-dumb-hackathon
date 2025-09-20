import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  Plus,
  Image as ImageIcon,
  MessageCircle,
  DollarSign,
  TrendingUp,
  Eye,
  Download,
  Heart,
  Calendar,
  Filter,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react'
import type { Image, CustomizationRequest } from '../types'

interface DashboardStats {
  totalEarnings: number
  totalImages: number
  totalDownloads: number
  pendingRequests: number
  monthlyEarnings: number
  monthlyDownloads: number
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const [activeTab, setActiveTab] = useState<'overview' | 'images' | 'requests'>('overview')
  const [images, setImages] = useState<Image[]>([])
  const [requests, setRequests] = useState<CustomizationRequest[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
  }, [user, navigate])

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true)
      try {
        // Simulate API calls
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock stats
        const mockStats: DashboardStats = {
          totalEarnings: 2847.50,
          totalImages: 23,
          totalDownloads: 1456,
          pendingRequests: 7,
          monthlyEarnings: 485.20,
          monthlyDownloads: 234
        }
        
        // Mock images for creators
        const mockImages: Image[] = user?.accountType === 'creator' ? [
          {
            id: '1',
            title: 'Modern Logo Collection',
            description: 'A set of modern minimalist logos',
            imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20logo%20collection&image_size=landscape_4_3`,
            category: 'logo',
            tags: ['logo', 'modern', 'minimalist'],
            price: 45.00,
            creatorId: user.id,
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
            creatorId: user.id,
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
            creatorId: user.id,
            isCustomizable: true,
            customizationOptions: ['text', 'colors'],
            downloads: 78,
            likes: 23,
            createdAt: '2024-01-08T09:15:00Z',
            updatedAt: '2024-01-08T09:15:00Z'
          }
        ] : []
        
        // Mock requests
        const mockRequests: CustomizationRequest[] = [
          {
            id: '1',
            imageId: '1',
            clientId: 'client-1',
            creatorId: user.id,
            description: 'Need to change the color scheme to blue and add company name',
            budget: 75.00,
            deadline: '2024-02-01',
            status: 'pending',
            contactEmail: 'client@example.com',
            additionalNotes: 'Please use our brand colors: #1E40AF',
            createdAt: '2024-01-20T10:30:00Z',
            updatedAt: '2024-01-20T10:30:00Z'
          },
          {
            id: '2',
            imageId: '2',
            clientId: 'client-2',
            creatorId: user.id,
            description: 'Adapt the template for a restaurant business',
            budget: 50.00,
            deadline: '2024-01-28',
            status: 'in_progress',
            contactEmail: 'restaurant@example.com',
            additionalNotes: 'Need food-related imagery and warm colors',
            createdAt: '2024-01-18T15:45:00Z',
            updatedAt: '2024-01-19T09:20:00Z'
          },
          {
            id: '3',
            imageId: '3',
            clientId: 'client-3',
            creatorId: user.id,
            description: 'Create variations with different layouts',
            budget: 100.00,
            deadline: '2024-02-05',
            status: 'completed',
            contactEmail: 'business@example.com',
            additionalNotes: 'Need 3 different layout options',
            createdAt: '2024-01-15T11:20:00Z',
            updatedAt: '2024-01-22T16:30:00Z'
          }
        ]
        
        setStats(mockStats)
        setImages(mockImages)
        setRequests(mockRequests)
        
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  const filteredImages = images.filter(image =>
    image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || request.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name || user?.email}
              </h1>
              <p className="text-gray-600 mt-1">
                {user?.accountType === 'creator' ? 'Manage your creative portfolio' : 'Track your purchases and requests'}
              </p>
            </div>
            
            {user?.accountType === 'creator' && (
              <Link to="/upload" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Upload Image
              </Link>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">${stats.totalEarnings.toFixed(2)}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <ImageIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {user?.accountType === 'creator' ? 'Total Images' : 'Purchases'}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalImages}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Download className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Downloads</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalDownloads}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <TrendingUp className="w-5 h-5 mr-2 inline" />
                Overview
              </button>
              
              {user?.accountType === 'creator' && (
                <button
                  onClick={() => setActiveTab('images')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'images'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <ImageIcon className="w-5 h-5 mr-2 inline" />
                  My Images ({images.length})
                </button>
              )}
              
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <MessageCircle className="w-5 h-5 mr-2 inline" />
                Requests ({requests.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Monthly Performance */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">This Month</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Earnings</span>
                        <span className="font-semibold text-green-600">
                          ${stats?.monthlyEarnings.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Downloads</span>
                        <span className="font-semibold">{stats?.monthlyDownloads}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Recent Activity */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <Download className="w-4 h-4 text-blue-500 mr-2" />
                        <span className="text-gray-600">New download on "Modern Logo Collection"</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <MessageCircle className="w-4 h-4 text-orange-500 mr-2" />
                        <span className="text-gray-600">New customization request received</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Heart className="w-4 h-4 text-red-500 mr-2" />
                        <span className="text-gray-600">Your image was liked by 3 users</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Images Tab */}
            {activeTab === 'images' && profile?.user_type === 'creator' && (
              <div className="space-y-6">
                {/* Search and Filter */}
                <div className="flex items-center space-x-4">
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
                </div>
                
                {/* Images Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredImages.map((image) => (
                    <div key={image.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <img
                        src={image.imageUrl}
                        alt={image.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 truncate">{image.title}</h3>
                          <div className="relative">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </div>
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
                          <span className="font-semibold text-primary-600">${image.price}</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Link
                            to={`/image/${image.id}`}
                            className="btn-secondary text-sm flex-1 text-center"
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View
                          </Link>
                          <button className="btn-primary text-sm flex-1">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredImages.length === 0 && (
                  <div className="text-center py-12">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
                    <p className="text-gray-600 mb-4">
                      {searchTerm ? 'Try adjusting your search terms.' : 'Start by uploading your first image.'}
                    </p>
                    {!searchTerm && (
                      <Link to="/upload" className="btn-primary">
                        <Plus className="w-5 h-5 mr-2" />
                        Upload Image
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Requests Tab */}
            {activeTab === 'requests' && (
              <div className="space-y-6">
                {/* Search and Filter */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search requests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="input-field pl-10"
                    />
                  </div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="input-field w-auto"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                
                {/* Requests List */}
                <div className="space-y-4">
                  {filteredRequests.map((request) => (
                    <div key={request.id} className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-gray-900">Customization Request</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                              {request.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{request.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              ${request.budget}
                            </span>
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(request.deadline).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {request.additionalNotes && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-4">
                          <p className="text-sm text-gray-700">
                            <strong>Notes:</strong> {request.additionalNotes}
                          </p>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          Contact: {request.contactEmail}
                        </span>
                        <div className="flex space-x-2">
                          <button className="btn-secondary text-sm">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Message
                          </button>
                          {request.status === 'pending' && (
                            <button className="btn-primary text-sm">
                              Accept Request
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredRequests.length === 0 && (
                  <div className="text-center py-12">
                    <MessageCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No requests found</h3>
                    <p className="text-gray-600">
                      {searchTerm || filterStatus !== 'all' 
                        ? 'Try adjusting your search or filter.' 
                        : 'Customization requests will appear here.'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}