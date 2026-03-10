import type { Actualite } from '../types';
import type { Module }    from '../types';
import type { Don }       from '../types';

export const MOCK_ACTUALITES: Actualite[] = [
  {
    id: '1',
    titre: 'Retraite spirituelle annuelle 2025',
    contenu: 'La retraite annuelle de Family in Christ aura lieu du 15 au 17 août 2025 à Antsirabe. Inscriptions ouvertes !',
    date: '2025-06-01T08:00:00Z',
    emoji: '⛺',
    color: '#EBF5FB',
    dateColor: '#2980B9',
    image: 'https://picsum.photos/seed/retreat/600/300',
  },
  {
    id: '2',
    titre: 'Nouveaux modules YMS disponibles',
    contenu: "Les modules de la Section B sont maintenant disponibles pour tous les membres actifs.",
    date: '2025-05-20T10:00:00Z',
    emoji: '📚',
    color: '#E8F8EE',
    dateColor: '#27AE60',
    image: 'https://picsum.photos/seed/study/600/300',
  },
  {
    id: '3',
    titre: 'Culte spécial de Pentecôte',
    contenu: 'Rejoignez-nous pour un culte spécial ce dimanche à 9h. Tous les membres et visiteurs sont les bienvenus.',
    date: '2025-05-15T07:00:00Z',
    emoji: '🕊️',
    color: '#FDF3E3',
    dateColor: '#F39C12',
    image: 'https://picsum.photos/seed/church/600/300',
  },
];

export const MOCK_MODULES: Module[] = [
  // Section A
  { id: 1,  titre: "Introduction à la foi chrétienne", section: 'A', ordre: 1, statut: 'termine',    tentatives: 1, note: 85 },
  { id: 2,  titre: "La prière et la méditation",       section: 'A', ordre: 2, statut: 'termine',    tentatives: 1, note: 90 },
  { id: 3,  titre: "La Parole de Dieu",                section: 'A', ordre: 3, statut: 'termine',    tentatives: 2, note: 72 },
  { id: 4,  titre: "Le Saint-Esprit",                  section: 'A', ordre: 4, statut: 'en_cours',   tentatives: 0 },
  { id: 5,  titre: "L'Église et la communion",         section: 'A', ordre: 5, statut: 'verrouille', tentatives: 0 },
  { id: 6,  titre: "La sanctification",                section: 'A', ordre: 6, statut: 'verrouille', tentatives: 0 },
  // Section B
  { id: 7,  titre: "Le discipulat",                    section: 'B', ordre: 1, statut: 'verrouille', tentatives: 0 },
  { id: 8,  titre: "Mentorship et croissance",         section: 'B', ordre: 2, statut: 'verrouille', tentatives: 0 },
  { id: 9,  titre: "Le leadership chrétien",           section: 'B', ordre: 3, statut: 'verrouille', tentatives: 0 },
  { id: 10, titre: "L'évangélisation",                 section: 'B', ordre: 4, statut: 'verrouille', tentatives: 0 },
  { id: 11, titre: "La mission locale",                section: 'B', ordre: 5, statut: 'verrouille', tentatives: 0 },
  { id: 12, titre: "Stratégies missionnaires",         section: 'B', ordre: 6, statut: 'verrouille', tentatives: 0 },
  // Section C
  { id: 13, titre: "Planter une église",               section: 'C', ordre: 1, statut: 'verrouille', tentatives: 0 },
  { id: 14, titre: "Administration et gestion",        section: 'C', ordre: 2, statut: 'verrouille', tentatives: 0 },
  { id: 15, titre: "Communication et prédication",     section: 'C', ordre: 3, statut: 'verrouille', tentatives: 0 },
  { id: 16, titre: "Accompagnement pastoral",          section: 'C', ordre: 4, statut: 'verrouille', tentatives: 0 },
  { id: 17, titre: "Projets sociaux chrétiens",        section: 'C', ordre: 5, statut: 'verrouille', tentatives: 0 },
  { id: 18, titre: "Sortie de promotion",              section: 'C', ordre: 6, statut: 'verrouille', tentatives: 0 },
];

export const MOCK_QUIZ = [
  { id: 1, titre: "Les livres de la Bible",   difficulte: "Débutant",      questions: 10, gratuit: true  },
  { id: 2, titre: "La vie de Jésus",          difficulte: "Intermédiaire", questions: 15, gratuit: true  },
  { id: 3, titre: "Les apôtres",              difficulte: "Débutant",      questions: 10, gratuit: true  },
  { id: 4, titre: "Les prophètes",            difficulte: "Intermédiaire", questions: 12, gratuit: false },
  { id: 5, titre: "Le livre de l'Apocalypse", difficulte: "Avancé",        questions: 20, gratuit: false },
];

