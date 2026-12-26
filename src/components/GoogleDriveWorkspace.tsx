import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileImage,
  FileText,
  Folder,
  FolderPlus,
  HardDrive,
  History,
  Home,
  Loader2,
  LogOut,
  Pencil,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
  Users,
  X
} from 'lucide-react';
import { LanguageMode, StudentProfile } from '../types';
import { DEFAULT_LOGIN_HINT } from '../services/googleDriveAuth';
import {
  ALL_PROFILES_BACKUP_FILENAME,
  ALL_PROFILES_BUNDLE_FORMAT,
  AllProfilesBackupBundle,
  DriveAbout,
  DriveApiError,
  DriveFile,
  FOLDER_MIME_TYPE,
  LISAN_BACKUP_FOLDER_NAME,
  createDriveFolder,
  deleteDriveFilePermanently,
  downloadDriveFile,
  findFileByNameInFolder,
  findOrCreateFolder,
  getDriveAbout,
  listDriveFiles,
  listLisanBackupFiles,
  parseLisanBackupJson,
  readDriveFileText,
  renameDriveFile,
  trashDriveFile,
  updateDriveFileContent,
  uploadDriveFile
} from '../services/googleDriveApi';

interface GoogleDriveWorkspaceProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  isCheckingAuth: boolean;
  needsAuth: boolean;
  user: User | null;
  accessToken: string | null;
  isLoggingIn: boolean;
  authNotice: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onSessionExpired: (message?: string) => void;
  profiles: StudentProfile[];
  activeProfile: StudentProfile | null;
  favorites: string[];
  onImportProfile: (profile: StudentProfile) => void;
  onImportMultipleProfiles: (profiles: StudentProfile[]) => void;
}

type DriveFilter = 'all' | 'folders' | 'documents' | 'json' | 'media';

interface BreadcrumbItem {
  id: string;
  name: string;
}

interface PendingConfirmAction {
  title: string;
  description: string;
  confirmLabel: string;
  tone: 'danger' | 'warning';
  items: string[];
  execute: () => Promise<void>;
}

