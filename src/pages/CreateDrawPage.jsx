import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, DollarSign, Ticket, Info } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useDraws } from '../contexts/DrawContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const CreateDrawPage = () => {
  const navigate = useNavigate();
  const { createDraw } = useDraws();
  const { createSession } = usePaymentContext();
  const [creating, setCreating] = useState(false);
  const [paid, setPaid] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    prizePool: '',
    ticketPrice: '',
    totalTickets: '',
    category: 'NFT',
    duration: '24', // hours
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setCreating(true);
      await createSession();
      setPaid(true);
      
      const drawData = {
        ...formData,
        prizePool: parseFloat(formData.prizePool),
        ticketPrice: parseFloat(formData.ticketPrice),
        totalTickets: parseInt(formData.totalTickets),
        drawingTimestamp: Date.now() + (parseInt(formData.duration) * 60 * 60 * 1000),
      };
      
      createDraw(drawData);
      navigate('/draws');
    } catch (error) {
      console.error('Failed to create draw:', error);
    } finally {
      setCreating(false);
    }
  };

  const estimatedFees = parseFloat(formData.prizePool || 0) * 0.025; // 2.5% platform fee

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Create New Draw</h1>
          <p className="text-gray-400">Set up a provably fair draw with automated distribution</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Basic Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Draw Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Exclusive NFT Collection Giveaway"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your draw, prizes, and any special conditions..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="NFT" className="bg-gray-800">NFT</option>
                  <option value="Crypto" className="bg-gray-800">Crypto</option>
                  <option value="Gaming" className="bg-gray-800">Gaming</option>
                  <option value="Art" className="bg-gray-800">Art</option>
                  <option value="Other" className="bg-gray-800">Other</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Prize & Tickets */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Prize & Tickets</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-1" />
                  Prize Pool (ETH) *
                </label>
                <input
                  type="number"
                  name="prizePool"
                  value={formData.prizePool}
                  onChange={handleInputChange}
                  placeholder="5.0"
                  step="0.01"
                  min="0.01"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Ticket className="w-4 h-4 inline mr-1" />
                  Ticket Price (ETH) *
                </label>
                <input
                  type="number"
                  name="ticketPrice"
                  value={formData.ticketPrice}
                  onChange={handleInputChange}
                  placeholder="0.1"
                  step="0.001"
                  min="0.001"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Total Tickets *
                </label>
                <input
                  type="number"
                  name="totalTickets"
                  value={formData.totalTickets}
                  onChange={handleInputChange}
                  placeholder="100"
                  min="1"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Duration (hours) *
                </label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1" className="bg-gray-800">1 hour</option>
                  <option value="6" className="bg-gray-800">6 hours</option>
                  <option value="24" className="bg-gray-800">24 hours</option>
                  <option value="72" className="bg-gray-800">3 days</option>
                  <option value="168" className="bg-gray-800">1 week</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Fee Breakdown */}
        {formData.prizePool && (
          <Card className="bg-blue-500/5 border-blue-500/20">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Info className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Fee Breakdown</h3>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Prize Pool:</span>
                  <span className="text-white">{formData.prizePool} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Platform Fee (2.5%):</span>
                  <span className="text-white">{estimatedFees.toFixed(4)} ETH</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between font-semibold">
                  <span className="text-white">Total Cost:</span>
                  <span className="text-blue-400">{(parseFloat(formData.prizePool || 0) + estimatedFees).toFixed(4)} ETH</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Submit */}
        <div className="flex space-x-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate(-1)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={creating}
            disabled={!formData.title || !formData.prizePool || !formData.ticketPrice || !formData.totalTickets}
            className="flex-1"
          >
            {paid ? 'Draw Created!' : `Create Draw (${(parseFloat(formData.prizePool || 0) + estimatedFees).toFixed(4)} ETH)`}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateDrawPage;