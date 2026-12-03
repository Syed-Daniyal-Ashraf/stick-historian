#!/usr/bin/env bash
# Two platform versions of ml (Farrukh, 2026-12-03), same code, same sound, same cover:
#   YouTube   = the REAL Mona Lisa photo (ml/plates/monalisa.jpg)   -> The-Mona-Lisa-Theft-YouTube.mp4
#   Instagram = the drawn stick-lady painting (no photo in the build) -> The-Mona-Lisa-Theft-Instagram.mp4
# Usage (from the project root): bash ml/variants.sh [youtube|instagram|both]   (~10 min per version on 2 CPUs)
set -euo pipefail
cd "$(dirname "$0")/.."
WHICH=${1:-both}
render(){ engine/make.sh ml >/dev/null; MBLUR=auto node engine/tools/export.js ml; bash engine/tools/mix.sh ml; }
if [[ $WHICH == youtube || $WHICH == both ]]; then render; mv The-Mona-Lisa-Theft.mp4 The-Mona-Lisa-Theft-YouTube.mp4; fi
if [[ $WHICH == instagram || $WHICH == both ]]; then
  mv ml/plates/monalisa.jpg ml/.monalisa.jpg.off
  trap 'mv ml/.monalisa.jpg.off ml/plates/monalisa.jpg; engine/make.sh ml >/dev/null' EXIT   # always put the photo back
  render; mv The-Mona-Lisa-Theft.mp4 The-Mona-Lisa-Theft-Instagram.mp4
fi
node engine/tools/cover.js ml   # the cover frame (1.6 s, empty wall) is the same in both
