import React, { createContext, useContext, useReducer } from 'react';

const InsuranceContext = createContext();

const initialState = {
  policies: [
    {
      policyId: '1',
      type: 'Parametric',
      title: 'Event Cancellation Coverage',
      coveredEvent: 'Conference 2024',
      triggerCondition: 'Event cancelled due to weather',
      payoutAmount: 2.0,
      premium: 0.1,
      coverage: 95,
      underwriters: 12,
      status: 'active',
      creationTimestamp: Date.now() - 86400000,
    },
    {
      policyId: '2',
      type: 'DrawIntegrity',
      title: 'Draw Failure Protection',
      coveredEvent: 'ETH Jackpot Draw',
      triggerCondition: 'Draw mechanism failure',
      payoutAmount: 5.0,
      premium: 0.2,
      coverage: 80,
      underwriters: 8,
      status: 'active',
      creationTimestamp: Date.now() - 172800000,
    },
  ],
  stakingPool: {
    totalStaked: 150.5,
    availableForPayout: 120.0,
    rewardRate: 8.5,
    userStake: 25.0,
    userRewards: 2.1,
  },
};

function insuranceReducer(state, action) {
  switch (action.type) {
    case 'CREATE_POLICY':
      return {
        ...state,
        policies: [...state.policies, action.payload],
      };
    case 'STAKE_TOKENS':
      return {
        ...state,
        stakingPool: {
          ...state.stakingPool,
          totalStaked: state.stakingPool.totalStaked + action.payload.amount,
          userStake: state.stakingPool.userStake + action.payload.amount,
        },
      };
    case 'CLAIM_INSURANCE':
      return {
        ...state,
        policies: state.policies.map(policy =>
          policy.policyId === action.payload.policyId
            ? { ...policy, status: 'claimed' }
            : policy
        ),
      };
    default:
      return state;
  }
}

export const InsuranceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(insuranceReducer, initialState);

  const createPolicy = (policyData) => {
    const newPolicy = {
      ...policyData,
      policyId: Date.now().toString(),
      creationTimestamp: Date.now(),
      status: 'active',
    };
    dispatch({ type: 'CREATE_POLICY', payload: newPolicy });
  };

  const stakeTokens = (amount) => {
    dispatch({ type: 'STAKE_TOKENS', payload: { amount } });
  };

  const claimInsurance = (policyId) => {
    dispatch({ type: 'CLAIM_INSURANCE', payload: { policyId } });
  };

  return (
    <InsuranceContext.Provider value={{
      ...state,
      createPolicy,
      stakeTokens,
      claimInsurance,
    }}>
      {children}
    </InsuranceContext.Provider>
  );
};

export const useInsurance = () => {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error('useInsurance must be used within an InsuranceProvider');
  }
  return context;
};