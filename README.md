# WORLD TG SHOP — Remotion

Вертикальный новогодний рекламный ролик для WORLD TG SHOP: 1080×1920, 30 fps, 30 секунд.

## Запуск в GitHub Codespaces

```bash
npm install
npm run dev
```

Откройте порт **3000** в Codespaces, затем выберите композицию **WORLD-TG-SHOP**.

## Рендер MP4 вручную

```bash
npm run render
```

Готовый файл: `out/WORLD_TG_SHOP.mp4`.

## Автоматический рендер

GitHub Actions запускает рендер при изменениях в проекте и публикует MP4 как артефакт workflow. Откройте вкладку **Actions**, выберите **Render Remotion video**, затем скачайте артефакт **WORLD-TG-SHOP-MP4** после успешного выполнения.

Композиция использует только встроенные CSS/SVG-элементы и системные emoji, поэтому отдельные изображения и шрифты загружать не требуется.
