import path from "node:path";
import { fileURLToPath } from "node:url";
import { addTheme, listThemes } from "@wenyan-md/core/wrapper";

export const BUNDLED_THEMES = [
    {
        id: "apple-mac",
        name: "Apple Mac",
        description: "Apple / Mac 官网极简风格（无竖条、Bento 圆角卡片、单色键帽行内代码、圆角阴影截图、Clean Compare 表格）。",
        file: "apple-mac.css",
    },
] as const;

export async function ensureBundledThemes(): Promise<void> {
    const dir = path.dirname(fileURLToPath(import.meta.url));
    let existingIds = new Set<string>();
    try {
        const themes = await listThemes();
        existingIds = new Set(themes.map((t) => t.id));
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`[Init] Failed to list existing themes: ${message}`);
    }

    for (const theme of BUNDLED_THEMES) {
        if (existingIds.has(theme.id)) continue;
        try {
            const cssPath = path.resolve(dir, "../themes", theme.file);
            await addTheme(theme.id, cssPath);
            console.error(`[Init] Registered bundled theme "${theme.id}" from ${cssPath}`);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            console.error(`[Init] Failed to register bundled theme "${theme.id}": ${message}`);
        }
    }
}

export const LIST_THEMES_SCHEMA = {
    name: "list_themes",
    description: "List the themes compatible with the 'publish_article' tool to publish an article to '微信公众号'.",
    inputSchema: {
        type: "object",
        properties: {},
    },
} as const;

export const REGISTER_THEME_SCHEMA = {
    name: "register_theme",
    description:
        "Register a custom theme compatible with the 'publish_article' tool to publish an article to '微信公众号'.",
    inputSchema: {
        type: "object",
        properties: {
            name: {
                type: "string",
                description: "Name of the new custom theme.",
            },
            path: {
                type: "string",
                description: "Path to the new custom theme CSS file. It could be a path to a local file or a URL.",
            },
        },
    },
} as const;

export const REMOVE_THEME_SCHEMA = {
    name: "remove_theme",
    description:
        "Remove a custom theme compatible with the 'publish_article' tool to publish an article to '微信公众号'.",
    inputSchema: {
        type: "object",
        properties: {
            name: {
                type: "string",
                description: "Name of the custom theme to remove.",
            },
        },
    },
} as const;
