#!/bin/sh
# full build: measuring pass -> keyed build + capture -> baseline calibration -> final build -> capture -> diff -> gate
cd "$(dirname "$0")/.." || exit 1
rm -f build/measure.json build/calib.json
MEASURE=1 python3 build/build.py >/dev/null && H=100 python3 build/cdp.py tmp.png build/measure.js 2>build/cdp.err | python3 -c "
import json,sys; r=json.load(sys.stdin)['measure.js']; json.dump(r,open('build/measure.json','w'))" || exit 1
KEYS=1 python3 build/build.py >/dev/null && python3 build/cdp.py out1.png build/calib.js 2>>build/cdp.err | python3 -c "
import json,sys; r=json.load(sys.stdin)['calib.js']; json.dump(r,open('build/calib_probe.json','w'))" && python3 build/calib.py || exit 1
python3 build/build.py && python3 build/cdp.py out1.png > build/cdp.json 2>>build/cdp.err && python3 build/diff.py out1.png heat && N=${N:-30} python3 build/geo.py ${T:-0.5}
