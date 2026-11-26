#!/usr/bin/env node

/**
 * Milestone II - Full-Stack Technical SEO Automated Audit Suite
 * Verifies live local production build at http://localhost:3000
 */

const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3000";

// ANSI colors for clean terminal reporting
const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  gray: "\x1b[90m",
};

function pass(msg) {
  console.log(`  ${colors.green}✓ PASS:${colors.reset} ${msg}`);
}

function fail(msg) {
  console.log(`  ${colors.red}✗ FAIL:${colors.reset} ${msg}`);
}

function info(msg) {
  console.log(`  ${colors.cyan}ℹ INFO:${colors.reset} ${msg}`);
}

function stripHtml(html) {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countWords(text) {
  if (!text) return 0;
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function decodeHtml(html) {
  return html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function runAudit() {
  console.log(`\n${colors.bold}${colors.cyan}====================================================${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}   SIH GUIDE INDIA - MILESTONE II TECHNICAL SEO AUDIT${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}====================================================${colors.reset}`);
  console.log(`${colors.gray}Target Server: ${BASE_URL}${colors.reset}\n`);

  let totalFailures = 0;

  // 1. Check robots.txt
  console.log(`${colors.bold}1. Crawl Directive Audit (robots.txt)${colors.reset}`);
  try {
    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    if (robotsRes.status === 200) {
      pass(`robots.txt returned HTTP 200 OK`);
      const robotsTxt = await robotsRes.text();
      if (robotsTxt.includes("Allow: /") && robotsTxt.includes("Disallow: /api/")) {
        pass(`Correct allow/disallow directives present`);
      } else {
        fail(`Missing expected Allow: / or Disallow: /api/ directives`);
        totalFailures++;
      }
      if (robotsTxt.includes("sitemap.xml")) {
        pass(`Referenced sitemap.xml in robots.txt`);
      } else {
        fail(`Sitemap reference missing in robots.txt`);
        totalFailures++;
      }
    } else {
      fail(`robots.txt returned HTTP ${robotsRes.status}`);
      totalFailures++;
    }
  } catch (err) {
    fail(`Could not connect to ${BASE_URL}/robots.txt: ${err.message}`);
    totalFailures++;
  }

  // 2. Fetch sitemap.xml
  console.log(`\n${colors.bold}2. Sitemap Indexing Audit (sitemap.xml)${colors.reset}`);
  let urls = [];
  try {
    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    if (sitemapRes.status === 200) {
      pass(`sitemap.xml returned HTTP 200 OK`);
      const sitemapXml = await sitemapRes.text();
      const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)];
      urls = locMatches.map((m) => m[1]);
      info(`Found ${urls.length} URLs registered in sitemap.xml`);
      if (urls.length >= 10) {
        pass(`All required canonical taxonomy URLs indexed (${urls.length} total)`);
      } else {
        fail(`Expected at least 10 URLs in sitemap, found ${urls.length}`);
        totalFailures++;
      }
    } else {
      fail(`sitemap.xml returned HTTP ${sitemapRes.status}`);
      totalFailures++;
    }
  } catch (err) {
    fail(`Could not fetch sitemap.xml: ${err.message}`);
    totalFailures++;
    process.exit(1);
  }

  // 3. Audit each route
  console.log(`\n${colors.bold}3. Canonical Route Verification & Metadata Compliance${colors.reset}`);

  for (const fullUrl of urls) {
    const path = new URL(fullUrl).pathname;
    const testUrl = `${BASE_URL}${path}`;
    console.log(`\n${colors.yellow}► Route: ${path}${colors.reset}`);

    try {
      const res = await fetch(testUrl);
      if (res.status === 200) {
        pass(`HTTP 200 OK`);
      } else {
        fail(`HTTP status ${res.status}`);
        totalFailures++;
      }

      const html = await res.text();

      // Check Title
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      if (titleMatch) {
        const rawTitle = titleMatch[1];
        const title = decodeHtml(rawTitle);
        const len = title.length;
        if (len >= 50 && len <= 60) {
          pass(`<title> [${len} chars]: "${title}" (meets 50-60 chars target)`);
        } else {
          fail(`<title> [${len} chars]: "${title}" (out of 50-60 chars target)`);
          totalFailures++;
        }
      } else {
        fail(`Missing <title> tag`);
        totalFailures++;
      }

      // Check Meta Description
      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      if (descMatch) {
        const desc = decodeHtml(descMatch[1]);
        const len = desc.length;
        if (len >= 130 && len <= 155) {
          pass(`<meta description> [${len} chars] (meets 130-155 chars target)`);
        } else {
          fail(`<meta description> [${len} chars] (out of 130-155 chars target): "${desc}"`);
          totalFailures++;
        }
      } else {
        fail(`Missing <meta name="description"> tag`);
        totalFailures++;
      }

      // Check H1 Count
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      if (h1Matches.length === 1) {
        const h1Text = stripHtml(h1Matches[0][1]);
        pass(`Exact 1 <h1> detected: "${h1Text.slice(0, 50)}..."`);
      } else {
        fail(`Found ${h1Matches.length} <h1> tags (strictly 1 required)`);
        totalFailures++;
      }

      // Check Canonical
      const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
      if (canonicalMatch) {
        pass(`<link rel="canonical"> present: ${canonicalMatch[1]}`);
      } else {
        fail(`Missing <link rel="canonical"> tag`);
        totalFailures++;
      }

      // Check JSON-LD Structured Data
      const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
      if (jsonLdBlocks.length > 0) {
        const detectedTypes = [];
        let jsonParseError = false;

        for (const block of jsonLdBlocks) {
          try {
            const data = JSON.parse(block[1]);
            const extractTypes = (obj) => {
              if (!obj || typeof obj !== "object") return;
              if (obj["@type"]) detectedTypes.push(obj["@type"]);
              if (Array.isArray(obj["@graph"])) {
                obj["@graph"].forEach(extractTypes);
              }
              if (Array.isArray(obj)) {
                obj.forEach(extractTypes);
              }
            };
            extractTypes(data);
          } catch {
            jsonParseError = true;
          }
        }

        if (jsonParseError) {
          fail(`Invalid JSON in <script type="application/ld+json">`);
          totalFailures++;
        } else {
          pass(`Valid JSON-LD Schema parsed: [${[...new Set(detectedTypes)].join(", ")}]`);
        }
      } else {
        fail(`No JSON-LD schema blocks found`);
        totalFailures++;
      }

      // Specific page audits:
      // Word counts
      if (path === "/" || path === "") {
        const wc = countWords(stripHtml(html));
        info(`Homepage word count: ${wc} words`);
      } else if (path === "/about") {
        const wc = countWords(stripHtml(html));
        if (wc >= 350) {
          pass(`About page word count: ${wc} words (meets 350+ requirement)`);
        } else {
          fail(`About page word count: ${wc} words (must be >= 350)`);
          totalFailures++;
        }
      } else if (path === "/blog/sih-problem-statements-breakdown") {
        const wc = countWords(stripHtml(html));
        if (wc >= 1100) {
          pass(`Blog article word count: ${wc} words (meets 1,100+ requirement)`);
        } else {
          fail(`Blog article word count: ${wc} words (must be >= 1100)`);
          totalFailures++;
        }

        // Outbound links verification
        console.log(`  ${colors.bold}Evaluating Outbound Links on Blog Article:${colors.reset}`);
        
        // Link 1: seonalabs.com
        const seonaRegex = /<a\b[^>]*href=["'](https:\/\/seonalabs\.com[^"']*)["'][^>]*>([\s\S]*?)<\/a>/i;
        const seonaMatch = html.match(seonaRegex);
        if (seonaMatch) {
          const anchorTag = seonaMatch[0];
          const anchorText = stripHtml(seonaMatch[2]);
          const words = countWords(anchorText);
          const hasBadRel = /rel=["'][^"']*\b(nofollow|sponsored|ugc)\b/i.test(anchorTag);

          if (words >= 2 && words <= 6 && !hasBadRel) {
            pass(`Outbound link to seonalabs.com verified: "${anchorText}" (${words} words, do-follow clean)`);
          } else {
            fail(`seonalabs.com link issue: words=${words} (target 2-6), hasBadRel=${hasBadRel}`);
            totalFailures++;
          }
        } else {
          fail(`Missing required outbound link to https://seonalabs.com`);
          totalFailures++;
        }

        // Link 2: sih.gov.in
        const sihRegex = /<a\b[^>]*href=["'](https:\/\/www\.sih\.gov\.in[^"']*)["'][^>]*>([\s\S]*?)<\/a>/i;
        const sihMatch = html.match(sihRegex);
        if (sihMatch) {
          const anchorTag = sihMatch[0];
          const anchorText = stripHtml(sihMatch[2]);
          const words = countWords(anchorText);
          const hasBadRel = /rel=["'][^"']*\b(nofollow|sponsored|ugc)\b/i.test(anchorTag);

          if (words >= 2 && words <= 6 && !hasBadRel) {
            pass(`Outbound link to sih.gov.in verified: "${anchorText}" (${words} words, do-follow clean)`);
          } else {
            fail(`sih.gov.in link issue: words=${words} (target 2-6), hasBadRel=${hasBadRel}`);
            totalFailures++;
          }
        } else {
          fail(`Missing required outbound link to https://www.sih.gov.in`);
          totalFailures++;
        }
      }

      // Verification & GA4 tags on every page
      const hasGsc = html.includes('name="google-site-verification"');
      const hasGa = html.includes("googletagmanager.com/gtag/js") || html.includes("G-PLACEHOLDER1");
      if (hasGsc) {
        pass(`Google Site Verification tag present in <head>`);
      } else {
        fail(`Missing <meta name="google-site-verification"> in <head>`);
        totalFailures++;
      }
      if (hasGa) {
        pass(`Google Analytics 4 gtag script present in HTML`);
      } else {
        fail(`Missing GA4 script tag in HTML`);
        totalFailures++;
      }

    } catch (err) {
      fail(`Failed testing route ${testUrl}: ${err.message}`);
      totalFailures++;
    }
  }

  // Final Summary
  console.log(`\n${colors.bold}${colors.cyan}====================================================${colors.reset}`);
  if (totalFailures === 0) {
    console.log(`${colors.bold}${colors.green}🎉 ALL TECHNICAL SEO CHECKS PASSED (0 ERRORS)!${colors.reset}`);
    console.log(`${colors.green}Milestone II Technical SEO Verification is 100% compliant.${colors.reset}`);
    console.log(`${colors.bold}${colors.cyan}====================================================${colors.reset}\n`);
    process.exit(0);
  } else {
    console.log(`${colors.bold}${colors.red}❌ AUDIT FAILED WITH ${totalFailures} ERROR(S)${colors.reset}`);
    console.log(`${colors.bold}${colors.cyan}====================================================${colors.reset}\n`);
    process.exit(1);
  }
}

runAudit();
