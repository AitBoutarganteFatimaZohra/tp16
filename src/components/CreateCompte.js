import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { TypeCompte } from '../graphql/types';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState(TypeCompte.COURANT);
  const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
    refetchQueries: ['GetAllComptes', 'GetTotalSolde', 'GetCompteByType'],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveCompte({ variables: { compte: { solde: parseFloat(solde), type } } });
      setSolde('');
      setType(TypeCompte.COURANT);
    } catch (err) {
      console.error('Erreur lors de la création du compte :', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h2 className="titre">Nouveau compte</h2>
      <label className="block">Solde initial (€)
        <input className="field" type="number" min="0" step="0.01" required
          value={solde} onChange={(e) => setSolde(e.target.value)} />
      </label>
      <label className="block">Type
        <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </label>
      <button className="btn" disabled={loading}>Créer le compte</button>
      {error && <p className="erreur">Erreur : {error.message}</p>}
    </form>
  );
};

export default CreateCompte;