export const MOCK_DONS: Don[] = [
  { id: '1', montant: 100000, mode: 'mobile_money', reference: 'MVL-2025-001', statut: 'recu',       date: '2025-01-12T10:00:00Z' },
  { id: '2', montant: 100000, mode: 'banque',        reference: 'BNK-2025-007', statut: 'en_attente', date: '2025-02-03T14:00:00Z' },
  { id: '3', montant: 50000,  mode: 'mobile_money',  reference: 'MVL-2024-089', statut: 'recu',       date: '2024-12-05T09:00:00Z' },
];

export const MOCK_QUESTIONS: Record<number, import('../types').Question[]> = {
  1: [
    { id: 1, texte: "Combien de livres contient la Bible ?",                          options: ["66", "72", "60", "80"],                                   correctIndex: 0 },
    { id: 2, texte: "Quel est le premier livre de la Bible ?",                        options: ["Exode", "Genèse", "Lévitique", "Psaumes"],                correctIndex: 1 },
    { id: 3, texte: "Qui a écrit la majorité des épîtres du Nouveau Testament ?",     options: ["Pierre", "Jean", "Paul", "Jacques"],                      correctIndex: 2 },
    { id: 4, texte: "Combien de Psaumes contient la Bible ?",                         options: ["100", "120", "150", "180"],                               correctIndex: 2 },
    { id: 5, texte: "Quel est le dernier livre de la Bible ?",                        options: ["Jude", "3 Jean", "Apocalypse", "Hébreux"],                correctIndex: 2 },
  ],
  2: [
    { id: 1, texte: "À quelle heure Jésus recommandait-il de prier ?",               options: ["Seulement le matin", "À toute heure", "Le soir", "Le dimanche"], correctIndex: 1 },
    { id: 2, texte: "Quelle prière Jésus a-t-il enseignée à ses disciples ?",        options: ["Le Magnificat", "Le Notre Père", "Le Shema", "Le Kaddish"], correctIndex: 1 },
    { id: 3, texte: "La méditation biblique consiste à :",                            options: ["Lire vite", "Ruminer la Parole", "Mémoriser", "Écouter"],  correctIndex: 1 },
    { id: 4, texte: "Quel apôtre a prié sur le toit de la maison ?",                 options: ["Paul", "Jean", "Pierre", "Barnabas"],                      correctIndex: 2 },
    { id: 5, texte: "La prière de supplication est :",                               options: ["Une action de grâce", "Une demande", "Une confession", "Une louange"], correctIndex: 1 },
  ],
  3: [
    { id: 1, texte: "La Parole de Dieu est comparée à :",                            options: ["Une épée", "Un bouclier", "Une armure", "Une lance"],      correctIndex: 0 },
    { id: 2, texte: "Qui a dit : 'Ta parole est une lampe à mes pieds' ?",           options: ["Salomon", "David", "Moïse", "Isaïe"],                      correctIndex: 1 },
    { id: 3, texte: "La Bible a été écrite par combien d'auteurs humains environ ?", options: ["20", "40", "60", "80"],                                    correctIndex: 1 },
    { id: 4, texte: "Quelle est la langue originale du Nouveau Testament ?",         options: ["Latin", "Hébreu", "Grec", "Araméen"],                      correctIndex: 2 },
    { id: 5, texte: "Le mot 'Bible' vient du grec :",                                options: ["Biblos (livre)", "Bios (vie)", "Logos (parole)", "Theos"], correctIndex: 0 },
  ],
  4: [
    { id: 1, texte: "Le Saint-Esprit est symbolisé par :",                           options: ["Un lion", "Une colombe", "Un agneau", "Un aigle"],         correctIndex: 1 },
    { id: 2, texte: "À la Pentecôte, combien étaient réunis au cénacle ?",           options: ["12", "70", "120", "500"],                                  correctIndex: 2 },
    { id: 3, texte: "Le fruit de l'Esprit comprend combien d'éléments ?",            options: ["7", "9", "12", "3"],                                       correctIndex: 1 },
    { id: 4, texte: "Quel don permet de parler des langues inconnues ?",             options: ["Prophétie", "Glossolalie", "Guérison", "Sagesse"],         correctIndex: 1 },
    { id: 5, texte: "Jésus appelle le Saint-Esprit :",                               options: ["Le Puissant", "Le Consolateur", "Le Juge", "Le Créateur"], correctIndex: 1 },
  ],
};

export const MOCK_FORUM = [
  { id: '1', auteur: 'Rado R.',  avatar: 'RR', date: '2025-06-10T08:00:00Z', titre: 'Comment appliquer Matthieu 6:33 dans sa vie quotidienne ?', contenu: 'Je voudrais partager ma réflexion sur ce verset et entendre vos témoignages...', replies: 5,  likes: 12, tag: 'Méditation' },
  { id: '2', auteur: 'Tiana R.', avatar: 'TR', date: '2025-06-09T14:00:00Z', titre: 'Demande de prière pour ma famille',                         contenu: 'Frères et sœurs, je sollicite vos prières pour la guérison de ma mère...',   replies: 8,  likes: 24, tag: 'Prière' },
  { id: '3', auteur: 'Jean P.',  avatar: 'JP', date: '2025-06-08T10:00:00Z', titre: 'Témoignage : Dieu a pourvu à mes besoins !',                 contenu: 'Je veux partager ce que Dieu a fait dans ma vie ce mois-ci...',              replies: 15, likes: 42, tag: 'Témoignage' },
  { id: '4', auteur: 'Marie A.', avatar: 'MA', date: '2025-06-07T09:00:00Z', titre: 'Question sur le module YMS Section B',                      contenu: "Est-ce que quelqu'un peut m'aider à comprendre le concept du discipulat ?", replies: 3,  likes: 7,  tag: 'YMS' },
];

