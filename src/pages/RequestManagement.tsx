import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import {
  MessageCircle,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  Calendar,
  User,

  Send,

  Filter,
  Search
} from 'lucide-react'
import type { CustomizationRequest, Message } from '../types'

export default function RequestManagement() {
  const { user } = useAuth()
  
  const [requests, setRequests] = useState<CustomizationRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<CustomizationRequest | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showMessageModal, setShowMessageModal] = useState(false)

  const statusOptions = [
    { value: 'all', label: 'All Requests' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ]

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock requests data
        const mockRequests: CustomizationRequest[] = [
          {
            id: 'req-1',
            imageId: '1',
            clientId: 'customer-1',
             creatorId: 'creator-1',

            description: 'I need this logo in my brand colors (blue #1E40AF and white). Also need to change the text to "TechStart Solutions".',
            contactEmail: 'client1@example.com',
            additionalNotes: 'Change colors to blue #1E40AF and white, update text to TechStart Solutions',
             budget: 150,
            deadline: '2024-02-15T00:00:00Z',
            status: 'pending',
            
            createdAt: '2024-01-20T10:30:00Z',
             updatedAt: '2024-01-20T10:30:00Z'
          },
          {
            id: 'req-2',
            imageId: '2',
            clientId: 'customer-2',
             creatorId: 'creator-1',

            description: 'Need to adapt these templates for my fitness brand. Change colors to black/gold theme and update text placeholders.',
            contactEmail: 'client2@example.com',
            additionalNotes: 'Adapt for fitness brand, black/gold color scheme, update text placeholders',
             budget: 200,
            deadline: '2024-02-20T00:00:00Z',
            status: 'in_progress',
            
            createdAt: '2024-01-18T14:20:00Z',
             updatedAt: '2024-01-22T09:15:00Z'
          },
          {
            id: 'req-3',
            imageId: '3',
            clientId: 'customer-3',
             creatorId: 'creator-1',

            description: 'Customize with my contact information and company branding. Need 2 variations.',
             contactEmail: 'client3@example.com',
            additionalNotes: 'Add contact information and company branding, create 2 variations',
             budget: 75,
            deadline: '2024-02-10T00:00:00Z',
            status: 'completed',

            createdAt: '2024-01-15T11:45:00Z',
             updatedAt: '2024-01-25T16:30:00Z'
          },
          {
            id: 'req-4',
            imageId: '4',
            clientId: 'customer-4',
             creatorId: 'creator-1',

            description: 'Update the header design to match our new brand guidelines. Need it in 3 different sizes.',
             contactEmail: 'client4@example.com',
            additionalNotes: 'Match new brand guidelines, provide 3 different sizes',
             budget: 300,
            deadline: '2024-02-25T00:00:00Z',
            status: 'pending',
            
            createdAt: '2024-01-22T08:20:00Z',
             updatedAt: '2024-01-22T08:20:00Z'
          },
          {
            id: 'req-5',
            imageId: '5',
            clientId: 'customer-5',
             creatorId: 'creator-1',

            description: 'Love the illustrations but need them in a more corporate style. Less playful, more professional.',
             contactEmail: 'client5@example.com',
            additionalNotes: 'Convert to corporate style, less playful, more professional appearance',
             budget: 250,
            deadline: '2024-03-01T00:00:00Z',
            status: 'cancelled',
            
            createdAt: '2024-01-10T13:30:00Z',
             updatedAt: '2024-01-20T10:45:00Z'
          }
        ]
        
        setRequests(mockRequests)
      } catch (error) {
        console.error('Failed to fetch requests:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const fetchMessages = async (requestId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Mock messages data
      const mockMessages: Message[] = [
        {
          id: 'msg-1',
          requestId: requestId,
          senderId: 'customer-1',
          content: 'Hi! I\'m excited to work with you on this logo customization. Here are my brand colors and the new text I need.',
          createdAt: '2024-01-20T10:35:00Z'
        },
        {
          id: 'msg-2',
          requestId: requestId,
          senderId: 'creator-1',
          content: 'Thanks for choosing me! I\'ve reviewed your requirements and they look great. I can definitely work with those colors. When do you need this completed?',
          createdAt: '2024-01-20T11:20:00Z'
        },
        {
          id: 'msg-3',
          requestId: requestId,
          senderId: 'customer-1',
          content: 'Perfect! I need it by February 15th for a presentation. Is that timeline workable for you?',
          createdAt: '2024-01-20T11:45:00Z'
        },
        {
          id: 'msg-4',
          requestId: requestId,
          senderId: 'creator-1',
          content: 'Absolutely! That gives me plenty of time. I\'ll start working on it today and send you a preview by early next week.',
          createdAt: '2024-01-20T12:10:00Z'
        }
      ]
      
      setMessages(mockMessages)
    } catch (error) {
      console.error('Failed to fetch messages:', error)
    }
  }

  const handleRequestClick = (request: CustomizationRequest) => {
    setSelectedRequest(request)
    setShowMessageModal(true)
    fetchMessages(request.id)
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedRequest) return
    
    try {
      // Simulate API call
      const newMsg: Message = {
        id: `msg-${Date.now()}`,
        requestId: selectedRequest.id,
        senderId: user?.id || 'current-user',
        content: newMessage,
        createdAt: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, newMsg])
      setNewMessage('')
    } catch (error) {
      console.error('Failed to send message:', error)
    }
  }

  const handleStatusUpdate = async (requestId: string, newStatus: string) => {
    try {
      // Simulate API call
      setRequests(prev => prev.map(req => 
        req.id === requestId ? { ...req, status: newStatus as any } : req
      ))
      
      if (selectedRequest?.id === requestId) {
        setSelectedRequest(prev => prev ? { ...prev, status: newStatus as any } : null)
      }
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  const filteredRequests = requests.filter(request => {
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    const matchesSearch = request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'in_progress':
        return <MessageCircle className="w-5 h-5 text-blue-500" />
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Management</h1>
          <p className="text-gray-600">Manage your customization requests and communicate with clients</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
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
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field w-full sm:w-auto"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Requests List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Requests ({filteredRequests.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleRequestClick(request)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        {getStatusIcon(request.status)}
                        <h3 className="text-lg font-semibold text-gray-900">Request #{request.id}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                          {request.status.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800`}>
                           medium priority
                         </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">{request.description}</p>
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          ${request.budget}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Due {request.deadline ? new Date(request.deadline).toLocaleDateString() : 'No deadline'}
                        </div>
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          Customer #{request.clientId.slice(-4)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      {request.status === 'pending' && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleStatusUpdate(request.id, 'in_progress')
                            }}
                            className="btn-primary text-sm"
                          >
                            Accept
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleStatusUpdate(request.id, 'cancelled')
                            }}
                            className="btn-secondary text-sm"
                          >
                            Decline
                          </button>
                        </>
                      )}
                      
                      {request.status === 'in_progress' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleStatusUpdate(request.id, 'completed')
                          }}
                          className="btn-primary text-sm"
                        >
                          Mark Complete
                        </button>
                      )}
                      
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center">
                <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                  <Filter className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No requests found</h3>
                <p className="text-gray-600">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Try adjusting your search or filter.'
                    : 'You don\'t have any customization requests yet.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Request #{selectedRequest.id}</h3>
                  <p className="text-sm text-gray-600 mt-1">Request #{selectedRequest.id}</p>
                </div>
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            {/* Request Details */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Budget:</span>
                  <span className="ml-2 text-gray-900">${selectedRequest.budget}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Deadline:</span>
                  <span className="ml-2 text-gray-900">
                    {selectedRequest.deadline ? new Date(selectedRequest.deadline).toLocaleDateString() : 'No deadline'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <span className="font-medium text-gray-700">Description:</span>
                <p className="mt-1 text-gray-900">{selectedRequest.description}</p>
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.senderId === selectedRequest.creatorId ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.senderId === selectedRequest.creatorId
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.senderId === selectedRequest.creatorId ? 'text-primary-100' : 'text-gray-500'
                    }`}>
                      {new Date(message.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Message Input */}
            <div className="p-6 border-t border-gray-200">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 input-field"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="btn-primary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}