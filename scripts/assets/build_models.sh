#!/usr/bin/env bash
# Optimise NASA 3D Resources GLBs. usage: build_models.sh RAW_GLB_DIR OUT_DIR
set -u; IN=$1; OUT=$2; T=$(mktemp -d)
opt(){ # src name ratio texsize
  npx gltf-transform optimize "$IN/$1" "$T/$2.glb" --compress meshopt --texture-compress webp --texture-size "$4" --simplify true --simplify-ratio "$3" --simplify-error 0.002 --palette false --join true --instance false >/dev/null 2>"$T/$2.log" && cp "$T/$2.glb" "$OUT/$2.glb" || { echo "FAILED $2"; tail -3 "$T/$2.log"; }
  ls -la "$OUT/$2.glb" 2>/dev/null | awk '{print $5,$9}'
}
opt Voyager_Probe__A_.glb voyager 0.8 1024 & opt cassini.glb cassini 0.5 1024 & opt Parker_Solar_Probe.glb parker 0.8 1024 & wait
opt James_Webb_Space_Telescope__B_.glb jwst 0.6 1024 & opt Hubble_Space_Telescope__A_.glb hubble 0.6 1024 & opt Juno__A_.glb juno 0.3 1024 & wait
opt Rosetta.glb rosetta 0.6 1024 & opt perseverance.glb perseverance 0.4 1024 & opt Apollo_Lunar_Module.glb apollo-lm 0.8 1024 & wait
opt Ingenuity_Mars_Helicopter.glb ingenuity 0.5 1024 & opt Cassiopeia_A_Supernova__C___2025_.glb cassiopeia-a 0.12 512 & opt 1999_RQ36_asteroid.glb bennu 0.6 512 & wait
rm -rf "$T"
