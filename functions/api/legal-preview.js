const SOURCES = {
  "uu-1-2024": "https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024",
  "permenkominfo-5-2020":
    "https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020",
};

function readAttribute(tag, name) {
  const match = new RegExp(
    `\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  ).exec(tag);
  return match ? decodeEntities(match[1] ?? match[2] ?? match[3] ?? "") : null;
}

function decodeEntities(value) {
  return value.replace(
    /&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi,
    (entity, code) => {
      const normalized = code.toLowerCase();
      if (normalized === "amp") return "&";
      if (normalized === "quot") return '"';
      if (normalized === "apos" || normalized === "#39") return "'";
      if (normalized === "lt") return "<";
      if (normalized === "gt") return ">";
      if (normalized === "nbsp") return " ";
      const point = normalized.startsWith("#x")
        ? Number.parseInt(normalized.slice(2), 16)
        : Number.parseInt(normalized.slice(1), 10);
      try {
        return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
      } catch {
        return entity;
      }
    },
  );
}

function findMeta(html, key) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    if (
      readAttribute(tag, "property")?.toLowerCase() === key ||
      readAttribute(tag, "name")?.toLowerCase() === key
    ) {
      return readAttribute(tag, "content");
    }
  }
  return null;
}

function findIcon(html, pageUrl) {
  const baseTag = html.match(/<base\b[^>]*>/i)?.[0];
  const baseHref = baseTag ? readAttribute(baseTag, "href") : null;
  const documentBase = baseHref ? new URL(baseHref, pageUrl) : new URL(pageUrl);

  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = match[0];
    const rel = readAttribute(tag, "rel")?.toLowerCase().split(/\s+/) ?? [];
    const href = readAttribute(tag, "href");
    if (!href || !rel.some((item) => item.includes("icon"))) continue;
    const asset = new URL(href, documentBase);
    if (asset.protocol === "https:" && asset.hostname === "peraturan.bpk.go.id") {
      return asset.href;
    }
  }

  return null;
}

function safeImageUrl(value, pageUrl) {
  if (!value) return null;
  try {
    const asset = new URL(value, pageUrl);
    return asset.protocol === "https:" && asset.hostname === "peraturan.bpk.go.id"
      ? asset.href
      : null;
  } catch {
    return null;
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function onRequestGet({ request }) {
  const requestUrl = new URL(request.url);
  const id = requestUrl.searchParams.get("id");
  const pageUrl = SOURCES[id];

  if (!pageUrl) {
    return json({ error: "Unknown source." }, 404);
  }

  try {
    const response = await fetch(pageUrl, {
      headers: { accept: "text/html,application/xhtml+xml" },
      redirect: "follow",
      cf: { cacheTtl: 3600, cacheEverything: true },
    });

    if (!response.ok) {
      return json({ error: "The official source is unavailable." }, 502);
    }

    const html = await response.text();
    const title =
      findMeta(html, "og:title") ??
      html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ??
      null;
    const description =
      findMeta(html, "og:description") ?? findMeta(html, "description");

    if (!title || !description) {
      return json({ error: "The source metadata could not be read." }, 502);
    }

    return json({
      title,
      description,
      domain: new URL(response.url || pageUrl).hostname,
      image: safeImageUrl(findMeta(html, "og:image"), pageUrl),
      icon: findIcon(html, pageUrl),
    });
  } catch {
    return json({ error: "The official source could not be reached." }, 502);
  }
}
