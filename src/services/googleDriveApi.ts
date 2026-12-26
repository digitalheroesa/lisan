export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  createdTime?: string;
  webViewLink?: string;
  iconLink?: string;
  parents?: string[];
  trashed?: boolean;
  shared?: boolean;
  capabilities?: {
    canDelete?: boolean;
    canRename?: boolean;
    canTrash?: boolean;
    canEdit?: boolean;
  };
}

export interface DriveAbout {
  user?: {
    displayName?: string;
    emailAddress?: string;
    photoLink?: string;
  };
  storageQuota?: {
    limit?: string;
    usage?: string;
    usageInDrive?: string;
  };
}

export class DriveApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'DriveApiError';
    this.status = status;
  }
}

const DRIVE_FILES_ENDPOINT = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_ENDPOINT = 'https://www.googleapis.com/upload/drive/v3/files';
const DRIVE_ABOUT_ENDPOINT = 'https://www.googleapis.com/drive/v3/about';

export const FOLDER_MIME_TYPE = 'application/vnd.google-apps.folder';

async function parseDriveResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Google Drive request failed (${res.status})`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) {
        message = errJson.error.message;
      }
    } catch {
      // Ignore parse errors
    }
    throw new DriveApiError(message, res.status);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

function escapeQueryLiteral(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export interface ListDriveFilesParams {
  accessToken: string;
  folderId?: string;
  searchQuery?: string;
  filter?: 'all' | 'folders' | 'documents' | 'json' | 'media';
  pageToken?: string;
  pageSize?: number;
}

export async function listDriveFiles({
  accessToken,
  folderId = 'root',
  searchQuery = '',
  filter = 'all',
  pageToken,
  pageSize = 30
}: ListDriveFilesParams): Promise<{ files: DriveFile[]; nextPageToken?: string }> {
  const conditions: string[] = ['trashed = false'];

  const trimmedQuery = searchQuery.trim();
  if (trimmedQuery) {
    conditions.push(`name contains '${escapeQueryLiteral(trimmedQuery)}'`);
  } else if (folderId) {
    conditions.push(`'${escapeQueryLiteral(folderId)}' in parents`);
  }

  if (filter === 'folders') {
    conditions.push(`mimeType = '${FOLDER_MIME_TYPE}'`);
  } else if (filter === 'documents') {
    conditions.push(
      `(mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'application/vnd.google-apps.presentation' or mimeType = 'application/pdf' or mimeType contains 'text/')`
    );
  } else if (filter === 'json') {
    conditions.push(`(mimeType = 'application/json' or name contains '.json')`);
  } else if (filter === 'media') {
    conditions.push(`(mimeType contains 'image/' or mimeType contains 'audio/' or mimeType contains 'video/')`);
  }

  const params = new URLSearchParams({
    q: conditions.join(' and '),
    pageSize: String(pageSize),
    orderBy: 'folder,modifiedTime desc',
    fields:
      'nextPageToken,files(id,name,mimeType,size,modifiedTime,createdTime,webViewLink,iconLink,parents,trashed,shared,capabilities(canDelete,canRename,canTrash,canEdit))'
  });

  if (pageToken) {
    params.set('pageToken', pageToken);
  }

  const res = await fetch(`${DRIVE_FILES_ENDPOINT}?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  return parseDriveResponse<{ files: DriveFile[]; nextPageToken?: string }>(res);
}

