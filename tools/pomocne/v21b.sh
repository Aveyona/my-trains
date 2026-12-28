cd /home/claude/my-trains; export GIT_AUTHOR_NAME=Claude GIT_AUTHOR_EMAIL=noreply@anthropic.com GIT_COMMITTER_NAME=Claude GIT_COMMITTER_EMAIL=noreply@anthropic.com; V=$(cat /tmp/ver)
cd /home/claude/my-trains; if grep -rlE "^(<<<<<<<|>>>>>>>)" src includes tools my-trains.php; then echo KONFLIKT-STOP; exit 1; fi; for f in my-trains.php includes/*.php; do php -l $f >/dev/null 2>&1 || { echo "PHP CHYBA $f"; exit 1; }; done
git add -A; git commit -qm "My Trains $V: $1"; git push origin HEAD:main 2>&1 | tail -1
cd ../hedlajner-my; git fetch -q; git reset -q --hard origin/main; tools/sync-my-trains.sh | tail -2; [ -n "$2" ] && python3 $2; git add -A; git commit -qm "My Trains $V: prevzaté z Aveyona/my-trains"; git push origin HEAD:main 2>&1 | tail -1
