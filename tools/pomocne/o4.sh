cd /tmp; timeout 114 python3 -u ok_run.py n x "$1" ${2:-20} 2>&1 | tail -3
