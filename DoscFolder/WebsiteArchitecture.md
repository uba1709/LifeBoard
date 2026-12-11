src/
├── components/
│   ├── layout/          # szkielet aplikacji: Header, Sidebar / Nav, MainLayout
│   │   ├── MainLayout.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx  # lub Navbar.tsx
│   └── ui/              # małe, wielokrotnego użytku elementy: Card, Modal, Badge
├── features/            # główne moduły z opisu LifeBoard
│   ├── dashboard/
│   ├── tasks/
│   ├── habits/
│   ├── calendar/
│   ├── stats/
│   └── settings/        # m.in. tryb jasny/ciemny i kolory motywu
├── hooks/               # np. useLocalStorage
├── types/               # typy TypeScript (Task, Habit, Event, ThemeSettings)
├── utils/               # funkcje pomocnicze (np. formatowanie dat, liczenie postępów)
├── App.tsx
├── main.tsx
└── index.css