# Asks before a push to main, and blocks commits that include customer scans.
$ErrorActionPreference = "Stop"
[Console]::InputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

function Write-Hook([hashtable]$Body) {
  $json = $Body | ConvertTo-Json -Compress
  [Console]::Out.WriteLine($json)
}

function Allow {
  Write-Hook @{ permission = "allow" }
  exit 0
}

$raw = [Console]::In.ReadToEnd()
if ([string]::IsNullOrWhiteSpace($raw)) { Allow }

try {
  $inputObj = $raw | ConvertFrom-Json
} catch {
  Allow
}

$command = [string]$inputObj.command
if ([string]::IsNullOrWhiteSpace($command)) { Allow }

$isGit = $command -match '(^|[;&|]\s*)git(\.exe)?\s+'
if (-not $isGit) { Allow }

$customerPattern = '\.(png|jpe?g|webp|heic|pdf)\b|card-print-settings.*\.json'
$addsCustomer = $command -match $customerPattern
$isCommit = $command -match '(^|[;&|]\s*)git(\.exe)?\s+commit\b'
$isPush = $command -match '(^|[;&|]\s*)git(\.exe)?\s+push\b'

if ($addsCustomer) {
  Write-Hook @{
    permission = "ask"
    user_message = "This git command names a customer image, PDF, or settings export. Those files must stay out of the repository."
    agent_message = "A hook flagged a customer scan or export in the git command. Do not commit png, jpg, jpeg, webp, heic, pdf, or card-print-settings JSON."
  }
  exit 0
}

if ($isCommit) {
  $staged = ""
  try {
    $staged = (& git diff --cached --name-only 2>$null) -join "`n"
  } catch {
    $staged = ""
  }
  if ($staged -match $customerPattern) {
    Write-Hook @{
      permission = "ask"
      user_message = "Staged files include a customer image, PDF, or settings export. Unstage them before committing."
      agent_message = "git diff --cached lists a customer file. Unstage it and commit only project source."
    }
    exit 0
  }
}

function Test-PushTargetsMain([string]$Text) {
  if ($Text -match '\bmain\b') { return $true }
  $ref = $null
  if ($Text -match '\borigin\s+(\S+)') { $ref = $Matches[1] }
  if ($ref -and $ref -ne "HEAD") { return $false }
  $withoutFlags = $Text -replace '\s+-{1,2}\S+', ''
  if ($ref -eq "HEAD" -or $withoutFlags -match '\bpush(\s+origin)?\s*$') {
    try {
      $branch = (& git rev-parse --abbrev-ref HEAD 2>$null | Select-Object -First 1)
      return ($branch -eq "main")
    } catch {
      return $false
    }
  }
  return $false
}

if ($isPush -and (Test-PushTargetsMain $command)) {
    Write-Hook @{
      permission = "ask"
      user_message = "This push updates main, which is the live GitHub Pages site. Continue only if this change is ready for shops."
      agent_message = "A hook flagged a push to main. Production deploys from that branch. Prefer pushing development unless the owner asked to publish."
    }
    exit 0
}

Allow
