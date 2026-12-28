cd /tmp/sk; python3 n.py farby "$1" "$2" || exit 1; python3 n.py dalej ${3:-40} ${4:-1.4}
