# React Module Federation Example (Vite + React + TypeScript + Tailwind)

This repository demonstrates a **React Module Federation setup** using Vite, TypeScript, and Tailwind CSS. It contains two independent apps:

- **host/** → The host (container) app that loads remote modules at runtime.
- **remote/** → The remote app exposing React components for the host to consume.

This setup allows you to develop multiple apps independently while sharing functionality dynamically.

---

## 📂 Project Structure

```
react-module-federation-app/
├── host/       # Host (container) app
├── remote/     # Remote (micro-frontend) app
└── README.md   # This file
```

Both `host` and `remote` are fully functional React apps with their own `package.json` and `.gitignore`.

---

## 🚀 Getting Started

### 1. Install Dependencies

Open two terminals and run the following commands:

```bash
# Install host dependencies
cd host
npm install

# Install remote dependencies
cd ../remote
npm install
```

---

### 2. Run Development Servers

Start the **remote** first, then the **host**:

```bash
# Terminal 1: start remote
cd remote
npm run dev
```

```bash
# Terminal 2: start host
cd host
npm run dev
```

- **Host:** [http://localhost:5173](http://localhost:5173)
- **Remote:** [http://localhost:5174](http://localhost:5174)

> The host dynamically loads components from the remote during runtime.

---

### 3. Build for Production

```bash
# Build and preview remote
cd remote
npm run build
npm run preview

# Build and preview host
cd ../host
npm run build
npm run preview
```

---

## 🛠 Features

- ✅ Module Federation with React + Vite
- ✅ TypeScript support
- ✅ Tailwind CSS for styling
- ✅ Lazy-loading remote components into host
- ✅ Fully independent apps, can be deployed separately

---

## 💡 Notes & Tips

- Make sure the **remote server is running** before starting the host in development.
- React and ReactDOM are shared as singletons to avoid version conflicts.
- Tailwind CSS is configured **separately in host and remote**, so each app styles its components correctly.
- Ports can be customized in `vite.config.ts` if needed.

---

## 📖 References

- [Vite Module Federation Plugin](https://github.com/originjs/vite-plugin-federation)
- [React Module Federation Example](https://module-federation.github.io/)
- [Tailwind CSS with Vite](https://tailwindcss.com/docs/guides/vite)

