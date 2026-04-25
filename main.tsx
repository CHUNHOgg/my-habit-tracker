@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Noto Sans TC", ui-sans-serif, system-ui, sans-serif;
}

.cute-card {
  border-radius: 24px;
/*  border: 2px solid #F1F5F9;  slate-100 */
}

.habit-dot {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.habit-dot:active {
  transform: scale(1.1);
}
