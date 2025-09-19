# Stage Planner - Project Structure

```plaintext
src/
├── app/
│   ├── (main)/
│   │   ├── layout.tsx       # Ana düzen
│   │   ├── page.tsx        # Ana sayfa
│   │   └── ticket-sales/   # Bilet satış sayfaları
│   │       └── page.tsx
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global stiller
├── components/
│   ├── common/            # Ortak komponentler
│   │   ├── Header/
│   │   │   ├── index.tsx
│   │   │   └── MainNav.tsx
│   │   └── Footer/
│   │       └── index.tsx
│   ├── ui/               # Temel UI komponentleri
│   │   ├── Button/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── Select/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── NumberInput/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── Input/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── IconButton/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── Divider/
│   │   │   └── index.tsx
│   │   ├── Modal/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── ColorPicker/
│   │   │   └── index.tsx
│   │   ├── Slider/
│   │   │   └── index.tsx
│   │   └── ToggleButton/
│   │       ├── index.tsx
│   │       └── types.ts
│   └── stage/            # Sahne düzenleyici komponentleri
│       ├── StageEditor/
│       │   ├── index.tsx
│       │   ├── TopPanel.tsx
│       │   └── StatusBar.tsx
│       ├── Canvas/
│       │   ├── index.tsx
│       │   ├── CanvasContent.tsx
│       │   ├── GuideLines.tsx
│       │   ├── ZoomControls.tsx
│       │   ├── GridBackground.tsx
│       │   └── Elements/
│       │       ├── Area.tsx
│       │       ├── SeatGroup.tsx
│       │       └── Text.tsx
│       ├── Toolbox/
│       │   ├── index.tsx
│       │   ├── ToolItem.tsx
│       │   ├── types.ts
│       │   └── constants.ts
│       └── Properties/
│           ├── index.tsx
│           ├── CategorySelector/
│           │   ├── index.tsx
│           │   └── CategoryModal.tsx
│           ├── AreaProperties.tsx
│           ├── SeatGroupProperties.tsx
│           ├── TextProperties.tsx
│           ├── LabelInput.tsx
│           ├── PositionControl.tsx
│           └── DirectionToggle.tsx
├── hooks/                # Custom hooks
│   ├── useCanvas.ts
│   ├── useKeyboard.ts
│   ├── useStageOperations.ts
│   └── useToolSelection.ts
├── lib/                 # Yardımcı fonksiyonlar
│   └── utils.ts
├── providers/          # Providers
│   ├── index.tsx
│   └── ThemeProvider.tsx
├── store/             # Redux store
│   ├── index.ts
│   └── slices/
│       ├── stageSlice.ts
│       ├── toolSlice.ts
│       ├── toolPropertiesSlice.ts
│       └── keyboardSlice.ts
└── types/             # Tip tanımlamaları
    └── stage.ts

```

## Önemli Dosyalar ve Sorumlulukları

### Components

- **common/**: Header ve Footer gibi ortak komponentler
- **ui/**: Temel UI komponentleri (Button, Input, Modal vb.)
- **stage/**: Sahne düzenleyici ana komponentleri
  - **StageEditor/**: Ana düzenleyici komponenti
  - **Canvas/**: SVG çizim alanı ve ilgili komponentler
  - **Toolbox/**: Sol taraftaki araç kutusu
  - **Properties/**: Sağ taraftaki özellikler paneli

### Hooks

- **useCanvas**: Canvas etkileşimleri ve çizim mantığı
- **useKeyboard**: Klavye olayları ve kısayol tuşları
- **useStageOperations**: Sahne operasyonları (kopyalama, yapıştırma vb.)
- **useToolSelection**: Araç seçimi ve yönetimi

### Store

- **stageSlice**: Sahne nesneleri ve seçim durumu
- **toolSlice**: Seçili araç durumu
- **toolPropertiesSlice**: Araç özellikleri (aralık, kategori vb.)
- **keyboardSlice**: Klavye durumu (shift, alt vb.)

### Types

- **stage.ts**: Tüm tip tanımlamaları (Point, SvgObject, Properties vb.)

## Veri Akışı

1. Store'da tutulan veriler:
   - Sahne nesneleri (koltuklar, alanlar, metinler)
   - Seçili araç ve nesneler
   - Araç özellikleri
   - Klavye durumu

2. Kullanıcı etkileşimleri:
   - Canvas üzerinde çizim ve düzenleme
   - Toolbox'tan araç seçimi
   - Properties panelinden özellik düzenleme
   - Klavye kısayolları ve modifikasyon tuşları

3. Temel işlemler:
   - Koltuk ekleme ve düzenleme
   - Alan oluşturma
   - Metin ekleme
   - Seçim ve taşıma
   - Kopyalama ve yapıştırma
