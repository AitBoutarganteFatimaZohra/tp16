import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';
import { TypeTransaction } from '../graphql/types';
import { euro } from '../format';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [type, setType] = useState(TypeTransaction.DEPOT);
  const [montant, setMontant] = useState('');
  const comptes = useQuery(GET_ALL_COMPTES);
  const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: ['GetAllComptes', 'GetTotalSolde', 'GetCompteByType', 'GetCompteById',
      'GetAllTransactions', 'GetCompteTransactions', 'GetTransactionStats'],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction({
        variables: { transactionRequest: { compteId, type, montant: parseFloat(montant) } },
      });
      setMontant('');
    } catch (err) {
      console.error('Erreur lors de la transaction :', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h2 className="titre">Nouvelle transaction</h2>
      <label className="block">Compte
        <select className="field" required value={compteId} onChange={(e) => setCompteId(e.target.value)}>
          <option value="">Choisir un compte</option>
          {comptes.data?.allComptes.map((c) => (
            <option key={c.id} value={c.id}>N° {c.id} ({c.type}, {euro(c.solde)})</option>
          ))}
        </select>
      </label>
      <label className="block">Type
        <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </label>
      <label className="block">Montant (€)
        <input className="field" type="number" min="0.01" step="0.01" required
          value={montant} onChange={(e) => setMontant(e.target.value)} />
      </label>
      <button className="btn" disabled={loading}>Ajouter la transaction</button>
      {comptes.error && <p className="erreur">Erreur : {comptes.error.message}</p>}
      {error && <p className="erreur">Erreur : {error.message}</p>}
    </form>
  );
};

export default TransactionForm;
