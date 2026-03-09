export const formatMontant = (montant: number): string =>
  new Intl.NumberFormat('fr-FR').format(montant) + ' Ar';

export const formatDate = (isoDate: string): string =>
  new Date(isoDate).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

export const formatDateCourte = (isoDate: string): string =>
  new Date(isoDate).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'short',
  });

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);