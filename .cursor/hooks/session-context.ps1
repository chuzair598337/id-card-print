# Reminds the agent to read the project handoff docs at session start.
$ErrorActionPreference = "Stop"
[Console]::InputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$null = [Console]::In.ReadToEnd()

$context = @"
Project handoff: read doc/deferred.md first and do not implement those items. Then read doc/todo.pending.md (highest priority first) and doc/features.md (do not rebuild). main is production for GitHub Pages. Do daily work on development. Card images never leave the browser. The root index.html may be a temporary placeholder.
"@.Trim()

$payload = @{ additional_context = $context } | ConvertTo-Json -Compress
[Console]::Out.WriteLine($payload)
exit 0
