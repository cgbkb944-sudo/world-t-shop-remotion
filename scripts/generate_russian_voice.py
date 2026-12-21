import re
from pathlib import Path
import numpy as np
import soundfile as sf
import torch

torch.set_num_threads(2)
text = Path("public/narration.txt").read_text(encoding="utf-8").strip()
model, _ = torch.hub.load(
    repo_or_dir="snakers4/silero-models",
    model="silero_tts",
    language="ru",
    speaker="v4_ru",
    trust_repo=True,
)
# Natural Russian male narrator. Silero runs locally in the GitHub runner.
speaker = "aidar"
sample_rate = 48000

# Split by paragraphs and then sentences to keep inference stable.
paragraphs = [p.strip() for p in re.split(r"\n+", text) if p.strip()]
chunks = []
for paragraph in paragraphs:
    sentences = re.split(r"(?<=[.!?…])\s+", paragraph)
    current = ""
    for sentence in sentences:
        if len(current) + len(sentence) > 230 and current:
            chunks.append(current)
            current = sentence
        else:
            current = (current + " " + sentence).strip()
    if current:
        chunks.append(current)

audio_parts = []
silence = np.zeros(int(sample_rate * 0.34), dtype=np.float32)
for index, chunk in enumerate(chunks):
    wav = model.apply_tts(text=chunk, speaker=speaker, sample_rate=sample_rate)
    audio = wav.detach().cpu().numpy().astype(np.float32).reshape(-1)
    # Gentle head/tail fades prevent clicks between synthesized phrases.
    fade_len = min(int(sample_rate * 0.025), len(audio) // 3)
    if fade_len:
        ramp = np.linspace(0.0, 1.0, fade_len, dtype=np.float32)
        audio[:fade_len] *= ramp
        audio[-fade_len:] *= ramp[::-1]
    audio_parts.append(audio)
    if index != len(chunks) - 1:
        audio_parts.append(silence)

result = np.concatenate(audio_parts)
peak = float(np.max(np.abs(result))) if result.size else 0.0
if peak > 0.96:
    result *= 0.96 / peak
sf.write("public/narration.wav", result, sample_rate, subtype="PCM_16")
print(f"Generated natural Russian narration: {len(result)/sample_rate:.1f} seconds, {len(chunks)} phrases.")
