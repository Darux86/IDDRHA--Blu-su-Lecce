// Salvataggio locale della partita, senza server.
IDDRHA.Salvataggi={
 bonusSessione:false,
 bonusSbloccato(){try{return this.bonusSessione||localStorage.getItem('iddrha_bonus_sbloccato_v1')==='1';}catch(e){return this.bonusSessione;}},
 sbloccaBonus(){this.bonusSessione=true;try{localStorage.setItem('iddrha_bonus_sbloccato_v1','1');}catch(e){}},
 chiave:'iddrha_partita_v2',
 esiste(){return !!this.carica();},
 carica(){try{const d=JSON.parse(localStorage.getItem(this.chiave));if(d&&d.v===2&&Number.isInteger(d.niv)&&d.niv>=1&&d.niv<=5&&Array.isArray(d.spots)&&Array.isArray(d.pl))return d;const n=parseInt(localStorage.getItem('iddrha_livello'),10);return n>=1&&n<=5?n:null;}catch(e){return null;}},
 salva(d){try{localStorage.setItem(this.chiave,JSON.stringify(d));localStorage.removeItem('iddrha_livello');return true;}catch(e){return false;}},
 cancella(){try{localStorage.removeItem(this.chiave);localStorage.removeItem('iddrha_livello');}catch(e){}}
};