function formatBytes(bytesInput?: string): string {
  if (!bytesInput) return '—';
  const bytes = Number(bytesInput);
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / Math.pow(1024, idx);
  return `${val >= 10 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}

function formatDate(iso?: string, isArabic = true): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat(isArabic ? 'ar-DZ' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function isPreviewableText(file: DriveFile): boolean {
  const mime = file.mimeType || '';
  return (
    mime === 'application/json' ||
    mime.startsWith('text/') ||
    mime === 'application/vnd.google-apps.document' ||
    mime === 'application/vnd.google-apps.spreadsheet' ||
    mime === 'application/vnd.google-apps.presentation' ||
    file.name.endsWith('.json') ||
    file.name.endsWith('.txt') ||
    file.name.endsWith('.md') ||
    file.name.endsWith('.csv')
  );
}

function isDirectlyEditableText(file: DriveFile): boolean {
  const mime = file.mimeType || '';
  return (
    mime === 'application/json' ||
    mime.startsWith('text/') ||
    file.name.endsWith('.json') ||
    file.name.endsWith('.txt') ||
    file.name.endsWith('.md')
  );
}

function getFileIcon(file: DriveFile) {
  if (file.mimeType === FOLDER_MIME_TYPE) {
    return <Folder className="w-5 h-5 text-[#c5a059] fill-[#c5a059]/20" />;
  }
  if (file.mimeType === 'application/json' || file.name.endsWith('.json')) {
    return <FileCode2 className="w-5 h-5 text-emerald-400" />;
  }
  if (file.mimeType?.startsWith('image/') || file.mimeType?.startsWith('video/')) {
    return <FileImage className="w-5 h-5 text-sky-400" />;
  }
  return <FileText className="w-5 h-5 text-neutral-300" />;
}

export const GoogleDriveWorkspace: React.FC<GoogleDriveWorkspaceProps> = ({
  isOpen,
  onClose,
  languageMode,
  isCheckingAuth,
  needsAuth,
  user,
  accessToken,
  isLoggingIn,
  authNotice,
  onSignIn,
  onSignOut,
  onSessionExpired,
  profiles,
  activeProfile,
  favorites,
  onImportProfile,
  onImportMultipleProfiles
}) => {
  const isArabic = languageMode === 'ar';


  const [about, setAbout] = useState<DriveAbout | null>(null);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isBusyAction, setIsBusyAction] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: 'root', name: isArabic ? 'ملفاتي (My Drive)' : 'My Drive' }
  ]);
  const currentFolder = breadcrumbs[breadcrumbs.length - 1];

  const [searchInput, setSearchInput] = useState('');
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [filter, setFilter] = useState<DriveFilter>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Sub-modals
  const [isCreateFolderOpen, setIsCreateFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const [renameTarget, setRenameTarget] = useState<DriveFile | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const [previewTarget, setPreviewTarget] = useState<DriveFile | null>(null);
  const [previewText, setPreviewText] = useState('');
  const [previewDraft, setPreviewDraft] = useState('');
  const [isEditingPreview, setIsEditingPreview] = useState(false);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);
  const [isLoadingBackups, setIsLoadingBackups] = useState(false);
  const [backupFiles, setBackupFiles] = useState<DriveFile[]>([]);

  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmAction | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleApiError = useCallback(
    (err: unknown) => {
      if (err instanceof DriveApiError && err.status === 401) {
        onSessionExpired(
          isArabic
            ? 'انتهت صلاحية جلسة Google Drive. يرجى إعادة تسجيل الدخول للمتابعة.'
            : 'Your Google Drive session expired. Please sign in with Google again.'
        );
        return;
      }
      const message =
        err instanceof Error
          ? err.message
          : isArabic
          ? 'حدث خطأ أثناء الاتصال بـ Google Drive.'
          : 'An error occurred while communicating with Google Drive.';
      setApiError(message);
    },
    [isArabic, onSessionExpired]
  );

  const loadDriveData = useCallback(
    async (opts?: { pageToken?: string; append?: boolean }) => {
      if (!accessToken || needsAuth) return;
      if (opts?.append) {
        setIsLoadingMore(true);
      } else {
        setIsLoadingFiles(true);
      }
      setApiError(null);

      try {
        const [filesRes, aboutRes] = await Promise.all([
          listDriveFiles({
            accessToken,
            folderId: currentFolder.id,
            searchQuery: activeSearchQuery,
            filter,
            pageToken: opts?.pageToken
          }),
          !opts?.append && !about ? getDriveAbout(accessToken) : Promise.resolve(about)
        ]);

        if (aboutRes) setAbout(aboutRes);
        setNextPageToken(filesRes.nextPageToken);
        setFiles((prev) =>
          opts?.append ? [...prev, ...(filesRes.files || [])] : filesRes.files || []
        );
        if (!opts?.append) {
          setSelectedIds([]);
        }
      } catch (err) {
        handleApiError(err);
      } finally {
        setIsLoadingFiles(false);
        setIsLoadingMore(false);
      }
    },
    [accessToken, needsAuth, currentFolder.id, activeSearchQuery, filter, about, handleApiError]
  );

  useEffect(() => {
    if (isOpen && accessToken && !needsAuth) {
      loadDriveData();
    }
  }, [isOpen, accessToken, needsAuth, currentFolder.id, activeSearchQuery, filter, loadDriveData]);

  useEffect(() => {
    if (needsAuth) {
      setFiles([]);
      setAbout(null);
      setSelectedIds([]);
      setPreviewTarget(null);
      setIsRestoreModalOpen(false);
      setBackupFiles([]);
      setPendingConfirm(null);
    }
  }, [needsAuth]);

  const detectedBackup = useMemo(() => {
    if (!previewTarget || !previewText) return null;
    return parseLisanBackupJson(previewText);
  }, [previewTarget, previewText]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => {
      setStatusBanner((prev) => (prev === msg ? null : prev));
    }, 5000);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearchQuery(searchInput.trim());
  };

  const handleOpenFolder = (folder: DriveFile) => {
    setSearchInput('');
    setActiveSearchQuery('');
    setBreadcrumbs((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleBreadcrumbClick = (index: number) => {
    setSearchInput('');
    setActiveSearchQuery('');
    setBreadcrumbs((prev) => prev.slice(0, index + 1));
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken || !newFolderName.trim()) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      await createDriveFolder(accessToken, newFolderName.trim(), currentFolder.id);
      setNewFolderName('');
      setIsCreateFolderOpen(false);
      showToast(
        isArabic ? 'تم إنشاء المجلد بنجاح في Google Drive.' : 'Folder created in Google Drive.'
      );
      await loadDriveData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleUploadSelectedFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles: File[] = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (!accessToken || selectedFiles.length === 0) return;

    setIsBusyAction(true);
    setApiError(null);
    try {
      for (const localFile of selectedFiles) {
        const existing = await findFileByNameInFolder(
          accessToken,
          localFile.name,
          currentFolder.id
        );
        if (existing) {
          setIsBusyAction(false);
          setPendingConfirm({
            title: isArabic ? 'تأكيد استبدال ملف موجود' : 'Confirm Overwriting Existing File',
            description: isArabic
              ? `يوجد ملف بنفس الاسم "${localFile.name}" في هذا المجلد. هل تريد تحديث محتواه بالملف الجديد؟`
              : `A file named "${localFile.name}" already exists in this folder. Replace its contents with the uploaded file?`,
            confirmLabel: isArabic ? 'تأكيد التحديث' : 'Confirm Update',
            tone: 'warning',
            items: [
              `${localFile.name} · ${formatDate(existing.modifiedTime, isArabic)} · ${formatBytes(existing.size)}`
            ],
            execute: async () => {
              await updateDriveFileContent(
                accessToken,
                existing.id,
                localFile,
                localFile.type || 'application/octet-stream'
              );
              showToast(
                isArabic
                  ? `تم تحديث "${localFile.name}" على Google Drive.`
                  : `Updated "${localFile.name}" on Google Drive.`
              );
              await loadDriveData();
            }
          });
          return;
        }

        await uploadDriveFile(accessToken, {
          name: localFile.name,
          mimeType: localFile.type || 'application/octet-stream',
          content: localFile,
          parentId: currentFolder.id
        });
      }

      showToast(
        isArabic
          ? `تم رفع ${selectedFiles.length} ملف(ات) إلى Google Drive.`
          : `Uploaded ${selectedFiles.length} file(s) to Google Drive.`
      );
      await loadDriveData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleBackupAllProfiles = async () => {
    if (!accessToken || profiles.length === 0) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      const backupFolder = await findOrCreateFolder(
        accessToken,
        LISAN_BACKUP_FOLDER_NAME,
        'root'
      );
      const bundle: AllProfilesBackupBundle = {
        format: ALL_PROFILES_BUNDLE_FORMAT,
        exportedAt: new Date().toISOString(),
        profilesCount: profiles.length,
        profiles
      };
      const payload = JSON.stringify(bundle, null, 2);
      const existing = await findFileByNameInFolder(
        accessToken,
        ALL_PROFILES_BACKUP_FILENAME,
        backupFolder.id
      );

      if (existing) {
        setIsBusyAction(false);
        setPendingConfirm({
          title: isArabic
            ? 'تأكيد استبدال نسخة جميع الطلاب على Drive'
            : 'Confirm Overwriting All-Students Backup',
          description: isArabic
            ? `توجد نسخة سابقة لجميع الطلاب في مجلد ${LISAN_BACKUP_FOLDER_NAME}. هل تريد استبدالها بالبيانات الحالية (${profiles.length} حساب طالب)؟`
            : `An existing all-students backup was found in "${LISAN_BACKUP_FOLDER_NAME}". Replace it with the current data (${profiles.length} profile(s))?`,
          confirmLabel: isArabic ? 'تأكيد الاستبدال والحفظ' : 'Confirm Overwrite',
          tone: 'warning',
          items: [
            `${ALL_PROFILES_BACKUP_FILENAME}`,
            `${isArabic ? 'آخر تعديل سابق:' : 'Previous update:'} ${formatDate(existing.modifiedTime, isArabic)}`,
            `${isArabic ? 'الحجم السابق:' : 'Previous size:'} ${formatBytes(existing.size)}`
          ],
          execute: async () => {
            await updateDriveFileContent(accessToken, existing.id, payload, 'application/json');
            showToast(
              isArabic
                ? `تم تحديث نسخة جميع الطلاب (${profiles.length} حساب) في Google Drive.`
                : `Updated all-students backup (${profiles.length} profile(s)) on Google Drive.`
            );
            await loadDriveData();
          }
        });
        return;
      }

      await uploadDriveFile(accessToken, {
        name: ALL_PROFILES_BACKUP_FILENAME,
        mimeType: 'application/json',
        content: payload,
        parentId: backupFolder.id
      });
      showToast(
        isArabic
          ? `تم حفظ جميع الطلاب (${profiles.length} حساب) داخل مجلد ${LISAN_BACKUP_FOLDER_NAME}.`
          : `Saved all ${profiles.length} student profile(s) to ${LISAN_BACKUP_FOLDER_NAME}.`
      );
      await loadDriveData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleBackupActiveProfile = async () => {
    if (!accessToken || !activeProfile) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      const backupFolder = await findOrCreateFolder(
        accessToken,
        LISAN_BACKUP_FOLDER_NAME,
        'root'
      );
      const safeName = activeProfile.name.replace(/[^\p{L}\p{N}_-]+/gu, '_');
      const fileName = `lisan_backup_${safeName || activeProfile.id}.json`;
      const payload = JSON.stringify(activeProfile, null, 2);

      const existing = await findFileByNameInFolder(accessToken, fileName, backupFolder.id);
      if (existing) {
        setIsBusyAction(false);
        setPendingConfirm({
          title: isArabic ? 'تأكيد تحديث نسخة الطالب على Drive' : 'Confirm Backup Overwrite',
          description: isArabic
            ? `توجد نسخة احتياطية سابقة للطالب "${activeProfile.name}" في مجلد ${LISAN_BACKUP_FOLDER_NAME}. هل تريد استبدالها بأحدث تقدم؟`
            : `An existing backup "${fileName}" was found in "${LISAN_BACKUP_FOLDER_NAME}". Overwrite it with the latest student progress?`,
          confirmLabel: isArabic ? 'تأكيد الاستبدال والحفظ' : 'Confirm Overwrite',
          tone: 'warning',
          items: [
            fileName,
            `${isArabic ? 'آخر تعديل سابق:' : 'Previous update:'} ${formatDate(existing.modifiedTime, isArabic)}`,
            `${isArabic ? 'الحجم السابق:' : 'Previous size:'} ${formatBytes(existing.size)}`
          ],
          execute: async () => {
            await updateDriveFileContent(accessToken, existing.id, payload, 'application/json');
            showToast(
              isArabic
                ? `تم تحديث النسخة الاحتياطية "${fileName}" بنجاح.`
                : `Backup "${fileName}" updated successfully.`
            );
            await loadDriveData();
          }
        });
        return;
      }

      await uploadDriveFile(accessToken, {
        name: fileName,
        mimeType: 'application/json',
        content: payload,
        parentId: backupFolder.id
      });
      showToast(
        isArabic
          ? `تم حفظ نسخة الطالب "${activeProfile.name}" داخل مجلد ${LISAN_BACKUP_FOLDER_NAME}.`
          : `Saved "${activeProfile.name}" backup to ${LISAN_BACKUP_FOLDER_NAME}.`
      );
      await loadDriveData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleOpenRestoreModal = async () => {
    if (!accessToken) return;
    setIsRestoreModalOpen(true);
    setIsLoadingBackups(true);
    setApiError(null);
    try {
      const { files: found } = await listLisanBackupFiles(accessToken);
      setBackupFiles(found);
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsLoadingBackups(false);
    }
  };

  const handleSelectBackupToRestore = async (file: DriveFile) => {
    if (!accessToken) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      const raw = await readDriveFileText(accessToken, file);
      const parsed = parseLisanBackupJson(raw);
      if (!parsed) {
        setApiError(
          isArabic
            ? `الملف "${file.name}" لا يحتوي على بنية نسخة احتياطية صالحة لمنصة لسان.`
            : `The file "${file.name}" does not contain a valid Lisan Academy backup.`
        );
        return;
      }

      const incoming = parsed.profiles as StudentProfile[];
      setIsRestoreModalOpen(false);
      setPendingConfirm({
        title: isArabic
          ? parsed.kind === 'bundle'
            ? `استعادة ${incoming.length} حسابات طلاب من Drive؟`
            : `استعادة ملف الطالب "${incoming[0].name}"؟`
          : parsed.kind === 'bundle'
          ? `Restore ${incoming.length} student profile(s) from Drive?`
          : `Restore student profile "${incoming[0].name}"?`,
        description: isArabic
          ? 'سيتم دمج أو تحديث بيانات الطلاب المطابقة على هذا الجهاز باستخدام النسخة المختارة من Google Drive. الحسابات غير الموجودة في النسخة ستبقى محفوظة.'
          : 'Matching student profiles on this device will be updated from the selected Drive backup. Other local profiles will be kept.',
        confirmLabel: isArabic ? 'تأكيد الاستعادة الآن' : 'Confirm Restore',
        tone: 'warning',
        items: [
          `${file.name} · ${formatDate(file.modifiedTime, isArabic)}`,
          ...incoming.map(
            (p) => `${p.name} · ${p.stats?.points ?? 0} ${isArabic ? 'نقطة' : 'pts'}`
          )
        ],
        execute: async () => {
          if (parsed.kind === 'bundle') {
            onImportMultipleProfiles(incoming);
          } else {
            onImportProfile(incoming[0]);
          }
          showToast(
            isArabic
              ? `تمت استعادة ${incoming.length} حساب طالب بنجاح من Google Drive.`
              : `Restored ${incoming.length} student profile(s) from Google Drive.`
          );
        }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleSaveStudySummary = async () => {
    if (!accessToken || !activeProfile) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      const backupFolder = await findOrCreateFolder(
        accessToken,
        LISAN_BACKUP_FOLDER_NAME,
        'root'
      );
      const timestamp = new Date().toISOString().slice(0, 10);
      const fileName = `lisan_study_summary_${timestamp}.txt`;
      const completedCount = Object.values(activeProfile.progress || {}).filter(
        (p) => (p as { completed?: boolean })?.completed
      ).length;
      const summaryText = [
        'LISAN ACADEMY — STUDENT STUDY SUMMARY',
        '====================================',
        `Student: ${activeProfile.name}`,
        `Education Level: ${activeProfile.educationLevel}`,
        `English Level: ${activeProfile.englishLevel}`,
        `Points: ${activeProfile.stats.points}`,
        `Stars: ${activeProfile.stats.stars}`,
        `Completed Lessons: ${completedCount}`,
        `Streak: ${activeProfile.stats.streak} day(s)`,
        `Favorite Cards Count: ${favorites.length}`,
        `Exported At: ${new Date().toISOString()}`,
        '',
        favorites.length > 0
          ? 'Favorite Card IDs:\n' + favorites.map((id) => `- ${id}`).join('\n')
          : 'No favorite cards saved yet.'
      ].join('\n');

      const existing = await findFileByNameInFolder(accessToken, fileName, backupFolder.id);
      if (existing) {
        setIsBusyAction(false);
        setPendingConfirm({
          title: isArabic ? 'تأكيد تحديث ملخص الدراسة' : 'Confirm Updating Study Summary',
          description: isArabic
            ? `يوجد ملخص دراسة بتاريخ اليوم (${fileName}) في Google Drive. هل تريد استبدال محتواه؟`
            : `Today's study summary "${fileName}" already exists in Google Drive. Replace its contents?`,
          confirmLabel: isArabic ? 'تأكيد التحديث' : 'Confirm Update',
          tone: 'warning',
          items: [
            `${fileName} · ${formatDate(existing.modifiedTime, isArabic)} · ${formatBytes(existing.size)}`
          ],
          execute: async () => {
            await updateDriveFileContent(accessToken, existing.id, summaryText, 'text/plain');
            showToast(
              isArabic ? 'تم تحديث ملخص الدراسة على Drive.' : 'Study summary updated on Drive.'
            );
            await loadDriveData();
          }
        });
        return;
      }

      await uploadDriveFile(accessToken, {
        name: fileName,
        mimeType: 'text/plain',
        content: summaryText,
        parentId: backupFolder.id
      });
      showToast(
        isArabic
          ? `تم حفظ ملخص الدراسة (${fileName}) على Google Drive.`
          : `Saved study summary (${fileName}) to Google Drive.`
      );
      await loadDriveData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleOpenPreview = async (file: DriveFile) => {
    if (!accessToken) return;
    setPreviewTarget(file);
    setPreviewText('');
    setPreviewDraft('');
    setIsEditingPreview(false);
    setIsLoadingPreview(true);
    setApiError(null);
    try {
      const text = await readDriveFileText(accessToken, file);
      setPreviewText(text);
      setPreviewDraft(text);
    } catch (err) {
      handleApiError(err);
      setPreviewTarget(null);
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const handleRequestImportFromPreview = () => {
    if (!detectedBackup || !previewTarget) return;
    const incoming = detectedBackup.profiles as StudentProfile[];
    const fileName = previewTarget.name;
    setPendingConfirm({
      title: isArabic
        ? detectedBackup.kind === 'bundle'
          ? `تأكيد استيراد ${incoming.length} حسابات طلاب؟`
          : `تأكيد استيراد الطالب "${incoming[0].name}"؟`
        : detectedBackup.kind === 'bundle'
        ? `Confirm importing ${incoming.length} student profile(s)?`
        : `Confirm importing "${incoming[0].name}"?`,
      description: isArabic
        ? 'سيتم تحديث أو إضافة البيانات الموجودة في هذا الملف إلى منصة لسان على هذا الجهاز.'
        : 'Profiles from this backup file will be merged or updated on this device.',
      confirmLabel: isArabic ? 'تأكيد الاستيراد' : 'Confirm Import',
      tone: 'warning',
      items: [fileName, ...incoming.map((p) => p.name)],
      execute: async () => {
        if (detectedBackup.kind === 'bundle') {
          onImportMultipleProfiles(incoming);
        } else {
          onImportProfile(incoming[0]);
        }
        setPreviewTarget(null);
        showToast(
          isArabic
            ? `تم استيراد ${incoming.length} حساب طالب إلى منصة لسان بنجاح.`
            : `Imported ${incoming.length} student profile(s) into Lisan.`
        );
      }
    });
  };

  const handleRequestSavePreviewEdit = () => {
    if (!accessToken || !previewTarget) return;
    const target = previewTarget;
    setPendingConfirm({
      title: isArabic ? 'تأكيد حفظ التعديلات على الملف' : 'Confirm Updating File Content',
      description: isArabic
        ? `هل أنت متأكد من رغبتك في تحديث محتوى الملف "${target.name}" على Google Drive؟ سيتم استبدال المحتوى السابق.`
        : `Update the contents of "${target.name}" in Google Drive? This will overwrite the existing file content.`,
      confirmLabel: isArabic ? 'حفظ التغييرات' : 'Confirm Save',
      tone: 'warning',
      items: [target.name],
      execute: async () => {
        const mime =
          target.mimeType && target.mimeType !== ''
            ? target.mimeType
            : target.name.endsWith('.json')
            ? 'application/json'
            : 'text/plain';
        await updateDriveFileContent(accessToken, target.id, previewDraft, mime);
        setPreviewText(previewDraft);
        setIsEditingPreview(false);
        showToast(
          isArabic ? `تم تحديث الملف "${target.name}" بنجاح.` : `Updated "${target.name}".`
        );
        await loadDriveData();
      }
    });
  };

  const handleDownload = async (file: DriveFile) => {
    if (!accessToken) return;
    setIsBusyAction(true);
    setApiError(null);
    try {
      await downloadDriveFile(accessToken, file);
      showToast(isArabic ? `بدأ تنزيل "${file.name}".` : `Downloaded "${file.name}".`);
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleSubmitRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken || !renameTarget || !renameValue.trim()) return;
    const target = renameTarget;
    const nextName = renameValue.trim();
    if (nextName === target.name) {
      setRenameTarget(null);
      return;
    }

    setRenameTarget(null);
    setPendingConfirm({
      title: isArabic ? 'تأكيد إعادة التسمية' : 'Confirm Rename',
      description: isArabic
        ? `هل تريد تغيير اسم الملف من "${target.name}" إلى "${nextName}"؟`
        : `Rename "${target.name}" to "${nextName}" in Google Drive?`,
      confirmLabel: isArabic ? 'تأكيد التسمية' : 'Confirm Rename',
      tone: 'warning',
      items: [`${target.name} → ${nextName}`],
      execute: async () => {
        await renameDriveFile(accessToken, target.id, nextName);
        showToast(
          isArabic ? `تمت إعادة التسمية إلى "${nextName}".` : `Renamed to "${nextName}".`
        );
        await loadDriveData();
      }
    });
  };

  const requestTrashFiles = (targets: DriveFile[]) => {
    if (!accessToken || targets.length === 0) return;
    setPendingConfirm({
      title: isArabic
        ? `نقل ${targets.length} ملف(ات) إلى سلة المهملات`
        : `Move ${targets.length} file(s) to Trash?`,
      description: isArabic
        ? 'سيتم نقل العناصر المحددة إلى سلة مهملات Google Drive الخاصة بك.'
        : 'The selected item(s) will be moved to your Google Drive trash.',
      confirmLabel: isArabic ? 'نقل إلى السلة' : 'Move to Trash',
      tone: 'danger',
      items: targets.map((f) => f.name),
      execute: async () => {
        for (const item of targets) {
          await trashDriveFile(accessToken, item.id);
        }
        showToast(
          isArabic
            ? `تم نقل ${targets.length} عنصر(عناصر) إلى سلة المهملات.`
            : `Moved ${targets.length} item(s) to trash.`
        );
        await loadDriveData();
      }
    });
  };

  const requestPermanentDeleteFiles = (targets: DriveFile[]) => {
    if (!accessToken || targets.length === 0) return;
    setPendingConfirm({
      title: isArabic
        ? `حذف ${targets.length} ملف(ات) نهائياً؟`
        : `Permanently delete ${targets.length} file(s)?`,
      description: isArabic
        ? 'هذا الإجراء نهائي ولا يمكن التراجع عنه وسيحذف العناصر من Google Drive بشكل دائم.'
        : 'This action cannot be undone and will permanently delete the selected item(s) from Google Drive.',
      confirmLabel: isArabic ? 'حذف نهائي' : 'Delete Permanently',
      tone: 'danger',
      items: targets.map((f) => f.name),
      execute: async () => {
        for (const item of targets) {
          await deleteDriveFilePermanently(accessToken, item.id);
        }
        showToast(
          isArabic
            ? `تم حذف ${targets.length} عنصر(عناصر) نهائياً.`
            : `Permanently deleted ${targets.length} item(s).`
        );
        await loadDriveData();
      }
    });
  };

  const toggleSelectFile = (fileId: string) => {
    setSelectedIds((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    );
  };

  const selectedFiles = files.filter((f) => selectedIds.includes(f.id));

  const quotaUsed = Number(about?.storageQuota?.usage || 0);
  const quotaLimit = Number(about?.storageQuota?.limit || 0);
  const quotaPercent = quotaLimit > 0 ? Math.min(100, Math.round((quotaUsed / quotaLimit) * 100)) : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-[#0b0b0b] border border-[#c5a059]/45 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#222] bg-[#101010]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#16140f] border border-[#c5a059]/50 flex items-center justify-center text-[#c5a059]">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-white">
                {isArabic ? 'مساحة Google Drive الأكاديمية' : 'Google Drive Workspace'}
              </h2>
              <p className="text-xs text-[#888]">
                {!needsAuth && !isCheckingAuth
                  ? isArabic
                    ? `متصل · ${about?.user?.emailAddress || user?.email || 'Google Account'}`
                    : `Connected · ${about?.user?.emailAddress || user?.email || 'Google Account'}`
                  : isArabic
                  ? 'غير متصل · اربط حساب Google لحفظ واستعادة تقدم الطلاب'
                  : 'Not connected · Sign in with Google to back up student progress'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!needsAuth && !isCheckingAuth && (
              <button
                type="button"
                onClick={onSignOut}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-rose-500/50 text-xs text-neutral-300 hover:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isArabic ? 'تسجيل الخروج' : 'Sign out'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-xs text-[#aaa] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" />
              <span>{isArabic ? 'إغلاق' : 'Close'}</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Checking Auth Spinner */}
          {isCheckingAuth && (
            <div className="py-20 flex flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="w-8 h-8 text-[#c5a059] animate-spin" />
              <p className="text-sm text-neutral-300 font-serif">
                {isArabic ? 'جاري التحقق من حالة اتصال Google...' : 'Checking Google connection...'}
              </p>
            </div>
          )}

          {/* Signed-Out Landing / Connect Screen */}
          {!isCheckingAuth && needsAuth && (
            <div className="max-w-2xl mx-auto my-6 p-6 sm:p-8 rounded-3xl bg-[#11110e] border border-[#c5a059]/35 text-center space-y-6">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#1a170f] border border-[#c5a059]/45 flex items-center justify-center text-[#c5a059]">
                <Cloud className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-white">
                  {isArabic ? 'ربط منصة لسان مع Google Drive' : 'Connect Lisan with Google Drive'}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg mx-auto">
                  {isArabic
                    ? 'سجّل الدخول بحسابك في Google لحفظ واستعادة تقدم جميع الطلاب داخل مجلد Lisan Academy Backups وتصفح ملفاتك الدراسية بإذنك المباشر.'
                    : 'Sign in with Google to back up and restore student progress inside Lisan Academy Backups and manage your Drive files with your permission.'}
                </p>
              </div>

              {/* 3-Step Simple Guide */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-start border-y border-[#242424] py-5">
                <div className="space-y-1">
                  <div className="text-xs font-serif font-bold text-[#c5a059] tabular-nums">
                    {isArabic ? '01. اضغط زر الدخول' : '01. Click Sign In'}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {isArabic
                      ? 'ستفتح نافذة Google الرسمية لاختيار بريدك والموافقة على الصلاحية.'
                      : 'Google opens a secure pop-up to pick your account and grant access.'}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-serif font-bold text-[#c5a059] tabular-nums">
                    {isArabic ? '02. وافق على الربط' : '02. Approve Access'}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {isArabic
                      ? 'اختر بريدك واسمح لمنصة لسان بالوصول إلى Drive على هذا الجهاز.'
                      : 'Choose your email and approve Google Drive permission.'}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-serif font-bold text-[#c5a059] tabular-nums">
                    {isArabic ? '03. احفظ واستعد بسهولة' : '03. Back Up & Restore'}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {isArabic
                      ? 'اضغط زر الحفظ لتخزين تقدم الطلاب مع تأكيد واضح قبل أي استبدال.'
                      : 'Save student profiles in one click with confirmation before overwriting.'}
                  </p>
                </div>
              </div>

              {/* Locked Owner Account Notice */}
              <div className="inline-flex items-center gap-2 text-xs text-neutral-200 px-3.5 py-2 rounded-xl bg-[#161616] border border-[#c5a059]/40">
                <span>
                  {isArabic ? 'حساب الحفظ التلقائي المقفل (لا يمكن تغييره):' : 'Locked auto-save owner account:'}{' '}
                  <span className="font-mono text-[#c5a059] font-bold" dir="ltr">
                    {DEFAULT_LOGIN_HINT}
                  </span>
                </span>
              </div>

              {authNotice && (
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-700/50 text-xs text-amber-200 flex items-start gap-2 text-start">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{authNotice}</span>
                </div>
              )}

              {/* Official Google Sign-In Button (Owner Account Only) */}
              <div className="flex flex-col items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSignIn()}
                  disabled={isLoggingIn}
                  className="gsi-material-button inline-flex items-center justify-center h-11 px-5 rounded-full bg-white hover:bg-[#f8f9fa] active:bg-[#e8eaed] border border-[#747775] text-[#1f1f1f] text-sm font-medium tracking-[0.25px] shadow-md transition-all disabled:opacity-60 cursor-pointer"
                >
                  <div className="gsi-material-button-state" />
                  <div className="gsi-material-button-content-wrapper flex items-center gap-3">
                    <div className="gsi-material-button-icon w-5 h-5 shrink-0">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents whitespace-nowrap">
                      {isLoggingIn
                        ? isArabic
                          ? 'جاري تسجيل الدخول...'
                          : 'Signing in...'
                        : 'Sign in with Google'}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Authenticated Drive Workspace */}
          {!isCheckingAuth && !needsAuth && (
            <>
              {/* Account + Quota + One-Click Backup & Restore Strip */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Connected Account & Quota */}
                <div className="lg:col-span-4 p-4 rounded-2xl bg-[#121212] border border-[#242424] flex flex-col justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {about?.user?.photoLink || user?.photoURL ? (
                      <img
                        src={about?.user?.photoLink || user?.photoURL || ''}
                        alt={about?.user?.displayName || user?.displayName || 'Google User'}
                        className="w-10 h-10 rounded-full border border-[#c5a059]/40 object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#c5a059] font-bold shrink-0">
                        {(user?.displayName || user?.email || 'G').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-serif font-bold text-white truncate">
                        {about?.user?.displayName || user?.displayName || 'Google Account'}
                      </div>
                      <div className="text-xs text-[#888] truncate" dir="ltr">
                        {about?.user?.emailAddress || user?.email}
                      </div>
                    </div>
                  </div>

                  {about?.storageQuota && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-[#999] tabular-nums">
                        <span>{isArabic ? 'مساحة التخزين' : 'Drive Storage'}</span>
                        <span dir="ltr">
                          {formatBytes(about.storageQuota.usage)}
                          {about.storageQuota.limit
                            ? ` / ${formatBytes(about.storageQuota.limit)}`
                            : ''}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#1e1e1e] overflow-hidden">
                        <div
                          className="h-full bg-[#c5a059] transition-all"
                          style={{ width: `${quotaPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* One-Click Lisan Backup & Restore */}
                <div className="lg:col-span-8 p-4 rounded-2xl bg-[#15120b] border border-[#c5a059]/35 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-sm font-serif font-bold text-[#c5a059]">
                      {isArabic
                        ? 'نسخ احتياطي سريع بضغطة واحدة (Lisan Academy Backups)'
                        : 'One-Click Student Backup & Restore (Lisan Academy Backups)'}
                    </div>
                    <p className="text-xs text-[#aaa] mt-1 tabular-nums">
                      {isArabic
                        ? `عدد الحسابات على الجهاز: ${profiles.length} · الطالب النشط: ${activeProfile?.name || '—'} · المفضلة: ${favorites.length}`
                        : `Local profiles: ${profiles.length} · Active: ${activeProfile?.name || '—'} · Favorites: ${favorites.length}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={profiles.length === 0 || isBusyAction}
                      onClick={handleBackupAllProfiles}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {isArabic
                          ? `حفظ جميع الطلاب (${profiles.length})`
                          : `Back Up All Students (${profiles.length})`}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!activeProfile || isBusyAction}
                      onClick={handleBackupActiveProfile}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181818] border border-[#c5a059]/45 hover:border-[#c5a059] text-white hover:text-[#c5a059] text-xs font-medium transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      <Save className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>{isArabic ? 'حفظ الطالب النشط فقط' : 'Back Up Active Student'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusyAction}
                      onClick={handleOpenRestoreModal}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#c5a059] text-[#e5d2a4] hover:text-white text-xs font-medium transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      <History className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>{isArabic ? 'استعادة من Drive' : 'Restore from Drive'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={!activeProfile || isBusyAction}
                      onClick={handleSaveStudySummary}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141414] border border-[#282828] hover:border-[#444] text-neutral-300 hover:text-white text-xs transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'ملخص نصي (.txt)' : 'Summary (.txt)'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Status & Error Alerts */}
              {statusBanner && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/50 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{statusBanner}</span>
                </div>
              )}

              {apiError && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-700/50 text-xs text-rose-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{apiError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadDriveData()}
                    className="px-2.5 py-1 rounded bg-rose-900/50 hover:bg-rose-900 text-white text-[11px] cursor-pointer whitespace-nowrap"
                  >
                    {isArabic ? 'إعادة المحاولة' : 'Retry'}
                  </button>
                </div>
              )}

              {/* Explorer Toolbar */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  {/* Search */}
                  <form onSubmit={handleSearchSubmit} className="flex-1 min-w-[220px] flex gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#777] absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none" />
                      <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder={
                          isArabic
                            ? 'ابحث في ملفات Google Drive...'
                            : 'Search files in Google Drive...'
                        }
                        className="w-full pr-9 pl-3 py-2 rounded-xl bg-[#141414] border border-[#262626] focus:border-[#c5a059] focus:outline-none text-xs text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#1a1a1a] border border-[#2c2c2c] hover:border-[#c5a059] text-xs text-white cursor-pointer whitespace-nowrap"
                    >
                      {isArabic ? 'بحث' : 'Search'}
                    </button>
                    {activeSearchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput('');
                          setActiveSearchQuery('');
                        }}
                        className="px-3 py-2 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-[#aaa] hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        {isArabic ? 'مسح' : 'Clear'}
                      </button>
                    )}
                  </form>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={handleUploadSelectedFiles}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isBusyAction}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#c5a059] text-xs text-white cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>{isArabic ? 'رفع ملف' : 'Upload File'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusyAction}
                      onClick={() => setIsCreateFolderOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#c5a059] text-xs text-white cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      <FolderPlus className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>{isArabic ? 'مجلد جديد' : 'New Folder'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={isLoadingFiles}
                      onClick={() => loadDriveData()}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141414] border border-[#262626] hover:border-[#444] text-xs text-[#bbb] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`} />
                      <span>{isArabic ? 'تحديث' : 'Refresh'}</span>
                    </button>
                  </div>
                </div>

                {/* Breadcrumbs & Filters */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1 text-xs">
                    {breadcrumbs.map((crumb, idx) => (
                      <React.Fragment key={crumb.id}>
                        {idx > 0 &&
                          (isArabic ? (
                            <ChevronLeft className="w-3.5 h-3.5 text-[#555]" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-[#555]" />
                          ))}
                        <button
                          type="button"
                          onClick={() => handleBreadcrumbClick(idx)}
                          className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                            idx === breadcrumbs.length - 1 && !activeSearchQuery
                              ? 'bg-[#1a170f] text-[#c5a059] font-semibold'
                              : 'text-[#999] hover:text-white hover:bg-[#161616]'
                          }`}
                        >
                          {idx === 0 && <Home className="w-3.5 h-3.5" />}
                          <span>{crumb.name}</span>
                        </button>
                      </React.Fragment>
                    ))}
                    {activeSearchQuery && (
                      <span className="px-2 py-1 rounded-lg bg-[#1a170f] text-[#c5a059]">
                        {isArabic
                          ? `نتائج البحث: "${activeSearchQuery}"`
                          : `Search: "${activeSearchQuery}"`}
                      </span>
                    )}
                  </div>

                  {/* Type Filter Tabs */}
                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111] border border-[#222]">
                    {(
                      [
                        { id: 'all', label: isArabic ? 'الكل' : 'All' },
                        { id: 'folders', label: isArabic ? 'المجلدات' : 'Folders' },
                        { id: 'documents', label: isArabic ? 'المستندات' : 'Docs' },
                        { id: 'json', label: 'JSON' },
                        { id: 'media', label: isArabic ? 'وسائط' : 'Media' }
                      ] as { id: DriveFilter; label: string }[]
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFilter(tab.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          filter === tab.id
                            ? 'bg-[#c5a059]/20 text-[#c5a059]'
                            : 'text-[#888] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bulk Selection Action Bar */}
                {selectedFiles.length > 0 && (
                  <div className="p-2.5 px-3.5 rounded-xl bg-[#18130a] border border-[#c5a059]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#c5a059] font-medium tabular-nums">
                      {isArabic
                        ? `تم تحديد ${selectedFiles.length} عنصر`
                        : `${selectedFiles.length} item(s) selected`}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => requestTrashFiles(selectedFiles)}
                        className="px-3 py-1 rounded-lg bg-rose-950/60 border border-rose-700/50 text-rose-200 hover:bg-rose-900/60 cursor-pointer whitespace-nowrap"
                      >
                        {isArabic ? 'نقل المحدد للسلة' : 'Move Selected to Trash'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedIds([])}
                        className="px-2.5 py-1 rounded-lg bg-[#1a1a1a] text-[#aaa] hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        {isArabic ? 'إلغاء التحديد' : 'Clear'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Files List */}
              {isLoadingFiles ? (
                <div className="space-y-2.5">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <div
                      key={idx}
                      className="h-14 rounded-2xl bg-[#141414] border border-[#222] animate-pulse"
                    />
                  ))}
                </div>
              ) : files.length === 0 ? (
                <div className="py-14 px-4 rounded-2xl bg-[#111] border border-[#222] text-center space-y-2">
                  <Folder className="w-10 h-10 text-[#444] mx-auto" />
                  <p className="text-sm font-serif text-neutral-300">
                    {activeSearchQuery
                      ? isArabic
                        ? 'لا توجد ملفات مطابقة لبحثك في Google Drive.'
                        : 'No files match your search in Google Drive.'
                      : isArabic
                      ? 'هذا المجلد فارغ حالياً في Google Drive.'
                      : 'This Google Drive folder is currently empty.'}
                  </p>
                  <p className="text-xs text-[#777]">
                    {isArabic
                      ? 'يمكنك رفع ملف أو إنشاء مجلد جديد أو استخدام زر حفظ جميع الطلاب بالأعلى.'
                      : 'Upload a file, create a new folder, or click Back Up All Students above.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#1f1f1f] border border-[#222] rounded-2xl bg-[#101010] overflow-hidden">
                  {files.map((file) => {
                    const isFolder = file.mimeType === FOLDER_MIME_TYPE;
                    const isSelected = selectedIds.includes(file.id);
                    const previewable = !isFolder && isPreviewableText(file);

                    return (
                      <div
                        key={file.id}
                        className={`p-3 px-4 transition-colors flex flex-wrap items-center justify-between gap-3 ${
                          isSelected ? 'bg-[#17140d]' : 'hover:bg-[#151515]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectFile(file.id)}
                            aria-label={file.name}
                            className="w-4 h-4 accent-[#c5a059] rounded cursor-pointer shrink-0"
                          />

                          <button
                            type="button"
                            onClick={() => {
                              if (isFolder) {
                                handleOpenFolder(file);
                              } else if (previewable) {
                                handleOpenPreview(file);
                              }
                            }}
                            className={`flex items-center gap-3 min-w-0 text-start flex-1 ${
                              isFolder || previewable ? 'cursor-pointer' : 'cursor-default'
                            }`}
                          >
                            <div className="w-9 h-9 rounded-xl bg-[#181818] border border-[#262626] flex items-center justify-center shrink-0">
                              {getFileIcon(file)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium text-white truncate hover:text-[#c5a059] transition-colors">
                                {file.name}
                              </div>
                              <div className="text-[11px] text-[#777] flex flex-wrap items-center gap-1.5 tabular-nums">
                                <span>{formatDate(file.modifiedTime, isArabic)}</span>
                                {!isFolder && file.size && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span dir="ltr">{formatBytes(file.size)}</span>
                                  </>
                                )}
                                {file.shared && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#c5a059]">
                                      {isArabic ? 'مشترك' : 'Shared'}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </button>
                        </div>

                        {/* Item Actions */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          {previewable && (
                            <button
                              type="button"
                              onClick={() => handleOpenPreview(file)}
                              title={isArabic ? 'معاينة / استيراد' : 'Preview / Import'}
                              className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-[#bbb] hover:text-[#c5a059] transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {!isFolder && (
                            <button
                              type="button"
                              onClick={() => handleDownload(file)}
                              title={isArabic ? 'تنزيل' : 'Download'}
                              className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-[#bbb] hover:text-[#c5a059] transition-colors cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={isArabic ? 'فتح في Google Drive' : 'Open in Google Drive'}
                              className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-[#bbb] hover:text-[#c5a059] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setRenameTarget(file);
                              setRenameValue(file.name);
                            }}
                            title={isArabic ? 'إعادة تسمية' : 'Rename'}
                            className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-[#bbb] hover:text-[#c5a059] transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => requestTrashFiles([file])}
                            title={isArabic ? 'نقل إلى سلة المهملات' : 'Move to Trash'}
                            className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-rose-500 text-[#bbb] hover:text-rose-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {nextPageToken && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    disabled={isLoadingMore}
                    onClick={() => loadDriveData({ pageToken: nextPageToken, append: true })}
                    className="px-4 py-2 rounded-xl bg-[#181818] border border-[#2c2c2c] hover:border-[#c5a059] text-xs text-[#c5a059] cursor-pointer disabled:opacity-50"
                  >
                    {isLoadingMore
                      ? isArabic
                        ? 'جاري التحميل...'
                        : 'Loading more...'
                      : isArabic
                      ? 'عرض المزيد من الملفات'
                      : 'Load more files'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Restore From Lisan Academy Backups Modal */}
        {isRestoreModalOpen && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-lg max-h-[80vh] rounded-2xl bg-[#111] border border-[#c5a059]/50 shadow-2xl flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#222]">
                <div>
                  <h3 className="text-base font-serif font-bold text-white">
                    {isArabic ? 'استعادة نسخة احتياطية من Drive' : 'Restore Backup from Drive'}
                  </h3>
                  <p className="text-xs text-[#888]">
                    {LISAN_BACKUP_FOLDER_NAME}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsRestoreModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-[#1a1a1a] text-xs text-[#aaa] hover:text-white cursor-pointer"
                >
                  {isArabic ? 'إغلاق' : 'Close'}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {isLoadingBackups ? (
                  <div className="py-12 flex items-center justify-center gap-2 text-xs text-[#999]">
                    <Loader2 className="w-5 h-5 text-[#c5a059] animate-spin" />
                    <span>
                      {isArabic ? 'جاري البحث عن النسخ الاحتياطية...' : 'Loading backups...'}
                    </span>
                  </div>
                ) : backupFiles.length === 0 ? (
                  <div className="py-10 px-4 text-center space-y-2">
                    <History className="w-8 h-8 text-[#444] mx-auto" />
                    <p className="text-xs text-neutral-300">
                      {isArabic
                        ? `لا توجد نسخ احتياطية (JSON) داخل مجلد ${LISAN_BACKUP_FOLDER_NAME} حتى الآن.`
                        : `No JSON backup files found in ${LISAN_BACKUP_FOLDER_NAME} yet.`}
                    </p>
                  </div>
                ) : (
                  backupFiles.map((file) => (
                    <div
                      key={file.id}
                      className="p-3 rounded-xl bg-[#161616] border border-[#262626] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-white truncate" dir="ltr">
                          {file.name}
                        </div>
                        <div className="text-[11px] text-[#888] tabular-nums mt-0.5">
                          {formatDate(file.modifiedTime, isArabic)} · {formatBytes(file.size)}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={isBusyAction}
                        onClick={() => handleSelectBackupToRestore(file)}
                        className="px-3 py-1.5 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs cursor-pointer shrink-0 disabled:opacity-50 whitespace-nowrap"
                      >
                        {isArabic ? 'استعادة' : 'Restore'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Create Folder Modal */}
        {isCreateFolderOpen && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <form
              onSubmit={handleCreateFolder}
              className="w-full max-w-md p-6 rounded-2xl bg-[#121212] border border-[#c5a059]/50 shadow-2xl space-y-4"
            >
              <h3 className="text-base font-serif font-bold text-white">
                {isArabic ? 'إنشاء مجلد جديد في Google Drive' : 'Create New Folder'}
              </h3>
              <input
                type="text"
                autoFocus
                required
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder={isArabic ? 'اسم المجلد...' : 'Folder name...'}
                className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-[#2e2e2e] focus:border-[#c5a059] focus:outline-none text-sm text-white"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateFolderOpen(false);
                    setNewFolderName('');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-xs text-[#aaa] hover:text-white cursor-pointer"
                >
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isBusyAction || !newFolderName.trim()}
                  className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs cursor-pointer disabled:opacity-50"
                >
                  {isArabic ? 'إنشاء' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Rename Modal */}
        {renameTarget && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <form
              onSubmit={handleSubmitRename}
              className="w-full max-w-md p-6 rounded-2xl bg-[#121212] border border-[#c5a059]/50 shadow-2xl space-y-4"
            >
              <h3 className="text-base font-serif font-bold text-white">
                {isArabic ? 'إعادة تسمية العنصر' : 'Rename Item'}
              </h3>
              <input
                type="text"
                autoFocus
                required
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-[#2e2e2e] focus:border-[#c5a059] focus:outline-none text-sm text-white"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRenameTarget(null)}
                  className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-xs text-[#aaa] hover:text-white cursor-pointer"
                >
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={!renameValue.trim()}
                  className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs cursor-pointer disabled:opacity-50"
                >
                  {isArabic ? 'متابعة للتأكيد' : 'Continue'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* File Preview & Edit Modal */}
        {previewTarget && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#111] border border-[#c5a059]/50 shadow-2xl flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#222]">
                <div className="min-w-0">
                  <h3 className="text-sm font-serif font-bold text-white truncate">
                    {previewTarget.name}
                  </h3>
                  <p className="text-[11px] text-[#888]">{previewTarget.mimeType}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {isDirectlyEditableText(previewTarget) && !isLoadingPreview && (
                    <button
                      type="button"
                      onClick={() => setIsEditingPreview((v) => !v)}
                      className="px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#2c2c2c] hover:border-[#c5a059] text-xs text-[#c5a059] cursor-pointer whitespace-nowrap"
                    >
                      {isEditingPreview
                        ? isArabic
                          ? 'عرض القراءة'
                          : 'View Mode'
                        : isArabic
                        ? 'تعديل النص'
                        : 'Edit Content'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewTarget(null)}
                    className="px-3 py-1.5 rounded-lg bg-[#1a1a1a] text-xs text-[#aaa] hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    {isArabic ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>

              {detectedBackup && (
                <div className="px-5 py-3 bg-[#17130a] border-b border-[#c5a059]/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-[#e5d2a4] tabular-nums">
                    {detectedBackup.kind === 'bundle'
                      ? isArabic
                        ? `تم اكتشاف حزمة كاملة تضم ${detectedBackup.profiles.length} حسابات طلاب لمنصة لسان`
                        : `Detected Lisan backup bundle with ${detectedBackup.profiles.length} student profile(s)`
                      : isArabic
                      ? `تم اكتشاف نسخة طالب لمنصة لسان: "${(detectedBackup.profiles[0] as StudentProfile).name}"`
                      : `Detected Lisan student backup: "${(detectedBackup.profiles[0] as StudentProfile).name}"`}
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestImportFromPreview}
                    className="px-3 py-1.5 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs cursor-pointer whitespace-nowrap"
                  >
                    {isArabic ? 'استيراد إلى منصة لسان' : 'Import to Lisan'}
                  </button>
                </div>
              )}

              <div className="flex-1 overflow-auto p-4">
                {isLoadingPreview ? (
                  <div className="py-12 flex items-center justify-center gap-2 text-xs text-[#999]">
                    <Loader2 className="w-5 h-5 text-[#c5a059] animate-spin" />
                    <span>{isArabic ? 'جاري قراءة الملف من Drive...' : 'Loading content...'}</span>
                  </div>
                ) : isEditingPreview ? (
                  <textarea
                    value={previewDraft}
                    onChange={(e) => setPreviewDraft(e.target.value)}
                    dir="ltr"
                    className="w-full h-72 p-3 rounded-xl bg-[#090909] border border-[#2c2c2c] focus:border-[#c5a059] focus:outline-none text-xs font-mono text-neutral-200 leading-relaxed"
                  />
                ) : (
                  <pre
                    dir="ltr"
                    className="p-3 rounded-xl bg-[#090909] border border-[#222] text-xs font-mono text-neutral-200 whitespace-pre-wrap break-words overflow-x-auto"
                  >
                    {previewText || (isArabic ? '(ملف فارغ)' : '(Empty file)')}
                  </pre>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-t border-[#222] bg-[#0e0e0e]">
                <button
                  type="button"
                  onClick={() => {
                    const target = previewTarget;
                    setPreviewTarget(null);
                    requestPermanentDeleteFiles([target]);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-950/50 border border-rose-700/50 text-xs text-rose-300 hover:bg-rose-900/60 cursor-pointer whitespace-nowrap"
                >
                  {isArabic ? 'حذف نهائي' : 'Delete Permanently'}
                </button>

                {isEditingPreview && previewDraft !== previewText && (
                  <button
                    type="button"
                    onClick={handleRequestSavePreviewEdit}
                    className="px-4 py-1.5 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs cursor-pointer whitespace-nowrap"
                  >
                    {isArabic ? 'حفظ التعديلات في Drive' : 'Save Changes to Drive'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Explicit User Confirmation Modal for Destructive / Mutating Operations */}
        {pendingConfirm && (
          <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-md p-6 rounded-2xl bg-[#121212] border border-[#c5a059]/60 shadow-2xl space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    pendingConfirm.tone === 'danger'
                      ? 'bg-rose-950/70 border border-rose-600/50 text-rose-400'
                      : 'bg-amber-950/70 border border-amber-600/50 text-amber-400'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-white">
                    {pendingConfirm.title}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    {pendingConfirm.description}
                  </p>
                </div>
              </div>

              {pendingConfirm.items.length > 0 && (
                <div className="max-h-32 overflow-y-auto p-3 rounded-xl bg-[#0b0b0b] border border-[#242424] space-y-1">
                  {pendingConfirm.items.map((item, i) => (
                    <div key={i} className="text-xs text-neutral-200 truncate">
                      · {item}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={isBusyAction}
                  onClick={() => setPendingConfirm(null)}
                  className="px-4 py-2 rounded-xl bg-[#1a1a1a] border border-[#2c2c2c] text-xs text-neutral-300 hover:text-white cursor-pointer"
                >
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  disabled={isBusyAction}
                  onClick={async () => {
                    const action = pendingConfirm;
                    setPendingConfirm(null);
                    setIsBusyAction(true);
                    setApiError(null);
                    try {
                      await action.execute();
                    } catch (err) {
                      handleApiError(err);
                    } finally {
                      setIsBusyAction(false);
                    }
                  }}
                  className={`px-4 py-2 rounded-xl font-serif font-bold text-xs cursor-pointer disabled:opacity-50 ${
                    pendingConfirm.tone === 'danger'
                      ? 'bg-rose-600 hover:bg-rose-500 text-white'
                      : 'bg-[#c5a059] hover:bg-[#d4af37] text-black'
                  }`}
                >
                  {pendingConfirm.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
