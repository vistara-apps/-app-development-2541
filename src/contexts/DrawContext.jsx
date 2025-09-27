import React, { createContext, useContext, useReducer } from 'react';

const DrawContext = createContext();

const initialState = {
  draws: [
    {
      drawId: '1',
      title: 'NFT Collection Giveaway',
      prizePool: 5.5,
      ticketPrice: 0.1,
      totalTickets: 100,
      soldTickets: 67,
      creatorAddress: '0x123...abc',
      creationTimestamp: Date.now() - 86400000,
      drawingTimestamp: Date.now() + 86400000,
      status: 'active',
      description: 'Win exclusive NFTs from top artists',
      category: 'NFT',
      commitmentHash: '0xabc123...',
      participants: 45,
    },
    {
      drawId: '2',
      title: 'ETH Jackpot Draw',
      prizePool: 12.0,
      ticketPrice: 0.25,
      totalTickets: 80,
      soldTickets: 80,
      creatorAddress: '0x456...def',
      creationTimestamp: Date.now() - 172800000,
      drawingTimestamp: Date.now() + 3600000,
      status: 'ending_soon',
      description: 'Last chance to win big!',
      category: 'Crypto',
      commitmentHash: '0xdef456...',
      participants: 62,
    },
    {
      drawId: '3',
      title: 'Gaming Tournament Prize',
      prizePool: 8.0,
      ticketPrice: 0.2,
      totalTickets: 50,
      soldTickets: 50,
      creatorAddress: '0x789...ghi',
      creationTimestamp: Date.now() - 259200000,
      drawingTimestamp: Date.now() - 3600000,
      status: 'completed',
      description: 'Gaming gear and prizes',
      category: 'Gaming',
      commitmentHash: '0xghi789...',
      winnerAddresses: ['0xwinner1...', '0xwinner2...'],
      participants: 38,
    },
  ],
  userTickets: [
    { ticketId: '1', drawId: '1', purchaseTimestamp: Date.now() - 43200000 },
    { ticketId: '2', drawId: '2', purchaseTimestamp: Date.now() - 21600000 },
  ],
};

function drawReducer(state, action) {
  switch (action.type) {
    case 'CREATE_DRAW':
      return {
        ...state,
        draws: [...state.draws, action.payload],
      };
    case 'BUY_TICKET':
      return {
        ...state,
        draws: state.draws.map(draw =>
          draw.drawId === action.payload.drawId
            ? { ...draw, soldTickets: draw.soldTickets + 1, participants: draw.participants + 1 }
            : draw
        ),
        userTickets: [...state.userTickets, action.payload.ticket],
      };
    case 'COMPLETE_DRAW':
      return {
        ...state,
        draws: state.draws.map(draw =>
          draw.drawId === action.payload.drawId
            ? { ...draw, status: 'completed', winnerAddresses: action.payload.winners }
            : draw
        ),
      };
    default:
      return state;
  }
}

export const DrawProvider = ({ children }) => {
  const [state, dispatch] = useReducer(drawReducer, initialState);

  const createDraw = (drawData) => {
    const newDraw = {
      ...drawData,
      drawId: Date.now().toString(),
      creationTimestamp: Date.now(),
      status: 'active',
      soldTickets: 0,
      participants: 0,
      commitmentHash: `0x${Math.random().toString(36).substr(2, 64)}`,
    };
    dispatch({ type: 'CREATE_DRAW', payload: newDraw });
  };

  const buyTicket = (drawId) => {
    const ticket = {
      ticketId: Date.now().toString(),
      drawId,
      purchaseTimestamp: Date.now(),
    };
    dispatch({ type: 'BUY_TICKET', payload: { drawId, ticket } });
  };

  const completeDraw = (drawId, winners) => {
    dispatch({ type: 'COMPLETE_DRAW', payload: { drawId, winners } });
  };

  return (
    <DrawContext.Provider value={{
      ...state,
      createDraw,
      buyTicket,
      completeDraw,
    }}>
      {children}
    </DrawContext.Provider>
  );
};

export const useDraws = () => {
  const context = useContext(DrawContext);
  if (!context) {
    throw new Error('useDraws must be used within a DrawProvider');
  }
  return context;
};