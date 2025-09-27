import React, { useState } from 'react';
import { TrendingUp, Plus, Minus, DollarSign } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { useInsurance } from '../contexts/InsuranceContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const StakingProgress = ({ variant = 'default' }) => {
  const { stakingPool, stakeTokens } = useInsurance();
  const { createSession } = usePaymentContext();
  const [stakeAmount, setStakeAmount] = useState('');
  const [staking, setStaking] = useState(false);
  const [paid, setPaid] = useState(false);

  const handleStake = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) return;
    
    try {
      setStaking(true);
      await createSession();
      setPaid(true);
      stakeTokens(parseFloat(stakeAmount));
      setStakeAmount('');
    } catch (error) {
      console.error('Failed to stake:', error);
    } finally {
      setStaking(false);
    }
  };

  const utilizationRate = ((stakingPool.totalStaked - stakingPool.availableForPayout) / stakingPool.totalStaked) * 100;

  return (
    <Card className="space-y-6">
      {/* Pool Overview */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Staking Pool</h3>
            <p className="text-gray-400">Earn rewards by providing insurance coverage</p>
          </div>
        </div>

        {/* Pool Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">{stakingPool.totalStaked} ETH</div>
            <div className="text-sm text-gray-400">Total Staked</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-green-400">{stakingPool.rewardRate}%</div>
            <div className="text-sm text-gray-400">APY</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-purple-400">{utilizationRate.toFixed(1)}%</div>
            <div className="text-sm text-gray-400">Utilization</div>
          </div>
        </div>
      </div>

      {/* Pool Utilization */}
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Pool Utilization</span>
          <span className="text-white">{stakingPool.totalStaked - stakingPool.availableForPayout} / {stakingPool.totalStaked} ETH</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${utilizationRate}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500">
          Higher utilization = higher rewards for stakers
        </div>
      </div>

      {/* User Position */}
      {stakingPool.userStake > 0 && (
        <div className="border-t border-white/10 pt-4 space-y-3">
          <h4 className="text-lg font-semibold text-white">Your Position</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-500/10 rounded-lg">
              <div className="text-lg font-bold text-blue-400">{stakingPool.userStake} ETH</div>
              <div className="text-xs text-gray-400">Staked</div>
            </div>
            <div className="text-center p-3 bg-green-500/10 rounded-lg">
              <div className="text-lg font-bold text-green-400">{stakingPool.userRewards} ETH</div>
              <div className="text-xs text-gray-400">Rewards</div>
            </div>
          </div>
        </div>
      )}

      {/* Staking Interface */}
      <div className="border-t border-white/10 pt-4 space-y-4">
        <h4 className="text-lg font-semibold text-white">Stake Tokens</h4>
        
        <div className="space-y-3">
          <div className="relative">
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="Amount to stake"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="absolute right-3 top-3 text-gray-400 text-sm">ETH</div>
          </div>
          
          <div className="flex space-x-2">
            <Button
              onClick={() => setStakeAmount('1')}
              variant="ghost"
              size="sm"
              className="flex-1"
            >
              1 ETH
            </Button>
            <Button
              onClick={() => setStakeAmount('5')}
              variant="ghost"
              size="sm"
              className="flex-1"
            >
              5 ETH
            </Button>
            <Button
              onClick={() => setStakeAmount('10')}
              variant="ghost"
              size="sm"
              className="flex-1"
            >
              10 ETH
            </Button>
          </div>
        </div>

        <Button
          onClick={handleStake}
          loading={staking}
          disabled={!stakeAmount || parseFloat(stakeAmount) <= 0}
          className="w-full"
        >
          {paid ? 'Staked Successfully!' : 'Stake Tokens'}
        </Button>
      </div>
    </Card>
  );
};

export default StakingProgress;