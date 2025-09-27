import React, { useState } from 'react';
import { Shield, Plus, Filter, AlertCircle } from 'lucide-react';
import InsuranceOfferCard from '../components/InsuranceOfferCard';
import Button from '../components/Button';
import Card from '../components/Card';
import { useInsurance } from '../contexts/InsuranceContext';

const InsurancePage = () => {
  const { policies } = useInsurance();
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredPolicies = policies.filter(policy => 
    typeFilter === 'all' || policy.type === typeFilter
  );

  const policyTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'Parametric', label: 'Parametric Insurance' },
    { value: 'DrawIntegrity', label: 'Draw Integrity' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Insurance Coverage</h1>
          <p className="text-gray-400">Protect your investments with decentralized insurance</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Policy
        </Button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <AlertCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Parametric Insurance</h3>
              <p className="text-gray-400 text-sm">Protection against external events</p>
            </div>
          </div>
          <p className="text-gray-300 text-sm">
            Get coverage for external events like weather disruptions, conference cancellations, 
            or other predefined conditions. Payouts are automatically triggered when oracle data 
            confirms the event occurred.
          </p>
          <div className="flex space-x-4 text-sm">
            <div>
              <span className="text-gray-400">Coverage: </span>
              <span className="text-green-400">Instant payouts</span>
            </div>
            <div>
              <span className="text-gray-400">Triggers: </span>
              <span className="text-white">Oracle verified</span>
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Draw Integrity Insurance</h3>
              <p className="text-gray-400 text-sm">Protection against draw failures</p>
            </div>
          </div>
          <p className="text-gray-300 text-sm">
            Insure against technical failures, smart contract bugs, or compromised randomness 
            in draw mechanisms. If a draw is proven unfair or fails to execute, you get compensated.
          </p>
          <div className="flex space-x-4 text-sm">
            <div>
              <span className="text-gray-400">Coverage: </span>
              <span className="text-blue-400">Technical failures</span>
            </div>
            <div>
              <span className="text-gray-400">Proof: </span>
              <span className="text-white">Cryptographic</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {policyTypes.map(type => (
                <option key={type.value} value={type.value} className="bg-gray-800">
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="text-sm text-gray-400">
            {filteredPolicies.length} policies available
          </div>
        </div>
      </div>

      {/* Insurance Policies */}
      {filteredPolicies.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPolicies.map(policy => (
            <InsuranceOfferCard 
              key={policy.policyId} 
              policy={policy} 
              variant={policy.type.toLowerCase()}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="space-y-4">
            <Shield className="w-16 h-16 text-gray-400 mx-auto" />
            <h3 className="text-xl font-semibold text-white">No policies found</h3>
            <p className="text-gray-400">
              Try adjusting your filters or check back later for new policies.
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create a policy
            </Button>
          </div>
        </div>
      )}

      {/* How It Works */}
      <Card className="space-y-6">
        <h3 className="text-xl font-bold text-white">How Insurance Works</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">1</span>
            </div>
            <h4 className="font-semibold text-white">Purchase Coverage</h4>
            <p className="text-gray-400 text-sm">
              Pay a small premium to get protected against specific risks
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">2</span>
            </div>
            <h4 className="font-semibold text-white">Automatic Monitoring</h4>
            <p className="text-gray-400 text-sm">
              Oracles continuously monitor for trigger conditions
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-blue-400 font-bold">3</span>
            </div>
            <h4 className="font-semibold text-white">Instant Payout</h4>
            <p className="text-gray-400 text-sm">
              Receive compensation automatically when conditions are met
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InsurancePage;