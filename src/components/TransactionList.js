import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS, GET_COMPTE_TRANSACTIONS, GET_TRANSACTION_STATS } from '../graphql/queries';
import { euro, jour } from '../format';

const TransactionList = () => {
  const [id, setId] = useState('');
  const comptes = useQuery(GET_ALL_COMPTES);
  const { loading, error, data } = useQuery(id ? GET_COMPTE_TRANSACTIONS : GET_ALL_TRANSACTIONS, {
    variables: id ? { id } : {},
  });
  const stats = useQuery(GET_TRANSACTION_STATS).data?.transactionStats;
  const transactions = (id ? data?.compteTransactions : data?.allTransactions) ?? [];

  return (
    <section className="card">
      <h2 className="titre">Historique</h2>
      {stats && (
        <p className="mb-3 text-slate-600">
          {stats.count} opération(s), dépôts {euro(stats.sumDepots)}, retraits {euro(stats.sumRetraits)}
        </p>
      )}
      <select className="field mb-3" aria-label="Filtrer par compte" value={id}
        onChange={(e) => setId(e.target.value)}>
        <option value="">Tous les comptes</option>
        {comptes.data?.allComptes.map((c) => <option key={c.id} value={c.id}>Compte {c.id}</option>)}
      </select>

      {loading && <p>Chargement...</p>}
      {error && <p className="erreur">Erreur : {error.message}</p>}
      {!loading && !error && transactions.length === 0 && <p>Aucune transaction.</p>}

      <ul className="divide-y">
        {transactions.map((t) => (
          <li key={t.id} className="py-2 flex justify-between">
            <span>{jour(t.date)}, compte {t.compte?.id}, {t.type === 'DEPOT' ? 'Dépôt' : 'Retrait'}</span>
            <span className={`font-semibold ${t.type === 'DEPOT' ? 'text-green-700' : 'text-red-700'}`}>
              {t.type === 'DEPOT' ? '+' : '-'}{euro(t.montant)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TransactionList;
