import React, { useState } from 'react';
import { Clock, Users, Trophy, ExternalLink } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { useDraws } from '../contexts/DrawContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const DrawCard = ({ draw, variant = 'active' }) => {
  const { buyTicket } = useDraws();
  const { createSession } = usePaymentContext();
  const [paid, setPaid] = useState(false);
  const [buying, setBuying] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'ending_soon': return 'text-yellow-400';
      case 'completed': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'ending_soon': return 'Ending Soon';
      case 'completed': return 'Completed';
      default: return 'Unknown';
    }
  };

  const formatTimeRemaining = (timestamp) => {
    const now = Date.now();
    const diff = timestamp - now;
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  const handleBuyTicket = async () => {
    try {
      setBuying(true);
      await createSession();
      setPaid(true);
      buyTicket(draw.drawId);
    } catch (error) {
      console.error('Failed to buy ticket:', error);
    } finally {
      setBuying(false);
    }
  };

  const progressPercentage = (draw.soldTickets / draw.totalTickets) * 100;

  return (
    <Card className="holographic-border group hover:shadow-glow transition-all duration-300">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{draw.title}</h3>
            <p className="text-gray-400 text-sm">{draw.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(draw.status)} bg-white/10`}>
              {getStatusText(draw.status)}
            </span>
          </div>
        </div>

        {/* Prize and Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{draw.prizePool} ETH</div>
            <div className="text-xs text-gray-400">Prize Pool</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{draw.ticketPrice} ETH</div>
            <div className="text-xs text-gray-400">Per Ticket</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-white">
              <Users className="w-4 h-4" />
              <span className="font-semibold">{draw.participants}</span>
            </div>
            <div className="text-xs text-gray-400">Participants</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-white">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">{formatTimeRemaining(draw.drawingTimestamp)}</span>
            </div>
            <div className="text-xs text-gray-400">Remaining</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Progress</span>
            <span className="text-white">{draw.soldTickets}/{draw.totalTickets} tickets</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          {draw.status === 'active' || draw.status === 'ending_soon' ? (
            <Button
              onClick={handleBuyTicket}
              loading={buying}
              className="flex-1"
              disabled={draw.soldTickets >= draw.totalTickets}
            >
              {paid ? 'Ticket Purchased!' : `Buy Ticket (${draw.ticketPrice} ETH)`}
            </Button>
          ) : (
            <Button variant="ghost" className="flex-1" disabled>
              <Trophy className="w-4 h-4 mr-2" />
              Draw Completed
            </Button>
          )}
          
          <Button variant="outline" size="md">
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>

        {/* Winner Display for Completed Draws */}
        {draw.status === 'completed' && draw.winnerAddresses && (
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Winners:</h4>
            <div className="space-y-1">
              {draw.winnerAddresses.map((winner, index) => (
                <div key={index} className="text-sm text-blue-400 font-mono">
                  {winner}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default DrawCard;