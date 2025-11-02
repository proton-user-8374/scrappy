import puppeteer, { Browser, Page } from "puppeteer";
import { ScrapeConfig, ScrapedImage } from "@shared/schema";
import { storage } from "./storage";

interface ScrapeProgress {
  onProgress?: (scrapedCount: number, totalCount: number) => void;
  onComplete?: (images: ScrapedImage[]) => void;
  onError?: (error: Error) => void;
}

export class SmartFrameScraper {
  private browser: Browser | null = null;

  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--disable-gpu',
        ],
      });
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  async scrape(
    jobId: string,
    url: string,
    config: ScrapeConfig,
    callbacks: ScrapeProgress = {}
  ): Promise<ScrapedImage[]> {
    await this.initialize();

    const page = await this.browser!.newPage();
    
    try {
      await storage.updateScrapeJob(jobId, { status: "scraping" });

      await page.setViewport({ width: 1920, height: 1080 });
      
      await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      );

      console.log(`Navigating to ${url}...`);
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

      await page.waitForSelector('.sf-thumbnail, smartframe-embed', { timeout: 10000 });

      if (config.autoScroll) {
        await this.autoScroll(page, config.maxImages, config.scrollDelay || 1000);
      }

      await page.waitForTimeout(2000);

      const imageLinks = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a[href*="/search/image/"]'));
        return links.map(link => (link as HTMLAnchorElement).href);
      });

      const uniqueLinks = [...new Set(imageLinks)];
      const limitedLinks = uniqueLinks.slice(0, config.maxImages);

      console.log(`Found ${limitedLinks.length} unique image links`);

      const images: ScrapedImage[] = [];

      for (let i = 0; i < limitedLinks.length; i++) {
        const link = limitedLinks[i];
        
        try {
          const image = await this.extractImageData(page, link, config.extractDetails);
          if (image) {
            images.push(image);
          }

          const progress = Math.round(((i + 1) / limitedLinks.length) * 100);
          await storage.updateScrapeJob(jobId, {
            progress,
            scrapedImages: images.length,
            totalImages: limitedLinks.length,
            images,
          });

          if (callbacks.onProgress) {
            callbacks.onProgress(images.length, limitedLinks.length);
          }

          await page.waitForTimeout(1000);
        } catch (error) {
          console.error(`Error scraping image ${link}:`, error);
        }
      }

      await storage.updateScrapeJob(jobId, {
        status: "completed",
        progress: 100,
        completedAt: new Date().toISOString(),
      });

      if (callbacks.onComplete) {
        callbacks.onComplete(images);
      }

      return images;
    } catch (error) {
      console.error('Scraping error:', error);
      
      await storage.updateScrapeJob(jobId, {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error occurred",
      });

      if (callbacks.onError && error instanceof Error) {
        callbacks.onError(error);
      }

      throw error;
    } finally {
      await page.close();
    }
  }

  private async autoScroll(page: Page, maxImages: number, delay: number) {
    let previousHeight = 0;
    let stableCount = 0;
    const maxStableAttempts = 3;

    while (stableCount < maxStableAttempts) {
      const currentHeight = await page.evaluate(() => document.body.scrollHeight);
      
      if (currentHeight === previousHeight) {
        stableCount++;
      } else {
        stableCount = 0;
      }

      previousHeight = currentHeight;

      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      
      await page.waitForTimeout(delay);

      const imageCount = await page.evaluate(() => {
        return document.querySelectorAll('a[href*="/search/image/"]').length;
      });

      if (imageCount >= maxImages) {
        break;
      }
    }

    console.log(`Auto-scroll complete. Page height: ${previousHeight}px`);
  }

  private async extractImageData(
    page: Page,
    url: string,
    extractDetails: boolean
  ): Promise<ScrapedImage | null> {
    const urlParts = url.match(/\/search\/image\/([^/]+)\/([^/?]+)/);
    
    if (!urlParts) {
      console.error(`Could not parse URL: ${url}`);
      return null;
    }

    const [, hash, imageId] = urlParts;

    const image: ScrapedImage = {
      imageId,
      hash,
      url,
      copyLink: url,
      smartframeId: imageId,
      photographer: null,
      imageSize: null,
      fileSize: null,
      country: null,
      city: null,
      date: null,
      matchEvent: null,
      thumbnailUrl: null,
    };

    if (extractDetails) {
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        
        await page.waitForTimeout(2000);

        const metadata = await page.evaluate(() => {
          const getText = (selector: string): string | null => {
            const element = document.querySelector(selector);
            return element?.textContent?.trim() || null;
          };

          const getMetaContent = (property: string): string | null => {
            const meta = document.querySelector(`meta[property="${property}"]`);
            return meta?.getAttribute('content') || null;
          };

          return {
            photographer: getText('.photographer, [data-testid*="photographer"]') || getMetaContent('og:image:author'),
            imageSize: getText('.image-size, [data-testid*="size"]'),
            fileSize: getText('.file-size'),
            country: getText('.country, [data-testid*="country"]'),
            city: getText('.city, [data-testid*="city"]'),
            date: getText('.date, [data-testid*="date"]'),
            matchEvent: getText('.match-event, .event-name, h1, h2') || getMetaContent('og:title'),
            thumbnailUrl: getMetaContent('og:image'),
          };
        });

        Object.assign(image, metadata);
      } catch (error) {
        console.error(`Error extracting details for ${imageId}:`, error);
      }
    }

    return image;
  }
}

export const scraper = new SmartFrameScraper();
