import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_MODULES } from '../../mock';

const CONTENU_MODULES: Record<number, { pages: { titre: string; texte: string }[] }> = {
  1: {
    pages: [
      {
        titre: "Qu'est-ce que la foi chrétienne ?",
        texte: `La foi chrétienne repose sur la croyance en Jésus-Christ comme Seigneur et Sauveur. Elle implique une relation personnelle et vivante avec Dieu à travers son Fils.

La foi n'est pas seulement intellectuelle — c'est une confiance totale placée en Dieu et en sa Parole. Hébreux 11:1 dit : "La foi est la certitude de ce qu'on espère, la démonstration de ce qu'on ne voit pas."

Trois piliers fondamentaux :
• La foi (confiance en Dieu)
• L'espérance (certitude des promesses)
• L'amour (réponse à l'amour de Dieu)`,
      },
      {
        titre: "Comment vivre sa foi au quotidien ?",
        texte: `La foi chrétienne ne se limite pas à un jour par semaine. Elle se manifeste dans chaque aspect de notre vie quotidienne.

Pratiques fondamentales :
• La prière quotidienne (communion avec Dieu)
• La lecture de la Bible (nourriture spirituelle)
• La communion fraternelle (partage avec d'autres croyants)
• Le témoignage (partager sa foi avec les autres)

Romains 12:1-2 nous invite à offrir notre vie entière comme un sacrifice vivant, ce qui est notre culte raisonnable.`,
      },
    ],
  },
  2: {
    pages: [
      {
        titre: "Les fondements de la prière",
        texte: `La prière est le moyen principal par lequel nous communiquons avec Dieu. Elle n'est pas un monologue mais un dialogue entre l'enfant et son Père céleste.

Types de prière :
• Adoration — reconnaître la grandeur de Dieu
• Confession — reconnaître ses péchés
• Actions de grâce — remercier Dieu
• Supplication — présenter ses besoins

Philippiens 4:6-7 : "Ne vous inquiétez de rien, mais en toute chose faites connaitre vos besoins à Dieu par des prières et des supplications, avec des actions de grâces."`,
      },
      {
        titre: "La méditation biblique",
        texte: `La méditation biblique est l'art de ruminer la Parole de Dieu jusqu'à ce qu'elle pénètre profondément dans notre cœur et transforme notre pensée.

Ce n'est pas une méditation à vide comme dans certaines philosophies orientales — c'est au contraire remplir son esprit de la vérité de Dieu.

Josué 1:8 : "Ce livre de la loi ne s'éloignera pas de ta bouche; tu le méditeras jour et nuit."

Étapes pratiques :
• Lire lentement le passage
• Poser des questions au texte
• Écouter ce que Dieu dit
• Appliquer à sa vie`,
      },
    ],
  },
};

const DEFAULT_CONTENU = {
  pages: [
    {
      titre: "Introduction au module",
      texte: `Ce module est en cours de préparation. Le contenu complet sera disponible prochainement.

En attendant, vous pouvez réviser les modules précédents et vous préparer pour l'examen.

Que Dieu vous guide dans votre apprentissage !`,
    },
    {
      titre: "Points clés à retenir",
      texte: `Voici les points essentiels de ce module :

• La foi en action est plus puissante que la foi théorique
• Chaque étape de la formation vous prépare pour la suivante
• La persévérance est clé dans le parcours spirituel

Vous pouvez maintenant passer l'examen quand vous vous sentez prêt.`,
    },
  ],
};

export const CoursScreen = () => {
  const navigation  = useNavigation<any>();
  const route       = useRoute<any>();
  const { moduleId } = route.params;

  const [pageActuelle, setPageActuelle] = useState(0);

  const module  = MOCK_MODULES.find(m => m.id === moduleId);
  const contenu = CONTENU_MODULES[moduleId] ?? DEFAULT_CONTENU;
  const pages   = contenu.pages;
  const page    = pages[pageActuelle];
  const estDernierePage = pageActuelle === pages.length - 1;

  const handleSuivant = () => {
    if (estDernierePage) {
      Alert.alert(
        'Prêt pour l\'examen ?',
        'Vous avez lu toutes les pages. Voulez-vous passer l\'examen maintenant ?',
        [
          { text: 'Réviser encore', style: 'cancel' },
          { text: 'Passer l\'examen', onPress: () =>
            navigation.navigate('YMSExamen', { moduleId, estRepechage: false })
          },
        ]
      );
    } else {
      setPageActuelle(v => v + 1);
    }
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={s.headerTitre} numberOfLines={1}>{module?.titre ?? `Module ${moduleId}`}</Text>
        <Text style={s.headerSub}>Section {module?.section} · YMS</Text>

        {/* Indicateur de pages */}
        <View style={s.pagesIndicator}>
          {pages.map((_, i) => (
            <TouchableOpacity
              key={i}
              style={[s.pageDot, i === pageActuelle && s.pageDotActive]}
              onPress={() => setPageActuelle(i)}
            />
          ))}
        </View>
      </View>

      {/* Contenu */}
      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={s.card}>
          {/* Badge page */}
          <View style={s.pageBadge}>
            <Text style={s.pageBadgeText}>Page {pageActuelle + 1} / {pages.length}</Text>
          </View>

          <Text style={s.pageTitre}>{page.titre}</Text>
          <View style={s.separator} />
          <Text style={s.pageTexte}>{page.texte}</Text>
        </View>

        {/* Navigation pages */}
        <View style={s.navRow}>
          {pageActuelle > 0 && (
            <TouchableOpacity style={s.navBtnOutline} onPress={() => setPageActuelle(v => v - 1)} activeOpacity={0.8}>
              <Text style={s.navBtnOutlineText}>← Page précédente</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[s.navBtn, estDernierePage && s.navBtnGold]}
            onPress={handleSuivant}
            activeOpacity={0.85}
          >
            <Text style={[s.navBtnText, estDernierePage && s.navBtnGoldText]}>
              {estDernierePage ? '📝 Passer l\'examen' : 'Page suivante →'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.xxs,
  },
  backBtn:     { paddingVertical: Spacing.xs },
  backText:    { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: 'rgba(255,255,255,0.75)' },
  headerTitre: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  headerSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  pagesIndicator: { flexDirection: 'row', gap: Spacing.xs, marginTop: Spacing.md },
  pageDot:        { width: 24, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)' },
  pageDotActive:  { backgroundColor: Colors.gold, width: 32 },

  scroll:        { flex: 1 },
  scrollContent: { padding: Spacing.lg },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.md,
    ...Shadow.md,
  },
  pageBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary + '15',
    borderRadius: Radius.round,
    paddingVertical: 4,
    paddingHorizontal: Spacing.md,
  },
  pageBadgeText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
  pageTitre:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark, lineHeight: 28 },
  separator:     { height: 2, backgroundColor: Colors.gold, width: 40, borderRadius: 1 },
  pageTexte:     { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 26 },

  navRow:         { flexDirection: 'column', gap: Spacing.md, marginTop: Spacing.xl },
  navBtn:         { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  navBtnGold:     { backgroundColor: Colors.gold },
  navBtnText:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  navBtnGoldText: { color: Colors.primaryDark },
  navBtnOutline:  { borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  navBtnOutlineText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },
});