import React, { useState } from 'react';
import { Shield, TrendingUp, Users, AlertCircle } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { useInsurance } from '../contexts/InsuranceContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const InsuranceOfferCard = ({ policy, variant = 'parametric' }) => {
  const { claimInsurance } = useInsurance();
  const { createSession } = usePaymentContext();
  const [paid, setPaid] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const getTypeColor = (type) => {
    switch (type) {
      case 'Parametric': return 'text-green-400 bg-green-400/10';
      case 'DrawIntegrity': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Parametric': return AlertCircle;
      case 'DrawIntegrity': return Shield;
      default: return Shield;
    }
  };

  const handlePurchasePolicy = async () => {
    try {
      setClaiming(true);
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Failed to purchase policy:', error);
    } finally {
      setClaiming(false);
    }
  };

  const TypeIcon = getTypeIcon(policy.type);

  return (
    <Card className="holographic-border group hover:shadow-glow transition-all duration-300">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${getTypeColor(policy.type)}`}>
              <TypeIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{policy.title}</h3>
              <p className="text-gray-400 text-sm">{policy.coveredEvent}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(policy.type)}`}>
            {policy.type}
          </span>
        </div>

        {/* Coverage Details */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Trigger Condition:</span>
            <span className="text-white text-sm">{policy.triggerCondition}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-white/5 rounded-lg">
              <div className="text-xl font-bold text-blue-400">{policy.payoutAmount} ETH</div>
              <div className="text-xs text-gray-400">Max Payout</div>
            </div>
            <div className="text-center p-3 bg-white/5 rounded-lg">
              <div className="text-lg font-semibold text-white">{policy.premium} ETH</div>
              <div className="text-xs text-gray-400">Premium</div>
            </div>
          </div>
        </div>

        {/* Coverage Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Coverage Filled</span>
            <span className="text-white">{policy.coverage}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${policy.coverage}%` }}
            ></div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-1 text-gray-400">
            <Users className="w-4 h-4" />
            <span>{policy.underwriters} underwriters</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-400">
            <TrendingUp className="w-4 h-4" />
            <span>APY varies</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          {policy.status === 'active' ? (
            <Button
              onClick={handlePurchasePolicy}
              loading={claiming}
              className="flex-1"
              variant="secondary"
            >
              {paid ? 'Policy Purchased!' : `Buy Coverage (${policy.premium} ETH)`}
            </Button>
          ) : (
            <Button variant="ghost" className="flex-1" disabled>
              Policy Claimed
            </Button>
          )}
          
          <Button variant="outline" size="md">
            Details
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default InsuranceOfferCard;