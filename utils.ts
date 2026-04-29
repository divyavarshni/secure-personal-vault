@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Deep midnight base */
    --background: 230 35% 5%;
    --foreground: 210 40% 98%;

    --card: 230 30% 8%;
    --card-foreground: 210 40% 98%;

    --popover: 230 40% 7%;
    --popover-foreground: 210 40% 98%;

    /* Neon cyan primary */
    --primary: 188 100% 60%;
    --primary-foreground: 230 40% 8%;
    --primary-glow: 188 100% 70%;

    /* Violet secondary */
    --secondary: 265 80% 60%;
    --secondary-foreground: 210 40% 98%;
    --secondary-glow: 280 90% 70%;

    --muted: 230 25% 14%;
    --muted-foreground: 220 15% 65%;

    --accent: 265 80% 60%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 85% 60%;
    --destructive-foreground: 210 40% 98%;

    --success: 150 80% 55%;
    --warning: 40 95% 60%;

    --border: 230 30% 18%;
    --input: 230 30% 14%;
    --ring: 188 100% 60%;

    --radius: 0.875rem;

    /* Gradients */
    --gradient-primary: linear-gradient(135deg, hsl(188 100% 55%), hsl(265 90% 65%));
    --gradient-aurora: radial-gradient(ellipse at 20% 0%, hsl(188 100% 50% / 0.25), transparent 50%),
                       radial-gradient(ellipse at 80% 100%, hsl(280 90% 60% / 0.25), transparent 50%),
                       radial-gradient(ellipse at 50% 50%, hsl(220 80% 30% / 0.15), transparent 70%);
    --gradient-card: linear-gradient(135deg, hsl(230 35% 10% / 0.8), hsl(230 35% 6% / 0.6));
    --gradient-border: linear-gradient(135deg, hsl(188 100% 60% / 0.5), hsl(265 80% 60% / 0.5));

    /* Shadows */
    --shadow-glow: 0 0 40px hsl(188 100% 60% / 0.35);
    --shadow-violet: 0 0 40px hsl(265 80% 60% / 0.35);
    --shadow-elevated: 0 20px 60px -10px hsl(230 50% 2% / 0.8);
    --shadow-card: 0 8px 32px hsl(230 50% 2% / 0.5);

    /* Glass */
    --glass-bg: hsl(230 30% 10% / 0.5);
    --glass-border: hsl(210 40% 98% / 0.08);

    /* Transitions */
    --transition-smooth: cubic-bezier(0.4, 0, 0.2, 1);
    --transition-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

    --sidebar-background: 230 40% 6%;
    --sidebar-foreground: 220 15% 75%;
    --sidebar-primary: 188 100% 60%;
    --sidebar-primary-foreground: 230 40% 8%;
    --sidebar-accent: 230 35% 12%;
    --sidebar-accent-foreground: 210 40% 98%;
    --sidebar-border: 230 30% 14%;
    --sidebar-ring: 188 100% 60%;
  }
}

@layer base {
  * { @apply border-border; }
  html, body, #root { @apply min-h-screen; }
  body {
    @apply bg-background text-foreground antialiased;
    font-feature-settings: "cv11", "ss01";
    background-image: var(--gradient-aurora);
    background-attachment: fixed;
  }
  ::selection { background: hsl(var(--primary) / 0.3); }
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: hsl(var(--background)); }
  ::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 8px; }
  ::-webkit-scrollbar-thumb:hover { background: hsl(var(--primary) / 0.5); }
}

@layer components {
  .glass {
    background: var(--glass-bg);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid var(--glass-border);
  }
  .glass-card {
    @apply glass rounded-2xl;
    box-shadow: var(--shadow-card);
  }
  .gradient-text {
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .neon-border {
    position: relative;
  }
  .neon-border::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: var(--gradient-border);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
  .glow-primary { box-shadow: var(--shadow-glow); }
  .glow-violet { box-shadow: var(--shadow-violet); }

  .aurora-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.5;
    pointer-events: none;
    animation: float 20s ease-in-out infinite;
  }
}

@layer utilities {
  .bg-gradient-primary { background: var(--gradient-primary); }
  .bg-gradient-aurora { background: var(--gradient-aurora); }
  .transition-smooth { transition: all 0.3s var(--transition-smooth); }
  .transition-spring { transition: all 0.4s var(--transition-spring); }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(40px, -40px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.95); }
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scale-in {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px hsl(var(--primary) / 0.3); }
  50% { box-shadow: 0 0 40px hsl(var(--primary) / 0.6); }
}
