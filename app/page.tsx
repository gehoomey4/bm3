'use client';

import { TransactionButton, SafeArea } from '@coinbase/onchainkit';
import { useState } from 'react';
import { parseEther } from 'viem';

// IMPORTANT: Replace this with the actual address of your deployed BMContract
const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';
const CONTRACT_ABI = [
  {
    type: 'function',
    name: 'sendBM',
    stateMutability: 'payable',
    inputs: [],
    outputs: [],
  },
] as const;

export default function Page() {
  const [amount, setAmount] = useState('0.00001');

  return (
    <SafeArea>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: '2rem',
        }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>BM</h1>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            padding: '0.75rem',
            fontSize: '1rem',
            borderRadius: '8px',
            border: '1px solid #333',
            backgroundColor: '#2a2a2a',
            color: '#fff',
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}
        />
        <TransactionButton
          address={CONTRACT_ADDRESS}
          abi={CONTRACT_ABI}
          functionName="sendBM"
          params={{ value: parseEther(amount) }}
          onTransactionConfirmed={(txHash) => {
            console.log('Transaction Confirmed:', txHash);
          }}
          onError={(error) => {
            // Per README, use error.message, not error.shortMessage
            console.error('Transaction Error:', error.message);
          }}
        >
          Send BM
        </TransactionButton>
      </div>
    </SafeArea>
  );
}
