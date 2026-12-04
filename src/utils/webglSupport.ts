/**
 * Lightweight WebGL capability & adaptive quality check.
 * Ensures graceful 2.5D fallback on devices without WebGL or with reduced motion.
 */
export function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'default' }) ||
      canvas.getContext('webgl', { powerPreference: 'default' }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function getAdaptiveDpr(): number {
  if (typeof window === 'undefined') return 1;
  const isMobile = window.innerWidth < 768;
  return Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
}
