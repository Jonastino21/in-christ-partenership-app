import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_MODULES } from '../../mock';

const CONTENU_MODULES: Record<number, { pages: { titre: string; texte: string }[] }> = {
  1: {
    pages: [
      {
        titre: "Qu'est-ce que la foi chrétienne ?",
        texte: `La foi chrétienne repose sur la croyance en Jésus-Christ comme Seigneur et Sauveur. Elle implique une relation personnelle et vivante avec Dieu à travers son Fils.\n\nLa foi n'est pas seulement intellectuelle — c'est une confiance totale placée en Dieu et en sa Parole. Hébreux 11:1 dit : "La foi est la certitude de ce qu'on espère, la démonstration de ce qu'on ne voit pas."\n\nTrois piliers fondamentaux :\n• La foi (confiance en Dieu)\n• L'espérance (certitude des promesses)\n• L'amour (réponse à l'amour de Dieu)`,
      },
      {
        titre: "Comment vivre sa foi au quotidien ?",
        texte: `La foi chrétienne ne se limite pas à un jour par semaine. Elle se manifeste dans chaque aspect de notre vie quotidienne.\n\nPratiques fondamentales :\n• La prière quotidienne (communion avec Dieu)\n• La lecture de la Bible (nourriture spirituelle)\n• La communion fraternelle (partage avec d'autres croyants)\n• Le témoignage (partager sa foi avec les autres)\n\nRomains 12:1-2 nous invite à offrir notre vie entière comme un sacrifice vivant, ce qui est notre culte raisonnable.`,
      },
    ],
  },
  2: {
    pages: [
      {
        titre: "Les fondements de la prière",
        texte: `La prière est le moyen principal par lequel nous communiquons avec Dieu. Elle n'est pas un monologue mais un dialogue entre l'enfant et son Père céleste.\n\nTypes de prière :\n• Adoration — reconnaître la grandeur de Dieu\n• Confession — reconnaître ses péchés\n• Actions de grâce — remercier Dieu\n• Supplication — présenter ses besoins\n\nPhilippiens 4:6-7 : "Ne vous inquiétez de rien, mais en toute chose faites connaître vos besoins à Dieu."`,
      },
      {
        titre: "La méditation biblique",
        texte: `La méditation biblique est l'art de ruminer la Parole de Dieu jusqu'à ce qu'elle pénètre profondément dans notre cœur et transforme notre pensée.\n\nJosué 1:8 : "Ce livre de la loi ne s'éloignera pas de ta bouche; tu le méditeras jour et nuit."\n\nÉtapes pratiques :\n• Lire lentement le passage\n• Poser des questions au texte\n• Écouter ce que Dieu dit\n• Appliquer à sa vie`,
      },
    ],
  },
  3: {
    pages: [
      {
        titre: "La Parole de Dieu — fondement de la foi",
        texte: `La Bible est la Parole inspirée de Dieu. Elle est la référence ultime pour le croyant dans sa marche spirituelle.\n\n2 Timothée 3:16-17 : "Toute l'Écriture est inspirée de Dieu et utile pour enseigner, pour convaincre, pour corriger, pour instruire dans la justice."\n\nComment aborder la Bible :\n• Avec humilité et ouverture\n• De manière régulière et disciplinée\n• En cherchant à comprendre le contexte\n• En cherchant à l'appliquer à sa vie`,
      },
      {
        titre: "Mémoriser et méditer la Parole",
        texte: `La mémorisation des versets bibliques est une discipline spirituelle puissante. Elle permet d'avoir la Parole de Dieu disponible en tout temps.\n\nPsaume 119:11 : "J'ai serré ta parole dans mon cœur, afin de ne pas pécher contre toi."\n\nConseils pratiques :\n• Commencez par des versets courts\n• Répétez-les plusieurs fois par jour\n• Associez-les à des situations concrètes\n• Partagez-les avec d'autres croyants`,
      },
    ],
  },
  4: {
    pages: [
      {
        titre: "Qui est le Saint-Esprit ?",
        texte: `Le Saint-Esprit est la troisième personne de la Trinité. Il n'est pas une force ou une énergie, mais une personne divine avec un intellect, une volonté et des émotions.\n\nJean 14:26 : "Mais le Consolateur, le Saint-Esprit, que le Père enverra en mon nom, vous enseignera toutes choses."\n\nSes rôles :\n• Consolateur et aide\n• Révélateur de la vérité\n• Sanctificateur\n• Donateur de dons spirituels`,
      },
      {
        titre: "Vivre par l'Esprit",
        texte: `Être rempli du Saint-Esprit est une invitation permanente pour tout croyant. C'est lui qui produit en nous le fruit spirituel.\n\nGalates 5:22-23 : "Le fruit de l'Esprit, c'est l'amour, la joie, la paix, la patience, la bonté, la bienveillance, la fidélité, la douceur, la maîtrise de soi."\n\nComment marcher selon l'Esprit :\n• Être à l'écoute de sa voix\n• Lui obéir promptement\n• Ne pas l'éteindre par le péché\n• Le laisser diriger nos décisions`,
      },
    ],
  },
};

