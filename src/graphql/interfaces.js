// Projet en JavaScript : les interfaces sont décrites en JSDoc
// (la syntaxe "export interface" est réservée à TypeScript).

/** @typedef {{id: string, solde: number, dateCreation: string, type: string}} Compte */
/** @typedef {{id: string, type: string, montant: number, date: string, compte: Compte}} Transaction */
/** @typedef {{count: number, sum: number, average: number}} SoldeStats */
/** @typedef {{count: number, sumDepots: number, sumRetraits: number}} TransactionStats */
/** @typedef {{solde: number, type: string}} CompteRequest */
/** @typedef {{type: string, montant: number, compteId: string}} TransactionRequest */
export {};
