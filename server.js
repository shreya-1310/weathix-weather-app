
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PORT = 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
    throw new Error("OPENWEATHER_API_KEY is missing");
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
};

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    // Weather API
    if (req.method === "GET" && url.pathname === "/api/weather") {
        const city = url.searchParams.get("city");

        if (!city?.trim()) {
            res.writeHead(400, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({
                message: "City name is required"
            }));
        }

        try {
            const weatherURL = new URL(
                "https://api.openweathermap.org/data/2.5/weather"
            );

            weatherURL.searchParams.set("q", city.trim());
            weatherURL.searchParams.set("appid", API_KEY);
            weatherURL.searchParams.set("units", "metric");

            const response = await fetch(weatherURL);
            const data = await response.json();

            if (!response.ok) {
                res.writeHead(response.status, {
                    "Content-Type": "application/json"
                });
                return res.end(JSON.stringify({
                    message: data.message || "Weather API request failed"
                }));
            }

            res.writeHead(200, {
                "Content-Type": "application/json"
            });
            return res.end(JSON.stringify(data));

        } catch (error) {
            console.error("Weather request failed:", error);

            res.writeHead(502, {
                "Content-Type": "application/json"
            });
            return res.end(JSON.stringify({
                message: "Unable to retrieve weather data"
            }));
        }
    }

    // Frontend static files
    try {
        const requestedPath = url.pathname === "/"
            ? "index.html"
            : decodeURIComponent(url.pathname.slice(1));

        const filePath = path.resolve(PUBLIC_DIR, requestedPath);

        if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
            res.writeHead(403);
            return res.end("Forbidden");
        }

        const content = await readFile(filePath);
        const extension = path.extname(filePath);

        res.writeHead(200, {
            "Content-Type": MIME_TYPES[extension] || "application/octet-stream"
        });

        return res.end(content);

    } catch {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });
        return res.end("File not found");
    }
});

server.listen(PORT, () => {
    console.log(`Weathix running at http://localhost:${PORT}`);
});