export async function getDriveAbout(accessToken: string): Promise<DriveAbout> {
  const params = new URLSearchParams({
    fields: 'user(displayName,emailAddress,photoLink),storageQuota(limit,usage,usageInDrive)'
  });
  const res = await fetch(`${DRIVE_ABOUT_ENDPOINT}?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseDriveResponse<DriveAbout>(res);
}

export async function findOrCreateFolder(
  accessToken: string,
  folderName: string,
  parentId = 'root'
): Promise<DriveFile> {
  const query = `name = '${escapeQueryLiteral(folderName)}' and mimeType = '${FOLDER_MIME_TYPE}' and '${escapeQueryLiteral(parentId)}' in parents and trashed = false`;
  const params = new URLSearchParams({
    q: query,
    pageSize: '1',
    fields: 'files(id,name,mimeType,webViewLink,parents)'
  });

  const existing = await parseDriveResponse<{ files: DriveFile[] }>(
    await fetch(`${DRIVE_FILES_ENDPOINT}?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
  );

  if (existing.files && existing.files.length > 0) {
    return existing.files[0];
  }

  return createDriveFolder(accessToken, folderName, parentId);
}

export async function findFileByNameInFolder(
  accessToken: string,
  fileName: string,
  parentId = 'root'
): Promise<DriveFile | null> {
  const query = `name = '${escapeQueryLiteral(fileName)}' and '${escapeQueryLiteral(parentId)}' in parents and trashed = false`;
  const params = new URLSearchParams({
    q: query,
    pageSize: '1',
    fields: 'files(id,name,mimeType,size,modifiedTime,webViewLink,parents)'
  });

  const res = await fetch(`${DRIVE_FILES_ENDPOINT}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const data = await parseDriveResponse<{ files: DriveFile[] }>(res);
  return data.files?.[0] || null;
}

export async function createDriveFolder(
  accessToken: string,
  name: string,
  parentId = 'root'
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_FILES_ENDPOINT}?fields=id,name,mimeType,modifiedTime,webViewLink,parents`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        mimeType: FOLDER_MIME_TYPE,
        parents: parentId ? [parentId] : undefined
      })
    }
  );
  return parseDriveResponse<DriveFile>(res);
}

export async function uploadDriveFile(
  accessToken: string,
  options: {
    name: string;
    mimeType: string;
    content: Blob | string;
    parentId?: string;
  }
): Promise<DriveFile> {
  const metadata = {
    name: options.name,
    mimeType: options.mimeType,
    parents: options.parentId ? [options.parentId] : undefined
  };

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  form.append(
    'file',
    typeof options.content === 'string'
      ? new Blob([options.content], { type: options.mimeType })
      : options.content
  );

  const res = await fetch(
    `${DRIVE_UPLOAD_ENDPOINT}?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink,parents`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`
      },
      body: form
    }
  );
  return parseDriveResponse<DriveFile>(res);
}

export async function updateDriveFileContent(
  accessToken: string,
  fileId: string,
  content: Blob | string,
  mimeType: string
): Promise<DriveFile> {
  const body =
    typeof content === 'string'
      ? new Blob([content], { type: mimeType })
      : content;

  const res = await fetch(
    `${DRIVE_UPLOAD_ENDPOINT}/${encodeURIComponent(fileId)}?uploadType=media&fields=id,name,mimeType,size,modifiedTime,webViewLink,parents`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': mimeType
      },
      body
    }
  );
  return parseDriveResponse<DriveFile>(res);
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink,parents`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name: newName })
    }
  );
  return parseDriveResponse<DriveFile>(res);
}

export async function trashDriveFile(accessToken: string, fileId: string): Promise<DriveFile> {
  const res = await fetch(`${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(fileId)}?fields=id,trashed`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ trashed: true })
  });
  return parseDriveResponse<DriveFile>(res);
}

