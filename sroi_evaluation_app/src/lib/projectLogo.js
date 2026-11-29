/**
 * The project's own logo (step 1), prepared for storage: one picture, scaled down to at most
 * 480 px on its longest side so it stays small inside the saved assessment (it is kept as a data
 * URL, like the activity photos) while still being sharp where the report prints it (about 1 cm).
 * PNG and WebP keep their transparency (stored as PNG); JPEG stays JPEG.
 */

export const LOGO_ACCEPT = 'image/png,image/jpeg,image/webp';
export const LOGO_MAX_BYTES = 5 * 1024 * 1024;
const LOGO_MAX_SIDE = 480;

/** A Thai message if the file cannot be used as a logo, otherwise null. */
export function logoProblem(file) {
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) return 'ใช้ไฟล์ PNG, JPG หรือ WebP เท่านั้น';
    if (file.size > LOGO_MAX_BYTES) return 'ไฟล์ใหญ่เกิน 5 MB กรุณาเลือกรูปที่เล็กกว่านี้';
    return null;
}

const loadImage = url => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The picture could not be read'));
    image.src = url;
});

/** @returns {Promise<string>} a data: URL */
export async function prepareProjectLogo(file) {
    const url = URL.createObjectURL(file);
    try {
        const image = await loadImage(url);
        const scale = Math.min(1, LOGO_MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        const keepsAlpha = !/jpe?g/i.test(file.type);
        if (!keepsAlpha) {
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, width, height);
        }
        context.drawImage(image, 0, 0, width, height);
        return keepsAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.9);
    } finally {
        URL.revokeObjectURL(url);
    }
}