export const MOCK_FAQ = [
  { id: '1', question: 'Comment rejoindre Family in Christ ?',              reponse: "Créez un compte sur l'application, remplissez votre profil et un responsable vous contactera pour un entretien d'accueil. Votre compte sera activé après validation." },
  { id: '2', question: 'Comment fonctionne la formation YMS ?',             reponse: 'La formation YMS est divisée en 3 sections (A, B, C) de 6 modules chacune. Vous devez réussir chaque module (note ≥ 70/100) pour passer au suivant.' },
  { id: '3', question: 'Quels modes de paiement sont acceptés ?',           reponse: 'Nous acceptons Mobile Money (MVola, Orange Money, Airtel Money), virements bancaires et Western Union.' },
  { id: '4', question: 'Comment recevoir les rappels de dons ?',            reponse: 'Configurez vos rappels dans Dons → Configurer. Choisissez la semaine du mois et le canal (push, email ou WhatsApp).' },
  { id: '5', question: "Puis-je accéder à la formation sans être membre ?", reponse: "Les visiteurs accèdent aux 2 premières pages de chaque module et à 3 quiz gratuits. L'accès complet nécessite un compte membre actif." },
  { id: '6', question: 'Comment contacter un responsable ?',                reponse: 'Utilisez la section Communauté pour poster une demande, ou contactez-nous via WhatsApp au numéro affiché dans votre profil.' },
];

export const MOCK_BIBLIOTHEQUE = [
  { id: '1', titre: 'Bible en français courant',    auteur: 'Alliance Biblique', type: 'Bible',     emoji: '📖', pages: 1500, gratuit: true,  description: 'La Bible complète en français courant, facile à lire et à comprendre.' },
  { id: '2', titre: 'La Prière qui change tout',    auteur: 'Stormie Omartian', type: 'Livre',     emoji: '🙏', pages: 240,  gratuit: false, description: 'Un guide pratique pour développer une vie de prière efficace.' },
  { id: '3', titre: 'Introduction à la théologie',  auteur: 'ICP Formation',    type: 'Cours',     emoji: '📚', pages: 80,   gratuit: true,  description: 'Document de formation sur les bases de la théologie chrétienne.' },
  { id: '4', titre: 'Le Discipulat en pratique',    auteur: 'ICP Formation',    type: 'Cours',     emoji: '🌱', pages: 60,   gratuit: true,  description: 'Guide pratique pour accompagner et discipuler de nouveaux croyants.' },
  { id: '5', titre: 'Qui est Jésus-Christ ?',       auteur: 'C.S. Lewis',       type: 'Livre',     emoji: '✝️', pages: 180,  gratuit: false, description: "Une exploration profonde de l'identité et de la nature de Jésus-Christ." },
  { id: '6', titre: 'Chants de louange ICP',        auteur: 'Family in Christ', type: 'Cantiques', emoji: '🎵', pages: 45,   gratuit: true,  description: 'Recueil de chants et cantiques utilisés lors des cultes de Family in Christ.' },
];

export const MOCK_PARTENAIRES = [
  { id: '1', nom: 'Église Centrale Antananarivo', type: 'Église', emoji: '⛪',  ville: 'Antananarivo', description: 'Partenaire principal de Family in Christ depuis 2018.', contact: '+261 34 00 000 01' },
  { id: '2', nom: 'FJKM Faravohitra',             type: 'Église', emoji: '🕊️', ville: 'Antananarivo', description: 'Partenaire pour les activités de jeunesse et les retraites.', contact: '+261 34 00 000 02' },
  { id: '3', nom: 'Youth For Christ Madagascar',  type: 'ONG',    emoji: '🌍', ville: 'Antananarivo', description: "Organisation partenaire pour l'évangélisation des jeunes.", contact: '+261 34 00 000 03' },
  { id: '4', nom: 'Institut Biblique Malgache',   type: 'École',  emoji: '🎓', ville: 'Fianarantsoa', description: 'Partenaire académique pour les formations bibliques avancées.', contact: '+261 34 00 000 04' },
  { id: '5', nom: 'Radio Fahazavana',             type: 'Média',  emoji: '📻', ville: 'Antananarivo', description: 'Partenaire média pour la diffusion des enseignements de FIC.', contact: '+261 34 00 000 05' },
];