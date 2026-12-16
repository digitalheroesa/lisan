import { useState, useEffect } from 'react';
import { allLevels } from './data/allLevels';
import {
  LevelId,
  Level,
  Lesson,
  StoredData,
  UserStats,
  StudentProfile,
  AppTheme,
  LanguageMode,
  EducationLevelCategory,
  MiddleSchoolYear,
  SecondarySchoolYear
} from './types';
import { getTheme } from './utils/themeStyles';
import { isLegacyUniversityCardId } from './utils/l1s1ScopeGuard';
import { Header } from './components/Header';
import { LevelSelector } from './components/LevelSelector';
import { LessonList } from './components/LessonList';
import { MiddleYearsSelector } from './components/MiddleYearsSelector';
import { SecondaryYearsSelector } from './components/SecondaryYearsSelector';
import { MiddleYearEmptyState } from './components/MiddleYearEmptyState';
import { FlashcardPlayer } from './components/FlashcardPlayer';
import { AcademicGuideModal } from './components/AcademicGuideModal';
import { SearchModal } from './components/SearchModal';
import { FavoritesModal } from './components/FavoritesModal';
import { StreakCelebrationModal } from './components/StreakCelebrationModal';
import { ConversationalOnboarding } from './components/ConversationalOnboarding';
import { StudentProfilesModal } from './components/StudentProfilesModal';
import { ChangeLevelModal } from './components/ChangeLevelModal';
import { ProgressDashboardModal } from './components/ProgressDashboardModal';
import { RhetoricSection } from './components/RhetoricSection';
import { audioMicGuard } from './utils/audioMicGuard';
import { FennecProvider } from './hooks/useFennec';
import { FennecDock } from './components/fennec/FennecDock';

const STORAGE_PROFILES_KEY = 'lisan_academy_profiles_v3';
const STORAGE_ACTIVE_ID_KEY = 'lisan_academy_active_id_v3';
const LEGACY_STORAGE_KEY = 'lisan_academy_data_v2';

const defaultStats: UserStats = {
  points: 0,
  stars: 0,
  completedLessonsCount: 0,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
};

const defaultData: StoredData = {
  stats: defaultStats,
  progress: {},
  favorites: [],
};

