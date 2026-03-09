export type RootStackParamList = {
  Splash:   undefined;
  Auth:     undefined;
  Main:     undefined;
  APropos:  undefined;
};

export type AuthStackParamList = {
  Login:    undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home:       undefined;
  YMS:        undefined;
  Dons:       undefined;
  Communaute: undefined;
  Profil:     undefined;
};

export type YmsStackParamList = {
  YmsDashboard: undefined;
  Cours:        { moduleId: number };
  Examen:       { moduleId: number; estRepechage?: boolean };
  Resultat:     { moduleId: number; note: number; estRepechage: boolean };
};

export type DonsStackParamList = {
  DonsListe:  undefined;
  Soumission: undefined;
  ConfigDon:  undefined;
};