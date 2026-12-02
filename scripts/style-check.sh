#!/bin/bash
# Flags em dashes, curly quotes, and double hyphens used as dashes in prose files.
# Prints file:line:text for each hit. Prints nothing when clean.
perl -CSD -ne 'print "$ARGV:$.: $_" if /[\x{2014}\x{201C}\x{201D}\x{2018}\x{2019}]|(?<![-\w])-{2}(?![-\w])/; close ARGV if eof' "$@"
