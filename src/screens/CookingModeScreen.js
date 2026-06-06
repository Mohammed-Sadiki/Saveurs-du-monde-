import React, { useMemo, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Platform,
  PanResponder,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width: SCREEN_W } = Dimensions.get('window');

const TIME_REGEX = /(\d+)\s*(minute[s]?|min[s]?|heure[s]?|hour[s]?|seconde[s]?|sec[s]?)/gi;

function parseSteps(instructions) {
  if (!instructions) return ['Aucune instruction disponible.'];
  // Try numbered steps first
  const numbered = instructions.match(/\d+\.\s+[^\n]+/g);
  if (numbered && numbered.length >= 3) {
    return numbered.map((s) => s.replace(/^\d+\.\s*/, '').trim()).filter(Boolean);
  }
  // Split on double newlines or single newlines
  const byNewline = instructions
    .split(/\r?\n\r?\n|\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
  if (byNewline.length >= 2) return byNewline;
  // Split on sentences
  const bySentence = instructions
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
  return bySentence.length >= 2 ? bySentence : [instructions.trim()];
}

function extractTime(text) {
  const matches = [...text.matchAll(TIME_REGEX)];
  if (!matches.length) return null;
  let totalSeconds = 0;
  for (const m of matches) {
    const val = parseInt(m[1], 10);
    const unit = m[2].toLowerCase();
    if (unit.startsWith('sec')) totalSeconds += val;
    else if (unit.startsWith('min')) totalSeconds += val * 60;
    else if (unit.startsWith('h') || unit.startsWith('heure')) totalSeconds += val * 3600;
  }
  return totalSeconds > 0 ? totalSeconds : null;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export default function CookingModeScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const { mealName, instructions } = route.params || {};
  const steps = useMemo(() => parseSteps(instructions), [instructions]);
  const totalSteps = steps.length;

  const [currentStep, setCurrentStep] = useState(0);
  const [timerSecs, setTimerSecs] = useState(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef(null);

  // Detect time in current step
  const stepTime = useMemo(() => extractTime(steps[currentStep] || ''), [currentStep, steps]);

  useEffect(() => {
    // Reset timer when step changes
    clearInterval(timerRef.current);
    setTimerRunning(false);
    setTimerDone(false);
    setTimerSecs(stepTime);
  }, [currentStep, stepTime]);

  useEffect(() => {
    if (timerRunning && timerSecs > 0) {
      timerRef.current = setInterval(() => {
        setTimerSecs((s) => {
          if (s <= 1) {
            clearInterval(timerRef.current);
            setTimerRunning(false);
            setTimerDone(true);
            if (Platform.OS !== 'web') Vibration.vibrate([0, 300, 100, 300]);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  const animateToStep = (nextStep) => {
    const dir = nextStep > currentStep ? SCREEN_W : -SCREEN_W;
    slideAnim.setValue(dir);
    setCurrentStep(nextStep);
    Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 80, friction: 12 }).start();
    Animated.timing(progressAnim, {
      toValue: (nextStep + 1) / totalSteps,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const goNext = () => { if (currentStep < totalSteps - 1) animateToStep(currentStep + 1); };
  const goPrev = () => { if (currentStep > 0) animateToStep(currentStep - 1); };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 20 && Math.abs(g.dy) < 40,
      onPanResponderRelease: (_, g) => {
        if (g.dx < -50) goNext();
        else if (g.dx > 50) goPrev();
      },
    })
  ).current;

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const isDone = currentStep === totalSteps - 1;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient
        colors={isDark ? ['#020208', '#06051a', '#020208'] : ['#eef2ff', '#dce8ff', '#eef2ff']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>{mealName}</Text>
          <Text style={styles.headerSub}>Mode Cuisine 👨‍🍳</Text>
        </View>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeTxt}>{currentStep + 1}/{totalSteps}</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressBg}>
        <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
      </View>

      {/* Step card */}
      <Animated.View
        style={[styles.cardWrap, { transform: [{ translateX: slideAnim }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.card}>
          {/* Step number */}
          <LinearGradient
            colors={isDone ? ['#00c853', '#00e676'] : [colors.neon, colors.neonSecondary]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.stepNumWrap}
          >
            <Text style={styles.stepNumTxt}>
              {isDone ? '✓' : `Étape ${currentStep + 1}`}
            </Text>
          </LinearGradient>

          {/* Step text */}
          <ScrollView style={styles.stepScroll} showsVerticalScrollIndicator={false}>
            <Text style={styles.stepText}>{steps[currentStep]}</Text>
          </ScrollView>

          {/* Timer section */}
          {stepTime !== null && (
            <View style={[styles.timerBox, timerDone && styles.timerBoxDone]}>
              <Ionicons
                name={timerDone ? 'checkmark-circle' : 'time-outline'}
                size={22}
                color={timerDone ? '#00e676' : colors.neon}
              />
              <Text style={[styles.timerText, timerDone && styles.timerTextDone]}>
                {timerDone ? 'Temps écoulé ! ✓' : formatTime(timerSecs ?? stepTime)}
              </Text>
              {!timerDone && (
                <TouchableOpacity
                  style={[styles.timerBtn, timerRunning && styles.timerBtnStop]}
                  onPress={() => {
                    if (!timerRunning && timerSecs === 0) setTimerSecs(stepTime);
                    setTimerRunning((r) => !r);
                  }}
                >
                  <Ionicons
                    name={timerRunning ? 'pause' : 'play'}
                    size={16}
                    color="#ffffff"
                  />
                  <Text style={styles.timerBtnTxt}>{timerRunning ? 'Pause' : 'Démarrer'}</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </Animated.View>

      {/* Swipe hint */}
      <Text style={styles.swipeHint}>← Glissez pour naviguer →</Text>

      {/* Navigation buttons */}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, currentStep === 0 && styles.navBtnDisabled]}
          onPress={goPrev}
          disabled={currentStep === 0}
        >
          <Ionicons name="arrow-back" size={20} color={currentStep === 0 ? colors.textSubtle : colors.neon} />
          <Text style={[styles.navBtnTxt, currentStep === 0 && styles.navBtnTxtDisabled]}>Précédent</Text>
        </TouchableOpacity>

        {isDone ? (
          <TouchableOpacity style={styles.doneBtn} onPress={() => navigation.goBack()}>
            <LinearGradient colors={['#00c853', '#00e676']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.doneBtnGrad}>
              <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
              <Text style={styles.doneBtnTxt}>Terminé ! 🎉</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.navBtn} onPress={goNext}>
            <Text style={[styles.navBtnTxt, { color: colors.neon }]}>Suivant</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.neon} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 12,
    },
    backBtn: {
      width: 38, height: 38, borderRadius: 12,
      backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderSubtle,
      justifyContent: 'center', alignItems: 'center',
    },
    headerCenter: { flex: 1, marginHorizontal: 14 },
    headerTitle: { fontSize: 16, fontWeight: '900', color: colors.text },
    headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
    stepBadge: {
      backgroundColor: colors.card,
      borderWidth: 1, borderColor: colors.borderSubtle,
      borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5,
    },
    stepBadgeTxt: { color: colors.neon, fontWeight: '900', fontSize: 13 },

    progressBg: {
      height: 4, backgroundColor: colors.card,
      marginHorizontal: 20, borderRadius: 2, marginBottom: 20,
    },
    progressFill: {
      height: 4, borderRadius: 2,
      backgroundColor: colors.neon,
      shadowColor: colors.neon, shadowOpacity: 0.7, shadowRadius: 6,
    },

    cardWrap: { flex: 1, paddingHorizontal: 20 },
    card: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: 24,
      shadowColor: colors.neon,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      elevation: 5,
    },
    stepNumWrap: {
      alignSelf: 'flex-start',
      paddingHorizontal: 16, paddingVertical: 8,
      borderRadius: 20, marginBottom: 20,
    },
    stepNumTxt: { color: '#ffffff', fontWeight: '900', fontSize: 14, letterSpacing: 0.5 },
    stepScroll: { flex: 1 },
    stepText: {
      color: colors.text,
      fontSize: 17,
      lineHeight: 28,
      fontWeight: '500',
      letterSpacing: 0.2,
    },

    timerBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? 'rgba(0,229,255,0.07)' : 'rgba(0,150,200,0.08)',
      borderRadius: 16, borderWidth: 1, borderColor: colors.borderSubtle,
      padding: 14, marginTop: 20, gap: 10,
    },
    timerBoxDone: {
      borderColor: '#00e676',
      backgroundColor: 'rgba(0,200,83,0.08)',
    },
    timerText: {
      flex: 1, color: colors.neon, fontWeight: '900', fontSize: 22,
      fontVariant: ['tabular-nums'],
    },
    timerTextDone: { color: '#00e676', fontSize: 16 },
    timerBtn: {
      flexDirection: 'row', alignItems: 'center', gap: 5,
      backgroundColor: colors.neon,
      paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10,
    },
    timerBtnStop: { backgroundColor: '#ff3366' },
    timerBtnTxt: { color: '#ffffff', fontWeight: '800', fontSize: 13 },

    swipeHint: {
      textAlign: 'center', color: colors.textSubtle,
      fontSize: 12, fontWeight: '600', marginVertical: 12,
    },

    navRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    navBtn: {
      flexDirection: 'row', alignItems: 'center', gap: 8,
      backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderSubtle,
      paddingHorizontal: 20, paddingVertical: 14, borderRadius: 16,
    },
    navBtnDisabled: { opacity: 0.35 },
    navBtnTxt: { color: colors.neon, fontWeight: '800', fontSize: 15 },
    navBtnTxtDisabled: { color: colors.textSubtle },

    doneBtn: { flex: 1, marginLeft: 12, borderRadius: 16, overflow: 'hidden' },
    doneBtnGrad: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      gap: 10, paddingVertical: 14,
    },
    doneBtnTxt: { color: '#ffffff', fontWeight: '900', fontSize: 16 },
  });
}
