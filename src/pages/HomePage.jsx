import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, TrendingUp, Plus, ArrowRight, Star } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import DrawCard from '../components/DrawCard';
import { useDraws } from '../contexts/DrawContext';
import { useInsurance } from '../contexts/InsuranceContext';

const HomePage = () => {
  const { draws } = useDraws();
  const { stakingPool } = useInsurance();
  
  const activeDraws = draws.filter(draw => draw.status === 'active' || draw.status === 'ending_soon').slice(0, 2);
  const featuredStats = [
    { label: 'Total Prize Pool', value: `${draws.reduce((sum, draw) => sum + draw.prizePool, 0)} ETH`, icon: Zap },
    { label: 'Active Draws', value: draws.filter(d => d.status === 'active').length, icon: Star },
    { label: 'Staking APY', value: `${stakingPool.rewardRate}%`, icon: TrendingUp },
    { label: 'Insurance Coverage', value: '95%', icon: Shield },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Secure, Transparent Draws
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Participate in provably fair draws with decentralized insurance protection. 
            Every draw is auditable, every payout is guaranteed.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/draws">
            <Button size="lg" className="w-full sm:w-auto">
              <Zap className="w-5 h-5 mr-2" />
              Browse Draws
            </Button>
          </Link>
          <Link to="/create-draw">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Plus className="w-5 h-5 mr-2" />
              Create Draw
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {featuredStats.map((stat, index) => (
          <Card key={index} className="text-center space-y-2">
            <div className="flex justify-center">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <stat.icon className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Featured Draws */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Featured Draws</h2>
          <Link to="/draws">
            <Button variant="ghost">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeDraws.map(draw => (
            <DrawCard key={draw.drawId} draw={draw} />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Zap className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">Provably Fair</h3>
          <p className="text-gray-400">
            Every draw uses cryptographic proofs to ensure complete fairness and transparency.
          </p>
          <Link to="/draws">
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Link>
        </Card>

        <Card className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">Insured Protection</h3>
          <p className="text-gray-400">
            Parametric insurance protects against external events and draw failures.
          </p>
          <Link to="/insurance">
            <Button variant="outline" size="sm">
              Get Coverage
            </Button>
          </Link>
        </Card>

        <Card className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">Earn Rewards</h3>
          <p className="text-gray-400">
            Stake tokens to provide insurance coverage and earn attractive yields.
          </p>
          <Link to="/staking">
            <Button variant="outline" size="sm">
              Start Earning
            </Button>
          </Link>
        </Card>
      </div>

      {/* Call to Action */}
      <Card className="text-center space-y-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-white">Ready to Get Started?</h3>
          <p className="text-gray-300">
            Join thousands of users who trust FairStake for secure, transparent draws.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/create-draw">
            <Button size="lg" className="w-full sm:w-auto">
              Create Your First Draw
            </Button>
          </Link>
          <Link to="/staking">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Start Staking
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default HomePage;