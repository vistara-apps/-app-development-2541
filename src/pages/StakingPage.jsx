import React from 'react';
import { TrendingUp, DollarSign, Shield, Award } from 'lucide-react';
import StakingProgress from '../components/StakingProgress';
import Card from '../components/Card';
import { useInsurance } from '../contexts/InsuranceContext';

const StakingPage = () => {
  const { stakingPool } = useInsurance();

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Rewards',
      description: 'Get paid for providing insurance coverage to the platform',
      value: `${stakingPool.rewardRate}% APY`,
    },
    {
      icon: Shield,
      title: 'Secure the Platform',
      description: 'Your stake backs insurance payouts and platform security',
      value: 'Decentralized',
    },
    {
      icon: TrendingUp,
      title: 'Compound Growth',
      description: 'Rewards are automatically reinvested to maximize returns',
      value: 'Auto-compound',
    },
    {
      icon: Award,
      title: 'Platform Governance',
      description: 'Participate in key decisions about the platform future',
      value: 'Voting Power',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-white">Staking Pool</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Stake your tokens to provide insurance coverage and earn attractive yields. 
          Help secure the platform while generating passive income.
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {benefits.map((benefit, index) => (
          <Card key={index} className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <benefit.icon className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{benefit.description}</p>
              <div className="text-blue-400 font-semibold">{benefit.value}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Staking Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <StakingProgress />
        </div>

        <div className="space-y-6">
          {/* Pool Statistics */}
          <Card>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Pool Statistics</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Total Value Locked</span>
                  <span className="text-white font-semibold">{stakingPool.totalStaked} ETH</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Available for Payouts</span>
                  <span className="text-green-400 font-semibold">{stakingPool.availableForPayout} ETH</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Current APY</span>
                  <span className="text-blue-400 font-semibold">{stakingPool.rewardRate}%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Number of Stakers</span>
                  <span className="text-white font-semibold">247</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Insurance Claims Paid</span>
                  <span className="text-purple-400 font-semibold">12.5 ETH</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Risk Information */}
          <Card className="bg-yellow-500/5 border-yellow-500/20">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-yellow-400" />
                <h3 className="text-lg font-semibold text-white">Risk Information</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-white font-medium mb-1">Slashing Risk</div>
                  <div className="text-gray-400">
                    Your stake may be partially used for insurance payouts during extreme events
                  </div>
                </div>
                
                <div>
                  <div className="text-white font-medium mb-1">Smart Contract Risk</div>
                  <div className="text-gray-400">
                    While audited, smart contracts may contain undiscovered vulnerabilities
                  </div>
                </div>
                
                <div>
                  <div className="text-white font-medium mb-1">Liquidity Risk</div>
                  <div className="text-gray-400">
                    Unstaking may be subject to waiting periods during high claim activity
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Historical Performance */}
          <Card>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Recent Activity</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Last 24h rewards</span>
                  <span className="text-green-400">+0.15 ETH</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Claims processed</span>
                  <span className="text-blue-400">3 claims</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">New stakers</span>
                  <span className="text-purple-400">+12 users</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Pool utilization</span>
                  <span className="text-white">78%</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* How Staking Works */}
      <Card className="space-y-6">
        <h3 className="text-xl font-bold text-white">How Staking Works</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">1</span>
            </div>
            <h4 className="font-semibold text-white">Stake Tokens</h4>
            <p className="text-gray-400 text-sm">
              Deposit ETH into the staking pool
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">2</span>
            </div>
            <h4 className="font-semibold text-white">Provide Coverage</h4>
            <p className="text-gray-400 text-sm">
              Your stake backs insurance policies
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">3</span>
            </div>
            <h4 className="font-semibold text-white">Earn Rewards</h4>
            <p className="text-gray-400 text-sm">
              Receive premiums and platform fees
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">4</span>
            </div>
            <h4 className="font-semibold text-white">Compound Growth</h4>
            <p className="text-gray-400 text-sm">
              Rewards auto-compound for maximum yield
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StakingPage;