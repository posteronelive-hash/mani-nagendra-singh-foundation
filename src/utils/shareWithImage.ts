export interface ShareWithImageOptions {
  title: string;
  text: string;
  imageUrl?: string;
  fileName?: string;
  pageHash?: string;
}

export type ShareWithImageResult = 'shared' | 'cancelled' | 'fallback';

function triggerDownload(blob: Blob, fileName: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = fileName;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

function getAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://maninagendrasinghfoundation.in';
  return `${origin}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export async function shareEventWithImage({
  title,
  text,
  imageUrl,
  fileName = 'event-poster.jpg',
  pageHash,
}: ShareWithImageOptions): Promise<ShareWithImageResult> {
  const pageUrl =
    typeof window !== 'undefined' && window.location?.origin
      ? `${window.location.origin}${window.location.pathname}${pageHash ? `#${pageHash.replace(/^#/, '')}` : ''}`
      : `https://maninagendrasinghfoundation.in/${pageHash ? `#${pageHash.replace(/^#/, '')}` : ''}`;

  const fullText = text.includes('http') ? text : `${text}\n\n${pageUrl}`;

  let imageBlob: Blob | null = null;
  let imageFile: File | null = null;

  if (imageUrl) {
    try {
      const response = await fetch(imageUrl, { cache: 'force-cache' });
      if (response.ok) {
        imageBlob = await response.blob();
        const mimeType = imageBlob.type || 'image/jpeg';
        const ext = mimeType.includes('png') ? 'png' : mimeType.includes('webp') ? 'webp' : 'jpg';
        const safeName = fileName.replace(/\.[a-z0-9]+$/i, '') + '.' + ext;
        imageFile = new File([imageBlob], safeName, { type: mimeType });
      }
    } catch {
      imageBlob = null;
      imageFile = null;
    }
  }

  // Preferred path: Native Web Share API with attached image file (works on Android Chrome, iOS Safari, etc.)
  if (
    imageFile &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [imageFile] })
  ) {
    try {
      await navigator.share({
        title,
        text: fullText,
        files: [imageFile],
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to WhatsApp link fallback if share fails for another reason
    }
  }

  // Desktop / unsupported browser fallback: save poster image automatically + open WhatsApp with caption & poster URL
  if (imageBlob) {
    triggerDownload(imageBlob, fileName);
  }

  const fallbackText = imageUrl
    ? `${fullText}\n${getAbsoluteUrl(imageUrl)}`
    : fullText;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(fallbackText)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
  return 'fallback';
}
