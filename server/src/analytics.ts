import { prisma } from './index';

/**
 * Log a website visit or specific event
 */
export const logVisit = async (path: string, ip: string | undefined, userAgent: string | undefined) => {
  try {
    await prisma.analytics.create({
      data: {
        path,
        ipAddress: ip,
        device: userAgent,
      },
    });
  } catch (error) {
    console.error('Analytics error:', error);
  }
};

/**
 * Log a resume download
 */
export const logResumeDownload = async (ip: string | undefined) => {
  try {
    await prisma.resumeDownloads.create({
      data: {
        ipAddress: ip,
      },
    });
  } catch (error) {
    console.error('Resume log error:', error);
  }
};

/**
 * Get simple stats for an admin dashboard
 */
export const getStats = async () => {
  try {
    const visits = await prisma.analytics.count();
    const downloads = await prisma.resumeDownloads.count();
    const messages = await prisma.contact.count();
    
    return { visits, downloads, messages };
  } catch (error) {
    return { visits: 0, downloads: 0, messages: 0 };
  }
};