const DEFAULT_CONTENU = {
  pages: [
    {
      titre: "Introduction au module",
      texte: `Ce module est en cours de préparation. Le contenu complet sera disponible prochainement.\n\nEn attendant, vous pouvez réviser les modules précédents et vous préparer pour l'examen.\n\nQue Dieu vous guide dans votre apprentissage !`,
    },
    {
      titre: "Points clés à retenir",
      texte: `Voici les points essentiels de ce module :\n\n• La foi en action est plus puissante que la foi théorique\n• Chaque étape de la formation vous prépare pour la suivante\n• La persévérance est clé dans le parcours spirituel\n\nVous pouvez maintenant passer l'examen quand vous vous sentez prêt.`,
    },
  ],
};

export const CoursScreen = () => {
  const navigation   = useNavigation<any>();
  const route        = useRoute<any>();
  const { moduleId } = route.params;

  const [pageActuelle, setPageActuelle] = useState(0);

  const module  = MOCK_MODULES.find(m => m.id === moduleId);
  const contenu = CONTENU_MODULES[moduleId] ?? DEFAULT_CONTENU;
  const pages   = contenu.pages;
  const page    = pages[pageActuelle];
  const estDerniere = pageActuelle === pages.length - 1;

  const handleSuivant = () => {
    if (estDerniere) {
      Alert.alert(
        'Prêt pour l\'examen ?',
        'Vous avez lu toutes les pages. Voulez-vous passer l\'examen ?',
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
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header minimal */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.textDark} />
        </TouchableOpacity>
        <View style={s.headerCenter}>
          <Text style={s.headerMeta}>Section {module?.section} · Module {module?.ordre}</Text>
          <Text style={s.headerTitre} numberOfLines={1}>{module?.titre}</Text>
        </View>
        <View style={s.pageCounter}>
          <Text style={s.pageCounterText}>{pageActuelle + 1}/{pages.length}</Text>
        </View>
      </View>

      {/* Barre progression pages */}
      <View style={s.progressBar}>
        {pages.map((_, i) => (
          <View
            key={i}
            style={[s.progressSegment, i <= pageActuelle && s.progressSegmentActive]}
          />
        ))}
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Contenu typographié */}
        <View style={s.article}>
          <Text style={s.articleTitre}>{page.titre}</Text>
          <View style={s.articleAccent} />
          <Text style={s.articleTexte}>{page.texte}</Text>
        </View>

        {/* Navigation */}
        <View style={s.navRow}>
          {pageActuelle > 0 && (
            <TouchableOpacity
              style={s.btnPrev}
              onPress={() => setPageActuelle(v => v - 1)}
              activeOpacity={0.8}
            >
              <MaterialIcons name="arrow-back" size={18} color={Colors.primary} />
              <Text style={s.btnPrevText}>Précédent</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[s.btnNext, estDerniere && s.btnNextGold]}
            onPress={handleSuivant}
            activeOpacity={0.85}
          >
            <Text style={[s.btnNextText, estDerniere && s.btnNextGoldText]}>
              {estDerniere ? 'Passer l\'examen' : 'Suivant'}
            </Text>
            <MaterialIcons
              name={estDerniere ? 'edit' : 'arrow-forward'}
              size={18}
              color={estDerniere ? Colors.primaryDark : Colors.white}
            />
          </TouchableOpacity>
        </View>

        <View style={{ height: 98 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },

  header:       { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, gap: Spacing.sm, backgroundColor: Colors.bg },
  backBtn:      { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  headerCenter: { flex: 1 },
  headerMeta:   { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 0.8 },
  headerTitre:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  pageCounter:  { backgroundColor: Colors.surfaceAlt, borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  pageCounterText: { fontFamily: FontFamily.bold, fontSize: FontSize.xs, color: Colors.textMedium },

  progressBar:     { flexDirection: 'row', gap: 3, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.sm },
  progressSegment: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.border },
  progressSegmentActive: { backgroundColor: Colors.primary },

  scroll:        { flex: 1 },
  scrollContent: { padding: Spacing.lg },

  article:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.xl, gap: Spacing.lg, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  articleTitre:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark, lineHeight: 30 },
  articleAccent: { width: 36, height: 3, backgroundColor: Colors.gold, borderRadius: 2 },
  articleTexte:  { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 28 },

  navRow:   { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.lg },
  btnPrev:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, flex: 1, justifyContent: 'center', borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md },
  btnPrevText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.primary },
  btnNext:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, flex: 2, justifyContent: 'center', backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, ...Shadow.sm },
  btnNextText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnNextGold: { backgroundColor: Colors.gold },
  btnNextGoldText: { color: Colors.primaryDark },
});