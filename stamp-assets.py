#!/usr/bin/env python3
"""Run after changing anything in assets/. Adds ?v=<content hash> to asset links so browsers never reuse an old copy."""
import glob, hashlib, re
for page in glob.glob("**/*.html", recursive=True):
    old = open(page, encoding="utf-8").read()
    new = re.sub(r'((?:src|href)=")(/assets/[^"?]+)(?:\?v=\w+)?"',
                 lambda m: f'{m[1]}{m[2]}?v=' + hashlib.md5(open(m[2][1:], "rb").read()).hexdigest()[:8] + '"', old)
    if new != old:
        open(page, "w", encoding="utf-8").write(new)
        print("updated", page)
