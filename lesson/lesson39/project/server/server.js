import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.join(__dirname, "..");
const users = [{ email: "test@example.com", password: "123456" }];

app.use(cors({ origin: true }));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

function readCookie(req, name) {
  const raw = req.headers.cookie ?? "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

function isValidUser(email, password) {
  return users.some((u) => u.email === email && u.password === password);
}

function sendHome(req, res) {
  if (!readCookie(req, "token")) {
    return res.redirect(303, "/index.html");
  }
  res.sendFile(path.join(projectDir, "home.html"));
}

// 浏览器原生 POST 表单，服务器 303 跳转
app.post("/login", (req, res) => {
  const email = String(req.body?.email ?? "").trim();
  const password = String(req.body?.password ?? "");

  if (!email || !password || !isValidUser(email, password)) {
    return res.redirect(303, "/index.html?error=1");
  }

  res.setHeader(
    "Set-Cookie",
    `token=demo-token-${Date.now()}; HttpOnly; Path=/; SameSite=Lax`,
  );
  res.redirect(303, "/home");
});

app.post("/logout", (req, res) => {
  res.setHeader("Set-Cookie", "token=; HttpOnly; Path=/; Max-Age=0");
  res.redirect(303, "/index.html");
});

app.get("/home", sendHome);
app.get("/home.html", sendHome);

// login.html：fetch + JSON，页面不跳转
app.post("/api/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ message: "email and password required" });
  }

  if (!isValidUser(email, password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    ok: true,
    message: "Login successful",
    token: "demo-token-" + Date.now(),
  });
});

app.use(express.static(projectDir));

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/index.html`);
});
