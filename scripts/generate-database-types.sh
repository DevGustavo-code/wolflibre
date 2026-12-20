#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cli="$repository_root/frontend/node_modules/.bin/supabase"
output="$repository_root/frontend/src/integrations/supabase/database.types.ts"
temporary_file="$(mktemp)"
trap 'rm -f "$temporary_file"' EXIT

if [[ ! -x "$cli" ]]; then
  echo "Supabase CLI not found. Run npm ci in frontend first." >&2
  exit 1
fi

"$cli" gen types --lang=typescript --schema public --workdir "$repository_root" > "$temporary_file"

if [[ ! -s "$temporary_file" ]]; then
  echo "Type generation produced an empty file." >&2
  exit 1
fi

mv "$temporary_file" "$output"
trap - EXIT
echo "Generated $output"

