// Alfa ERP only runs on Windows 10/11 desktops: the download page uses this to decide whether
// starting the installer download on its own makes sense for the visitor's device.

export interface NavigatorLike {
  userAgent: string;
  userAgentData?: { platform?: string } | null;
}

export function isWindowsDesktop(nav: NavigatorLike): boolean {
  // User-Agent Client Hints (Chromium browsers) give the OS directly.
  const platform = nav.userAgentData?.platform;
  if (platform) return platform === 'Windows';
  // Desktop Windows browsers all send "Windows NT"; Windows Phone, Android, iOS and macOS do not.
  return /Windows NT/i.test(nav.userAgent) && !/Windows Phone/i.test(nav.userAgent);
}
