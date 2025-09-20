import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  Heart,
  Download,
  Share2,
  MessageCircle,
  Star,
  User,
  Calendar,
  Tag,
  DollarSign,
  Send,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'
import type { Image } from '../types'

interface CustomizationRequest {
  description: string
  budget: number
  deadline: string
  contact_email: string
  additional_notes: string
}

export default function ImageDetails() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const [image, setImage] = useState<Image | null>(null)
  const [creator, setCreator] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [requestLoading, setRequestLoading] = useState(false)
  const [requestSuccess, setRequestSuccess] = useState(false)
  const [error, setError] = useState('')
  const [liked, setLiked] = useState(false)
  
  const [requestForm, setRequestForm] = useState<CustomizationRequest>({
    description: '',
    budget: 50,
    deadline: '',
    contact_email: user?.email || '',
    additional_notes: ''
  })

  // Mock data - in real app, fetch from Supabase
  useEffect(() => {
    const fetchImageDetails = async () => {
      setLoading(true)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock image data
        const mockImage: Image = {
          id: id || '1',
          title: 'Modern Logo Design Collection',
          description: 'A collection of modern, minimalist logo designs perfect for startups and tech companies. Each design is crafted with attention to detail and scalability in mind.',
          imageUrl: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20logo%20design%20collection%20startup%20tech%20company%20professional%20clean&image_size=landscape_16_9`,
          category: 'logo',
          tags: ['logo', 'modern', 'minimalist', 'startup', 'tech', 'branding'],
          price: 45.00,
          creatorId: 'creator-1',
          isCustomizable: true,
          customizationOptions: ['colors', 'fonts', 'layout'],
          downloads: 234,
          likes: 89,
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
        
        const mockCreator = {
          id: 'creator-1',
          email: 'sarah@designpro.com',
          name: 'Sarah Johnson',
          avatar: `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20graphic%20designer%20portrait%20friendly%20creative&image_size=square`,
          bio: 'Professional graphic designer with 8+ years of experience in branding and logo design. Passionate about creating memorable visual identities.',
          accountType: 'creator',
          socialLinks: {
            instagram: '@designpro_sarah',
            behance: 'sarahdesigns',
            website: 'https://sarahdesigns.com'
          },
          createdAt: '2023-06-01T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
        
        setImage(mockImage)
        setCreator(mockCreator)
      } catch (err) {
        setError('Failed to load image details')
      } finally {
        setLoading(false)
      }
    }

    fetchImageDetails()
  }, [id])

  const handleLike = () => {
    setLiked(!liked)
    // In real app, update likes in database
  }

  const handleDownload = () => {
    if (!user) {
      navigate('/login')
      return
    }
    // In real app, handle download logic
    alert('Download functionality would be implemented here')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: image?.title,
        text: image?.description,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const handleRequestChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setRequestForm(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }))
  }

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setRequestLoading(true)
    setError('')
    
    try {
      // Validate form
      if (!requestForm.description.trim()) {
        throw new Error('Please describe your customization needs')
      }
      if (requestForm.budget < 10) {
        throw new Error('Minimum budget is $10')
      }
      if (!requestForm.deadline) {
        throw new Error('Please select a deadline')
      }
      if (!requestForm.contact_email.trim()) {
        throw new Error('Please provide your contact email')
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setRequestSuccess(true)
      setShowRequestForm(false)
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit request')
    } finally {
      setRequestLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!image || !creator) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Image Not Found</h2>
          <p className="text-gray-600 mb-4">The image you're looking for doesn't exist.</p>
          <Link to="/gallery" className="btn-primary">
            Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Message */}
      {requestSuccess && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4">
          <div className="flex">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <div className="ml-3">
              <p className="text-sm text-green-800">
                Your customization request has been sent to {creator.full_name}. They will contact you soon!
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Image */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img
                src={image.imageUrl}
                alt={image.title}
                className="w-full h-96 object-cover"
              />
              
              {/* Image Actions */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleLike}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                        liked ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                      <span>{image.likes + (liked ? 1 : 0)}</span>
                    </button>
                    
                    <button
                      onClick={handleShare}
                      className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100"
                    >
                      <Share2 className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                    
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Download className="w-5 h-5" />
                      <span>{image.downloads} downloads</span>
                    </div>
                  </div>
                  
                  <div className="text-2xl font-bold text-primary-600">
                    ${image.price}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={handleDownload}
                    className="btn-primary flex-1"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Now
                  </button>
                  
                  {image.isCustomizable && (
                    <button
                      onClick={() => setShowRequestForm(true)}
                      className="btn-secondary flex-1"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Request Customization
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            {/* Image Details */}
            <div className="bg-white rounded-lg shadow-sm mt-6 p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{image.title}</h1>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(image.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Tag className="w-4 h-4 mr-1" />
                  {image.category}
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">{image.description}</p>
              
              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {image.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Customization Info */}
              {image.isCustomizable && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Customization Available</h3>
                  <p className="text-gray-700 bg-blue-50 p-4 rounded-lg">
                    {image.customizationOptions?.join(', ') || 'Customization available'}
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {/* Creator Profile */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <div className="text-center mb-6">
                <img
                  src={creator.avatar || `https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20designer%20avatar%20friendly&image_size=square`}
                  alt={creator.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900">{creator.name}</h3>
                <p className="text-gray-600">{creator.email}</p>
                
                <div className="flex items-center justify-center mt-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="ml-1 text-gray-700">5.0</span>
                  <span className="ml-2 text-gray-500">(Creator)</span>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm mb-6 leading-relaxed">{creator.bio}</p>
              
              <div className="space-y-3 mb-6">
                {creator.socialLinks?.website && (
                  <a
                    href={creator.socialLinks.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-primary-600 hover:text-primary-700 text-sm"
                  >
                    View Portfolio →
                  </a>
                )}
                
                {creator.socialLinks?.instagram && (
                  <div className="text-sm text-gray-600">
                    Instagram: {creator.socialLinks.instagram}
                  </div>
                )}
                
                {creator.socialLinks?.behance && (
                  <div className="text-sm text-gray-600">
                    Behance: {creator.socialLinks.behance}
                  </div>
                )}
              </div>
              
              <Link
                to={`/profile/${creator.id}`}
                className="btn-secondary w-full text-center"
              >
                <User className="w-5 h-5 mr-2" />
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Customization Request Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Request Customization</h2>
                <button
                  onClick={() => setShowRequestForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-red-400" />
                    <div className="ml-3">
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleRequestSubmit} className="space-y-6">
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Describe your customization needs *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={requestForm.description}
                    onChange={handleRequestChange}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Please describe what changes you'd like made to this design..."
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget (USD) *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="number"
                        id="budget"
                        name="budget"
                        value={requestForm.budget}
                        onChange={handleRequestChange}
                        min="10"
                        step="5"
                        className="input-field pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="deadline" className="block text-sm font-medium text-gray-700 mb-2">
                      Deadline *
                    </label>
                    <input
                      type="date"
                      id="deadline"
                      name="deadline"
                      value={requestForm.deadline}
                      onChange={handleRequestChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="contact_email" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    id="contact_email"
                    name="contact_email"
                    value={requestForm.contact_email}
                    onChange={handleRequestChange}
                    className="input-field"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="additional_notes" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="additional_notes"
                    name="additional_notes"
                    value={requestForm.additional_notes}
                    onChange={handleRequestChange}
                    rows={3}
                    className="input-field resize-none"
                    placeholder="Any additional information or requirements..."
                  />
                </div>
                
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowRequestForm(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={requestLoading}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {requestLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </div>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Request
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}