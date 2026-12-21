# Танцевальная чума — Remotion film

Самостоятельный исторический анимационный фильм о танцевальной эпидемии в Страсбурге летом 1518 года.

- 10 минут, 16:9 (1920×1080), 30 fps
- Русская закадровая озвучка
- Оригинальная атмосферная музыкальная подложка
- Историческая реконструкция с пометкой о вымышленных диалогах
- Без брендинга WORLD TG SHOP и без маскотов

## Локальный запуск

```bash
npm install
sudo apt-get install -y espeak-ng ffmpeg
bash scripts/create-audio.sh
npm run render:dancing-plague
```

Результат: `out/DANCING_PLAGUE.mp4`.

## Рендер через GitHub Actions

Откройте Actions → **Render Dancing Plague film** → **Run workflow** на ветке `dancing-plague-film`. После успешного завершения скачайте артефакт **DANCING-PLAGUE-FILM-MP4**.

Скрипт озвучки использует espeak-ng с русским голосом; музыка синтезируется локально через FFmpeg. Все аудиофайлы создаются во время workflow и не требуют ручной загрузки.
