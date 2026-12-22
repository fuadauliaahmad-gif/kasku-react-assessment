export const MAX_PROOF_BYTES = 1024 * 1024; // 1 MB
export const MAX_RAW_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB sebelum kompresi

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file.'));
    reader.readAsDataURL(file);
  });

const compressImageToDataUrl = (file, maxDimension = 1200, quality = 0.75) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas tidak tersedia.'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('File gambar tidak valid.'));
    };
    img.src = objectUrl;
  });

/**
 * Validates, compresses (for large images), and converts an uploaded proof file
 * into a Base64 Data URL object suitable for localStorage persistence.
 */
export async function processProofFile(file) {
  const isImage = file.type.startsWith('image/');
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  if (!isImage && !isPdf) {
    throw new Error('Format file harus berupa gambar (JPG/PNG/WEBP) atau PDF.');
  }

  if (isPdf && file.size > MAX_PROOF_BYTES) {
    throw new Error('Ukuran file PDF maksimal 1 MB agar muat di localStorage.');
  }

  if (isImage && file.size > MAX_RAW_IMAGE_BYTES) {
    throw new Error('Ukuran gambar maksimal 10 MB.');
  }

  let dataUrl = '';
  let outputType = file.type || (isPdf ? 'application/pdf' : 'image/jpeg');

  try {
    if (isImage && file.size > 250 * 1024) {
      dataUrl = await compressImageToDataUrl(file);
      outputType = 'image/jpeg';
    } else {
      dataUrl = await readFileAsDataUrl(file);
    }
  } catch {
    throw new Error('Gagal memproses file bukti pembayaran.');
  }

  // Perkiraan ukuran byte dari Base64 Data URL agar tidak melebihi batas localStorage
  const approxBytes = Math.ceil((dataUrl.length * 3) / 4);
  if (approxBytes > MAX_PROOF_BYTES * 1.4) {
    throw new Error('Ukuran file setelah diproses masih terlalu besar (maks. 1 MB).');
  }

  return {
    name: file.name,
    type: outputType,
    data: dataUrl,
  };
}
