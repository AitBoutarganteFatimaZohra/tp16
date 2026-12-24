import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES, GET_COMPTE_BY_ID, GET_COMPTE_BY_TYPE, GET_TOTAL_SOLDE } from '../graphql/queries';
import { euro, jour } from '../format';

const CompteList = () => {
  const [type, setType] = useState('');
  const [id, setId] = useState(null);
  const liste = useQuery(type ? GET_COMPTE_BY_TYPE : GET_ALL_COMPTES, {
    variables: type ? { type } : {},
  });
  const stats = useQuery(GET_TOTAL_SOLDE);
  const detail = useQuery(GET_COMPTE_BY_ID, { variables: { id }, skip: !id });

  const comptes = (type ? liste.data?.findCompteByType : liste.data?.allComptes) ?? [];
  const total = stats.data?.totalSolde;
  const c = detail.data?.compteById;

  return (
    <section className="card">
      <h2 className="titre">Comptes</h2>
      {total && (
        <p className="mb-3 text-slate-600">
          {total.count} compte(s), total {euro(total.sum)}, moyenne {euro(total.average)}
        </p>
      )}
      <select className="field mb-3" aria-label="Filtrer par type" value={type}
        onChange={(e) => setType(e.target.value)}>
        <option value="">Tous les types</option>
        <option value="COURANT">Courant</option>
        <option value="EPARGNE">Épargne</option>
      </select>

      {liste.loading && <p>Chargement...</p>}
      {liste.error && <p className="erreur">Erreur : {liste.error.message}</p>}
      {!liste.loading && !liste.error && comptes.length === 0 && <p>Aucun compte. Créez-en un.</p>}

      <ul className="divide-y">
        {comptes.map((compte) => (
          <li key={compte.id} className="py-2 flex justify-between items-center gap-2">
            <span>N° {compte.id}, {compte.type}, {jour(compte.dateCreation)}</span>
            <span className="font-semibold tabular-nums">{euro(compte.solde)}</span>
            <button className="text-teal-700 underline" onClick={() => setId(compte.id)}>Détails</button>
          </li>
        ))}
      </ul>

      {id && (
        <div className="mt-3 p-3 bg-teal-50 rounded">
          {detail.loading && <p>Chargement...</p>}
          {detail.error && <p className="erreur">Erreur : {detail.error.message}</p>}
          {c && <p>Compte {c.id} : {c.type}, solde {euro(c.solde)}, créé le {jour(c.dateCreation)}</p>}
          <button className="underline text-sm" onClick={() => setId(null)}>Fermer</button>
        </div>
      )}
    </section>
  );
};

export default CompteList;
