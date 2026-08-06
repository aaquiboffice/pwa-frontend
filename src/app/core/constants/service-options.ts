export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

export const SERVICE_OPTIONS: readonly SelectOption[] = [
  { value: 'ration-card', label: 'New Ration Card' },
  { value: 'election-card', label: 'Election Card' },
  { value: 'abha-card', label: 'Abha Card' },
  { value: 'ayushman-card', label: 'Ayushman Card' },
  { value: 'domicile', label: 'Domicile' },
  { value: 'income', label: 'Income Certificate' },
  { value: 'residence', label: 'Residence Certificate' },
  { value: 'caste', label: 'Caste Certificate' }
];

export const RATION_ACTION_OPTIONS: readonly SelectOption[] = [
  { value: 'new', label: 'I - New' },
  { value: 'add', label: 'II - Name Add' },
  { value: 'delete', label: 'III - Name Delete' },
  { value: 'online', label: 'IV - Online' },
  { value: 'renew', label: 'V - Renew' }
];
