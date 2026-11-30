#!/bin/bash
# usage: engine/make.sh <episode>   e.g. engine/make.sh mo
# Joins the shared toon kit (engine/toon/*.js) with the episode's own props and shots, then builds ../<out>.html
set -e; cd "$(dirname "$0")/.."; EP="${1:?episode folder}"; EP="${EP%/}"
# optional third-party libraries, opt-in per episode: "vendor":["three","ne110"] in episode.json -> engine/vendor/three.min.js, ne110_land.js
VEND=$(python3 -c "import json,sys; d=json.load(open('$EP/episode.json')); m={'three':'three.min.js','ne110':'ne110_land.js'}; print(' '.join('engine/vendor/'+m[v] for v in d.get('vendor',[])))")
cat $VEND engine/toon/*.js $( [ -f "$EP/src/props.js" ] && echo "$EP/src/props.js" ) "$EP/src/shots.js" > "$EP/src/scenes.js"
python3 engine/build_episode.py "$EP" | tail -1