export default function App() {
  // Profiles State
  const [profiles, setProfiles] = useState<StudentProfile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROFILES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      // Migrate legacy data if available
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const parsedLegacy = JSON.parse(legacy);
        const migratedProfile: StudentProfile = {
          id: 'student_default_migrated',
          name: 'طالب الأكاديمية',
          secretCode: '01012000',
          avatar: '🎓',
          educationLevel: 'university',
          universityYear: 'L1',
          universityInstituteId: 'lit_lang',
          universitySpecializationId: 'english_dept',
          englishLevel: 'intermediate',
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
          stats: parsedLegacy.stats || defaultStats,
          progress: parsedLegacy.progress || {},
          favorites: parsedLegacy.favorites || []
        };
        return [migratedProfile];
      }
    } catch {
      // Fallback
    }
    // Default initial profile for University Licence Year 2 (L2 / S3)
    const defaultInitialProfile: StudentProfile = {
      id: 'student_l2_s3_default',
      name: 'طالب الليسانس (L2 / S3)',
      secretCode: '01012000',
      avatar: '🎓',
      educationLevel: 'university',
      universityYear: 'L2',
      universityInstituteId: 'lit_lang',
      universitySpecializationId: 'english_dept',
      englishLevel: 'intermediate',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      stats: defaultStats,
      progress: {},
      favorites: []
    };
    return [defaultInitialProfile];
  });

  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => {
    try {
      const savedId = localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
      if (savedId) return savedId;
    } catch {}
    return 'student_l2_s3_default';
  });

  const activeProfile =
    profiles.find((p) => p.id === activeProfileId) || (profiles.length > 0 ? profiles[0] : null);

  // App Data (synced with active profile)
  const [data, setData] = useState<StoredData>(() => {
    if (activeProfile) {
      return {
        stats: activeProfile.stats || defaultStats,
        progress: activeProfile.progress || {},
        favorites: activeProfile.favorites || []
      };
    }
    return defaultData;
  });

  const [languageMode, setLanguageMode] = useState<LanguageMode>('ar');

  // Navigation & Modal States — Start directly in University Level (Semester 3)
  const [selectedLevelId, setSelectedLevelId] = useState<LevelId | null>('university');
  const [selectedMiddleYear, setSelectedMiddleYear] = useState<MiddleSchoolYear | null>(null);
  const [selectedSecondaryYear, setSelectedSecondaryYear] = useState<SecondarySchoolYear | null>(null);
  const [selectedSecondaryStream, setSelectedSecondaryStream] = useState<'science' | 'lettres' | null>(() => {
    if (activeProfile?.secondaryStream) {
      if (['exp_sciences', 'math', 'tech_math'].includes(activeProfile.secondaryStream)) return 'science';
      if (['arts_philosophy', 'foreign_languages'].includes(activeProfile.secondaryStream)) return 'lettres';
    }
    return null;
  });
  const [selectedSecondaryUnit, setSelectedSecondaryUnit] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [initialCardIndex, setInitialCardIndex] = useState<number>(0);

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isProfilesModalOpen, setIsProfilesModalOpen] = useState(false);
  const [isChangeLevelModalOpen, setIsChangeLevelModalOpen] = useState(false);
  const [isProgressDashboardOpen, setIsProgressDashboardOpen] = useState(false);
  const [isAcademicGuideOpen, setIsAcademicGuideOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  const [isRhetoricOpen, setIsRhetoricOpen] = useState(false);

  // Save profiles whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
    } catch {}
  }, [profiles]);

  // Save activeProfileId whenever it changes
  useEffect(() => {
    if (activeProfileId) {
      try {
        localStorage.setItem(STORAGE_ACTIVE_ID_KEY, activeProfileId);
      } catch {}
    }
  }, [activeProfileId]);

  // Synchronize data when activeProfile changes
  useEffect(() => {
    if (activeProfile) {
      setData({
        stats: activeProfile.stats || defaultStats,
        progress: activeProfile.progress || {},
        favorites: activeProfile.favorites || []
      });
    }
  }, [activeProfile?.id]);

  // Keep active profile in profiles array in sync with data
  const updateActiveProfileData = (updater: (prevData: StoredData) => StoredData) => {
    setData((prev) => {
      const nextData = updater(prev);
      if (activeProfile) {
        setProfiles((allProfs) =>
          allProfs.map((p) =>
            p.id === activeProfile.id
              ? {
                  ...p,
                  stats: nextData.stats,
                  progress: nextData.progress,
                  favorites: nextData.favorites,
                  lastLoginAt: new Date().toISOString()
                }
              : p
          )
        );
      }
      return nextData;
    });
  };

  // Streak calculation on startup
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    updateActiveProfileData((prev) => {
      const lastDate = prev.stats.lastActiveDate;
      if (lastDate === today) return prev;

      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const isConsecutive = lastDate === yesterday;

      if (isConsecutive) {
        setTimeout(() => setIsStreakModalOpen(true), 800);
      }

      return {
        ...prev,
        stats: {
          ...prev.stats,
          streak: isConsecutive ? prev.stats.streak + 1 : 1,
          lastActiveDate: today
        }
      };
    });
  }, [activeProfile?.id]);

  const normalizedLevelId =
    selectedLevelId === 'beg'
      ? 'primary'
      : selectedLevelId === 'int'
      ? 'middle'
      : selectedLevelId === 'adv'
      ? 'university'
      : selectedLevelId;

  const currentLevel = allLevels.find((l) => l.id === normalizedLevelId) || null;

  // Toggle Favorite card
  const handleToggleFavorite = (cardId: string) => {
    updateActiveProfileData((prev) => {
      const exists = prev.favorites.includes(cardId);
      const newFavs = exists
        ? prev.favorites.filter((id) => id !== cardId)
        : [...prev.favorites, cardId];
      return { ...prev, favorites: newFavs };
    });
  };

  // Card Mastered
  const handleCardMastered = (cardId: string) => {
    if (!selectedLevelId || !selectedLesson) return;
    const progressKey = `${selectedLevelId}_${selectedLesson.id}`;

    updateActiveProfileData((prev) => {
      const currentProg = prev.progress[progressKey] || {
        completed: false,
        masteredCardIds: []
      };

      if (currentProg.masteredCardIds.includes(cardId)) return prev;

      const updatedMastered = [...currentProg.masteredCardIds, cardId];
      return {
        ...prev,
        stats: {
          ...prev.stats,
          points: prev.stats.points + 10
        },
        progress: {
          ...prev.progress,
          [progressKey]: {
            ...currentProg,
            masteredCardIds: updatedMastered
          }
        }
      };
    });
  };

  // Lesson Complete Celebration
  const handleLessonComplete = () => {
    if (!selectedLevelId || !selectedLesson) return;
    const progressKey = `${selectedLevelId}_${selectedLesson.id}`;

    updateActiveProfileData((prev) => {
      const currentProg = prev.progress[progressKey] || {
        completed: false,
        masteredCardIds: []
      };
      const isNewlyCompleted = !currentProg.completed;

      return {
        ...prev,
        stats: {
          ...prev.stats,
          points: prev.stats.points + 50,
          stars: prev.stats.stars + 3,
          completedLessonsCount: isNewlyCompleted
            ? prev.stats.completedLessonsCount + 1
            : prev.stats.completedLessonsCount
        },
        progress: {
          ...prev.progress,
          [progressKey]: {
            ...currentProg,
            completed: true
          }
        }
      };
    });
  };

  // Profile Created callback
  const handleProfileCreated = (newProfile: StudentProfile) => {
    setProfiles((prev) => [...prev, newProfile]);
    setActiveProfileId(newProfile.id);
    setIsOnboardingOpen(false);

    // Auto-select recommended level for user convenience
    if (newProfile.educationLevel === 'primary') {
      setSelectedLevelId('primary');
    } else if (newProfile.educationLevel === 'middle') {
      setSelectedLevelId('middle');
    } else if (newProfile.educationLevel === 'secondary') {
      setSelectedLevelId('secondary');
    } else if (newProfile.educationLevel === 'university') {
      setSelectedLevelId('university');
    }
  };

  // Update profile level callback
  const handleUpdateProfileLevel = (updatedFields: Partial<StudentProfile>) => {
    if (!activeProfile) return;
    setProfiles((prev) =>
      prev.map((p) => (p.id === activeProfile.id ? { ...p, ...updatedFields } : p))
    );
  };

  // Switch Profile
  const handleSelectProfile = (profile: StudentProfile) => {
    audioMicGuard.stopAllSystemAudio();
    setIsRhetoricOpen(false);
    setActiveProfileId(profile.id);
    setSelectedLevelId(null);
    setSelectedMiddleYear(null);
    setSelectedSecondaryYear(null);
    setSelectedSecondaryStream(
      profile.secondaryStream
        ? (['exp_sciences', 'math', 'tech_math'].includes(profile.secondaryStream) ? 'science' : 'lettres')
        : null
    );
    setSelectedLesson(null);
  };

  // Delete Profile
  const handleDeleteProfile = (profileId: string) => {
    setProfiles((prev) => {
      const filtered = prev.filter((p) => p.id !== profileId);
      if (activeProfileId === profileId) {
        const nextActive = filtered.length > 0 ? filtered[0].id : null;
        setActiveProfileId(nextActive);
        if (!nextActive) {
          setIsOnboardingOpen(true);
        }
      }
      return filtered;
    });
  };

  // Import Profile
  const handleImportProfile = (imported: StudentProfile) => {
    setProfiles((prev) => {
      const existsIndex = prev.findIndex((p) => p.id === imported.id);
      if (existsIndex >= 0) {
        const copy = [...prev];
        copy[existsIndex] = imported;
        return copy;
      }
      return [...prev, imported];
    });
    setActiveProfileId(imported.id);
  };

  // Reset Progress
  const handleResetProgress = () => {
    if (
      window.confirm(
        'هل أنت متأكد من رغبتك في إعادة تعيين كل التقدم والنقاط للطالب الحالي؟ سيتم البدء من جديد.'
      )
    ) {
      updateActiveProfileData(() => defaultData);
      audioMicGuard.stopAllSystemAudio();
      setIsRhetoricOpen(false);
      setSelectedLevelId(null);
      setSelectedMiddleYear(null);
      setSelectedSecondaryYear(null);
      setSelectedSecondaryStream(null);
      setSelectedLesson(null);
    }
  };

  const handleOpenLessonWithCard = (level: Level, lesson: Lesson, cardIndex: number) => {
    audioMicGuard.stopAllSystemAudio();
    setIsRhetoricOpen(false);
    setSelectedLevelId(level.id);
    if (level.id === 'middle') {
      if (lesson.id.startsWith('m1am_') || lesson.targetYear === '1AM') {
        setSelectedMiddleYear('1AM');
      } else if (lesson.id.startsWith('m2am_') || lesson.targetYear === '2AM') {
        setSelectedMiddleYear('2AM');
      } else if (lesson.id.startsWith('m3am_') || lesson.targetYear === '3AM') {
        setSelectedMiddleYear('3AM');
      } else {
        setSelectedMiddleYear('4AM');
      }
    } else {
      setSelectedMiddleYear(null);
    }

    if (level.id === 'secondary') {
      if (lesson.id.startsWith('s1as_') || lesson.targetYear === '1AS') {
        setSelectedSecondaryYear('1AS');
        setSelectedSecondaryStream(null);
      } else if (lesson.id.startsWith('s2as_') || lesson.targetYear === '2AS') {
        setSelectedSecondaryYear('2AS');
        if (lesson.targetStream === 'lettres' || lesson.id.includes('lettres')) {
          setSelectedSecondaryStream('lettres');
        } else {
          setSelectedSecondaryStream('science');
        }
      } else {
        setSelectedSecondaryYear('3AS');
        if (lesson.targetStream === 'lettres' || lesson.id.startsWith('s3as_lit_') || lesson.id.includes('ancient')) {
          setSelectedSecondaryStream('lettres');
        } else {
          setSelectedSecondaryStream('science');
        }
      }
    } else {
      setSelectedSecondaryYear(null);
    }

    setSelectedLesson(lesson);
    setInitialCardIndex(cardIndex);
  };

  // If onboarding is active (e.g. first startup with no profiles)
  if (isOnboardingOpen) {
    return (
      <ConversationalOnboarding
        onProfileCreated={handleProfileCreated}
        onCancel={profiles.length > 0 ? () => setIsOnboardingOpen(false) : undefined}
        existingProfilesCount={profiles.length}
      />
    );
  }

  // Determine dynamic level styling using getTheme
  const activeLevelCategory: EducationLevelCategory =
    activeProfile?.educationLevel ||
    (selectedLevelId === 'primary' || selectedLevelId === 'beg'
      ? 'primary'
      : selectedLevelId === 'middle' || selectedLevelId === 'int'
      ? 'middle'
      : selectedLevelId === 'secondary'
      ? 'secondary'
      : 'university');

  const currentTheme = getTheme(activeLevelCategory);

  const totalAvailableLessons = allLevels.reduce((acc, l) => acc + l.lessons.length, 0);
  const totalAvailableWords = allLevels.reduce(
    (acc, l) => acc + l.lessons.reduce((lAcc, les) => lAcc + les.items.length, 0),
    0
  );

  const activeFavorites = data.favorites.filter((id) => !isLegacyUniversityCardId(id));
  const isCardFocusMode = Boolean(selectedLevelId && selectedLesson && currentLevel && !isRhetoricOpen);

  return (
    <FennecProvider profileEducationLevel={activeProfile?.educationLevel}>
      <div
        className={`min-h-screen ${currentTheme.bgGradient} text-[#e0e0e0] flex flex-col justify-between selection:bg-[#c5a059]/30 selection:text-[#c5a059] relative overflow-x-hidden font-sans`}
        dir={languageMode === 'ar' ? 'rtl' : 'ltr'}
      >
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#c5a059]/5 rounded-full blur-[160px]" />
        <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-[#1a1a1a]/60 rounded-full blur-[120px]" />
      </div>

      <div className={`relative z-10 flex flex-col flex-1 ${isCardFocusMode ? 'justify-center py-4' : 'pb-12'}`}>
        {/* Persistent Header (hidden in isolated learning card mode) */}
        {!isCardFocusMode && (
          <Header
            stats={data.stats}
            favoritesCount={activeFavorites.length}
            activeProfile={activeProfile}
            languageMode={languageMode}
            onToggleLanguage={() => setLanguageMode((m) => (m === 'ar' ? 'en' : 'ar'))}
            onOpenProfileManager={() => setIsProfilesModalOpen(true)}
            onChangeLevel={() => setIsChangeLevelModalOpen(true)}
            onOpenProgressDashboard={() => setIsProgressDashboardOpen(true)}
            onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            onOpenFavorites={() => setIsFavoritesOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenStreak={() => setIsStreakModalOpen(true)}
            onOpenRhetoric={() => {
              audioMicGuard.stopAllSystemAudio();
              setIsRhetoricOpen(true);
            }}
            onReset={handleResetProgress}
          />
        )}

        {/* View Routing */}
        <main className={`flex-1 w-full mx-auto ${isCardFocusMode ? 'max-w-3xl flex items-center justify-center' : 'max-w-5xl'}`}>
          {isRhetoricOpen ? (
            <RhetoricSection
              activeProfile={activeProfile}
              onBack={() => {
                audioMicGuard.stopAllSystemAudio();
                setIsRhetoricOpen(false);
              }}
              onAwardPoints={(points, stars) => {
                updateActiveProfileData((prev) => ({
                  ...prev,
                  stats: {
                    ...prev.stats,
                    points: prev.stats.points + points,
                    stars: prev.stats.stars + stars
                  }
                }));
              }}
            />
          ) : (
            <>
          {!selectedLevelId && (
            <LevelSelector
              levels={allLevels}
              data={data}
              activeProfile={activeProfile}
              onChangeLevel={() => setIsChangeLevelModalOpen(true)}
              onOpenProgressDashboard={() => setIsProgressDashboardOpen(true)}
              onSelectLevel={(lvlId) => {
                setSelectedLevelId(lvlId);
                setSelectedMiddleYear(null);
                setSelectedSecondaryYear(null);
                setSelectedSecondaryUnit(null);
                setSelectedLesson(null);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {/* Middle School 4-Year Intermediate Selection Layer */}
          {selectedLevelId === 'middle' && !selectedMiddleYear && !selectedLesson && (
            <MiddleYearsSelector
              data={data}
              activeProfile={activeProfile}
              onSelectYear={(year) => setSelectedMiddleYear(year)}
              onBack={() => {
                setSelectedLevelId(null);
                setSelectedMiddleYear(null);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {/* Middle School 1AM, 2AM, 3AM, or 4AM Lessons */}
          {selectedLevelId === 'middle' && (selectedMiddleYear === '1AM' || selectedMiddleYear === '2AM' || selectedMiddleYear === '3AM' || selectedMiddleYear === '4AM') && !selectedLesson && currentLevel && (
            <LessonList
              level={currentLevel}
              data={data}
              activeProfile={activeProfile}
              middleYear={selectedMiddleYear}
              onBack={() => setSelectedMiddleYear(null)}
              onSelectLesson={(l) => {
                setSelectedLesson(l);
                setInitialCardIndex(0);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {/* Secondary School Year Selection Layer (1AS, 2AS, 3AS) */}
          {selectedLevelId === 'secondary' && !selectedSecondaryYear && !selectedLesson && (
            <SecondaryYearsSelector
              data={data}
              activeProfile={activeProfile}
              initialStream={selectedSecondaryStream}
              onSelectYear={(year, stream, unitId) => {
                setSelectedSecondaryYear(year);
                if (stream) setSelectedSecondaryStream(stream);
                if (unitId) setSelectedSecondaryUnit(unitId);
              }}
              onBack={() => {
                setSelectedLevelId(null);
                setSelectedSecondaryYear(null);
                setSelectedSecondaryUnit(null);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {/* Secondary School 1AS, 2AS, or 3AS Lessons */}
          {selectedLevelId === 'secondary' && selectedSecondaryYear && !selectedLesson && currentLevel && (
            <LessonList
              level={currentLevel}
              data={data}
              activeProfile={activeProfile}
              secondaryYear={selectedSecondaryYear}
              secondaryStream={selectedSecondaryStream}
              secondaryUnit={selectedSecondaryUnit}
              onSelectSecondaryStream={(stream) => {
                setSelectedSecondaryStream(stream);
                setSelectedSecondaryUnit(null);
              }}
              onSelectSecondaryUnit={(unitId) => setSelectedSecondaryUnit(unitId)}
              onBack={() => {
                setSelectedSecondaryYear(null);
                setSelectedSecondaryUnit(null);
              }}
              onSelectLesson={(l) => {
                setSelectedLesson(l);
                setInitialCardIndex(0);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {/* Other Levels (Primary, University) */}
          {selectedLevelId && selectedLevelId !== 'middle' && selectedLevelId !== 'secondary' && !selectedLesson && currentLevel && (
            <LessonList
              level={currentLevel}
              data={data}
              activeProfile={activeProfile}
              onBack={() => setSelectedLevelId(null)}
              onSelectLesson={(l) => {
                setSelectedLesson(l);
                setInitialCardIndex(0);
              }}
              onOpenAcademicGuide={() => setIsAcademicGuideOpen(true)}
            />
          )}

          {selectedLevelId && selectedLesson && currentLevel && (
            <FlashcardPlayer
              key={`${selectedLevelId}_${selectedLesson.id}_${initialCardIndex}`}
              level={currentLevel}
              lesson={selectedLesson}
              favorites={data.favorites}
              masteredCardIds={
                data.progress[`${selectedLevelId}_${selectedLesson.id}`]?.masteredCardIds || []
              }
              activeProfile={activeProfile}
              onBack={() => {
                audioMicGuard.stopAllSystemAudio();
                setSelectedLesson(null);
              }}
              onToggleFavorite={handleToggleFavorite}
              onCardMastered={handleCardMastered}
              onLessonComplete={handleLessonComplete}
            />
          )}
            </>
          )}
        </main>
      </div>

      {/* Footer (hidden in isolated learning card mode) */}
      {!isCardFocusMode && (
        <footer className="relative z-10 w-full py-4 text-center text-xs text-[#666] border-t border-[#1f1f1f] bg-[#050505] tracking-wide">
          <span>جميع الحقوق محفوظة للمنصة الأكاديمية • أكاديمية أبطال ديجيتال (لسان) • </span>
          <button
            onClick={() => setIsAcademicGuideOpen(true)}
            className="text-[#c5a059] hover:text-[#d4af37] hover:underline inline-block font-serif font-medium cursor-pointer"
          >
            المركز الجامعي شريف بوشوشة — أفلو (LMD MESRS)
          </button>
        </footer>
      )}

      {/* Modals & Dialogs */}
      {activeProfile && (
        <ChangeLevelModal
          isOpen={isChangeLevelModalOpen}
          onClose={() => setIsChangeLevelModalOpen(false)}
          activeProfile={activeProfile}
          onUpdateLevel={handleUpdateProfileLevel}
        />
      )}

      {activeProfile && (
        <ProgressDashboardModal
          isOpen={isProgressDashboardOpen}
          onClose={() => setIsProgressDashboardOpen(false)}
          profile={activeProfile}
          totalAvailableLessons={totalAvailableLessons}
          totalAvailableWords={totalAvailableWords}
        />
      )}

      <StudentProfilesModal
        isOpen={isProfilesModalOpen}
        onClose={() => setIsProfilesModalOpen(false)}
        profiles={profiles}
        activeProfileId={activeProfileId}
        onSelectProfile={handleSelectProfile}
        onAddNewProfile={() => {
          setIsProfilesModalOpen(false);
          setIsOnboardingOpen(true);
        }}
        onDeleteProfile={handleDeleteProfile}
        onImportProfile={handleImportProfile}
      />

      <AcademicGuideModal
        isOpen={isAcademicGuideOpen}
        onClose={() => setIsAcademicGuideOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        levels={allLevels}
        onOpenLessonWithCard={handleOpenLessonWithCard}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={data.favorites}
        levels={allLevels}
        onRemoveFavorite={handleToggleFavorite}
        onOpenLessonWithCard={handleOpenLessonWithCard}
      />

      <StreakCelebrationModal
        isOpen={isStreakModalOpen}
        streak={data.stats.streak}
        bonusPoints={30}
        onClose={() => setIsStreakModalOpen(false)}
        onSimulateIncrement={() => {
          updateActiveProfileData((prev) => ({
            ...prev,
            stats: {
              ...prev.stats,
              streak: prev.stats.streak + 1,
              points: prev.stats.points + 30
            }
          }));
        }}
      />
        <FennecDock />
      </div>
    </FennecProvider>
  );
}
