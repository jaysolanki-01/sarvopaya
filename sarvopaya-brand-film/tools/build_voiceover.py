#!/usr/bin/env python3
"""Generates the narration (Kokoro-82M via kokoro-onnx, Apache-2.0), one wav per sentence.
Setup:  pip install kokoro-onnx soundfile
        curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
        curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
Usage:  python3 tools/build_voiceover.py [voice=bm_george] [model_dir=.]"""
import sys, soundfile as sf
from kokoro_onnx import Kokoro
voice=sys.argv[1] if len(sys.argv)>1 else "bm_george"; M=(sys.argv[2] if len(sys.argv)>2 else ".")+"/"
k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin")
S=[("01","The world is changing."),("02","And the way businesses grow is changing with it."),
("03","But disconnected tools, scattered strategies and fragmented systems hold businesses back."),
("04","Imagine bringing everything together into one connected growth ecosystem."),
("05","Where strategy meets creativity, marketing meets technology, and every digital touchpoint has a purpose."),
("06","From digital marketing and performance campaigns, to search visibility, web experiences and business technology."),
("07","Designed to help ambitious businesses move smarter, work better and grow stronger."),
("08","This is Sarvopaya."),("09","Your partner in digital growth."),("10","Sarvopaya."),("11","Automate. Optimize. Growth.")]
for n,t in S:
    a,sr=k.create(t,voice=voice,speed=0.9,lang="en-gb"); sf.write(f"assets/voiceover/vo-{n}.wav",a,sr)
