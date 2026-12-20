import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { BASE_URL } from "@/lib/constants";

const staticPaths = [
	"",
	"/o-nas",
	"/fotovoltaika-pro-rodinne-domy",
	"/fotovoltaika-pro-firmy",
	"/spolecenstvi-vlastniku-jednotek",
	"/nase-instalace",
	"/kontakty",
	"/manualy",
];

function entries(path: string): MetadataRoute.Sitemap {
	const languages: Record<string, string> = Object.fromEntries(
		routing.locales.map((l) => [l, `${BASE_URL}/${l}${path}`]),
	);
	languages["x-default"] = `${BASE_URL}/${routing.defaultLocale}${path}`;

	return routing.locales.map((locale) => ({
		url: `${BASE_URL}/${locale}${path}`,
		alternates: { languages },
	}));
}

export default function sitemap(): MetadataRoute.Sitemap {
	return staticPaths.flatMap(entries);
}