export async function deleteDriveFilePermanently(
  accessToken: string,
  fileId: string
): Promise<void> {
  const res = await fetch(`${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(fileId)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseDriveResponse<void>(res);
}

export async function readDriveFileText(
  accessToken: string,
  file: DriveFile
): Promise<string> {
  let url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}?alt=media`;

  if (file.mimeType === 'application/vnd.google-apps.document') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=text/plain`;
  } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=text/csv`;
  } else if (file.mimeType === 'application/vnd.google-apps.presentation') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=text/plain`;
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!res.ok) {
    let msg = `Failed to read file (${res.status})`;
    try {
      const err = await res.json();
      if (err?.error?.message) msg = err.error.message;
    } catch {
      // ignore
    }
    throw new DriveApiError(msg, res.status);
  }

  return res.text();
}

export async function downloadDriveFile(
  accessToken: string,
  file: DriveFile
): Promise<void> {
  let url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}?alt=media`;
  let downloadName = file.name;

  if (file.mimeType === 'application/vnd.google-apps.document') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=application/pdf`;
    if (!downloadName.endsWith('.pdf')) downloadName += '.pdf';
  } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=text/csv`;
    if (!downloadName.endsWith('.csv')) downloadName += '.csv';
  } else if (file.mimeType === 'application/vnd.google-apps.presentation') {
    url = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(file.id)}/export?mimeType=application/pdf`;
    if (!downloadName.endsWith('.pdf')) downloadName += '.pdf';
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!res.ok) {
    throw new DriveApiError(`Download failed (${res.status})`, res.status);
  }

  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = downloadName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

export const LISAN_BACKUP_FOLDER_NAME = 'Lisan Academy Backups';
export const ALL_PROFILES_BACKUP_FILENAME = 'lisan_all_profiles_backup.json';
export const ALL_PROFILES_BUNDLE_FORMAT = 'lisan_academy_all_profiles_v1';

export interface AllProfilesBackupBundle {
  format: typeof ALL_PROFILES_BUNDLE_FORMAT;
  exportedAt: string;
  profilesCount: number;
  profiles: unknown[];
}

export interface ParsedBackupResult {
  kind: 'bundle' | 'single';
  exportedAt?: string;
  profiles: unknown[];
}

function isStudentProfileLike(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.secretCode === 'string' &&
    typeof obj.educationLevel === 'string'
  );
}

export function parseLisanBackupJson(rawText: string): ParsedBackupResult | null {
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object') return null;

    if (
      parsed.format === ALL_PROFILES_BUNDLE_FORMAT &&
      Array.isArray(parsed.profiles)
    ) {
      const validProfiles = parsed.profiles.filter(isStudentProfileLike);
      if (validProfiles.length === 0) return null;
      return {
        kind: 'bundle',
        exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : undefined,
        profiles: validProfiles
      };
    }

    if (isStudentProfileLike(parsed)) {
      return {
        kind: 'single',
        profiles: [parsed]
      };
    }

    return null;
  } catch {
    return null;
  }
}

export async function listLisanBackupFiles(
  accessToken: string
): Promise<{ folder: DriveFile | null; files: DriveFile[] }> {
  const folderQuery = `name = '${escapeQueryLiteral(LISAN_BACKUP_FOLDER_NAME)}' and mimeType = '${FOLDER_MIME_TYPE}' and 'root' in parents and trashed = false`;
  const folderParams = new URLSearchParams({
    q: folderQuery,
    pageSize: '1',
    fields: 'files(id,name,mimeType,webViewLink,parents)'
  });

  const folderData = await parseDriveResponse<{ files: DriveFile[] }>(
    await fetch(`${DRIVE_FILES_ENDPOINT}?${folderParams.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
  );

  const folder = folderData.files?.[0] || null;
  if (!folder) {
    return { folder: null, files: [] };
  }

  const fileQuery = `'${escapeQueryLiteral(folder.id)}' in parents and trashed = false and (mimeType = 'application/json' or name contains '.json')`;
  const fileParams = new URLSearchParams({
    q: fileQuery,
    pageSize: '30',
    orderBy: 'modifiedTime desc',
    fields:
      'files(id,name,mimeType,size,modifiedTime,createdTime,webViewLink,parents)'
  });

  const filesData = await parseDriveResponse<{ files: DriveFile[] }>(
    await fetch(`${DRIVE_FILES_ENDPOINT}?${fileParams.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
  );

  return { folder, files: filesData.files || [] };
}

