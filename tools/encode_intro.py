"""Converte a intro do estúdio (render do Blender) para a web, usando o ffmpeg embutido no Blender.

Uso (da raiz do repo):
    "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P tools/encode_intro.py
Gera assets/video/intro.mp4 (H.264+AAC, ~1 MB; o VP9 saiu maior, por isso só MP4) e assets/img/intro-poster.webp.
"""
import bpy, os
from pathlib import Path

ROOT = Path(bpy.path.abspath("//")) if bpy.data.filepath else Path(__file__).resolve().parents[1]
SRC = ROOT.parent / "blender/render/dark/GT_Studio_DarkFantasy_0001-0180.mp4"  # a mesma intro do jogo
OUT = ROOT / "assets/video"; OUT.mkdir(parents=True, exist_ok=True)
POSTER_FRAME = 150  # logo completo, antes do fade para preto

sc = bpy.context.scene
sc.render.fps = 30
ed = sc.sequence_editor_create()
mv = ed.strips.new_movie("v", str(SRC), channel=1, frame_start=1)
ed.strips.new_sound("a", str(SRC), channel=2, frame_start=1)
w, h = mv.elements[0].orig_width, mv.elements[0].orig_height
sc.frame_start, sc.frame_end = 1, mv.frame_final_duration
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100

def encode(name, fmt, codec, acodec):
    s = sc.render
    s.image_settings.media_type = "VIDEO"
    s.image_settings.file_format = "FFMPEG"
    s.ffmpeg.format, s.ffmpeg.codec = fmt, codec
    s.ffmpeg.constant_rate_factor = "MEDIUM"
    s.ffmpeg.ffmpeg_preset = "BEST"
    s.ffmpeg.gopsize = 30
    s.ffmpeg.audio_codec, s.ffmpeg.audio_bitrate, s.ffmpeg.audio_channels = acodec, 96, "STEREO"
    s.use_file_extension = False
    s.filepath = str(OUT / name)
    bpy.ops.render.render(animation=True)
    print("OK", name, os.path.getsize(OUT / name))

encode("intro.mp4", "MPEG4", "H264", "AAC")

sc.render.image_settings.media_type = "IMAGE"
sc.render.image_settings.file_format = "WEBP"
sc.render.image_settings.quality = 85
sc.frame_set(POSTER_FRAME)
sc.render.filepath = str(ROOT / "assets/img/intro-poster.webp")
bpy.ops.render.render(write_still=True)
print("OK poster")
