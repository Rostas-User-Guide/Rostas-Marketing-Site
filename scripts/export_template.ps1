<#
.SYNOPSIS
  Windows (PowerShell 5.1) version of export_template.py, for PCs without Python.

.DESCRIPTION
  raw-export.html is a Claude Design "bundler" page: the real page is a
  JSON-encoded string inside <script type="__bundler/template">, and its
  pictures, fonts and scripts sit in <script type="__bundler/manifest">,
  keyed by an id that the page uses as each file's src.

  This script writes exactly what export_template.py writes, plus two extras
  for swapping screenshots:

    images   saves every picture in the export to a folder, named by id, and
             lists each one's size and the alt text where the page uses it.
    pack -ReplaceImage <id>=<file>
             swaps the picture stored under an existing id, so the page
             itself does not need editing.

  Usage (from the repo root):

    powershell -ExecutionPolicy Bypass -File scripts\export_template.ps1 images raw-export.html export-images
    powershell -ExecutionPolicy Bypass -File scripts\export_template.ps1 extract raw-export.html page.html
    powershell -ExecutionPolicy Bypass -File scripts\export_template.ps1 pack raw-export.html page.html
    powershell -ExecutionPolicy Bypass -File scripts\export_template.ps1 pack raw-export.html page.html -ReplaceImage <id>=new-shots\board.png
    powershell -ExecutionPolicy Bypass -File scripts\export_template.ps1 pack raw-export.html page.html -AddImage <new-uuid>=picture.png

  -AddImage and -ReplaceImage can each be given several times (comma-separated).
  Commit raw-export.html as usual: the GitHub Action does the rest.
#>
param(
  [Parameter(Mandatory = $true, Position = 0)][ValidateSet('extract', 'pack', 'images')][string]$Command,
  [Parameter(Mandatory = $true, Position = 1)][string]$Export,
  [Parameter(Mandatory = $true, Position = 2)][string]$Target,
  [string[]]$AddImage = @(),
  [string[]]$ReplaceImage = @()
)
$ErrorActionPreference = 'Stop'
# "powershell -File" passes "a=x.png,b=y.png" as one string, so split lists here.
$AddImage = @($AddImage | ForEach-Object { $_ -split ',' } | Where-Object { $_ })
$ReplaceImage = @($ReplaceImage | ForEach-Object { $_ -split ',' } | Where-Object { $_ })

$TemplateRe = New-Object Text.RegularExpressions.Regex '(<script type="__bundler/template"[^>]*>)(.*?)(</script>)', 'Singleline'
$ManifestRe = New-Object Text.RegularExpressions.Regex '(<script type="__bundler/manifest"[^>]*>)(\s*\{)', 'Singleline'
$IdRe = '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
$Mime = @{ '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp' }
$Utf8 = New-Object Text.UTF8Encoding $false

function Stop-Script([string]$Message) { [Console]::Error.WriteLine($Message); exit 1 }

function Resolve-AnyPath([string]$Path) {
  if ([IO.Path]::IsPathRooted($Path)) { return $Path }
  return [IO.Path]::GetFullPath((Join-Path (Get-Location).Path $Path))
}

# Python's open(..., encoding="utf-8").read() turns \r\n and \r into \n.
function Read-Text([string]$Path) {
  $t = [IO.File]::ReadAllText((Resolve-AnyPath $Path), $Utf8)
  if ($t.Length -gt 0 -and $t[0] -eq [char]0xFEFF) { $t = $t.Substring(1) }
  return $t.Replace("`r`n", "`n").Replace("`r", "`n")
}
function Write-Text([string]$Path, [string]$Text) { [IO.File]::WriteAllText((Resolve-AnyPath $Path), $Text, $Utf8) }

# Same output as Python json.dumps(s, ensure_ascii=False).replace("</", "</")
function ConvertTo-TemplateJson([string]$s) {
  $body = [Text.RegularExpressions.Regex]::Replace($s, '["\\\x00-\x1f]', {
      param($m)
      switch ([int][char]$m.Value) {
        0x22 { '\"' } 0x5C { '\\' } 0x0A { '\n' } 0x0D { '\r' } 0x09 { '\t' } 0x08 { '\b' } 0x0C { '\f' }
        default { '\u{0:x4}' -f [int][char]$m.Value }
      }
    })
  # Built from char codes: the literal "<", backslash, "u002F" (written this way so editors can't unescape it).
  return ('"' + $body + '"').Replace('</', '<' + [char]92 + 'u002F')
}

# Decodes one JSON string literal (the whole template block).
function ConvertFrom-TemplateJson([string]$json) {
  $j = $json.Trim()
  if ($j.Length -lt 2 -or $j[0] -ne '"' -or $j[$j.Length - 1] -ne '"') { Stop-Script 'The template block is not a single JSON string.' }
  $inner = $j.Substring(1, $j.Length - 2)
  return [Text.RegularExpressions.Regex]::Replace($inner, '\\(u[0-9a-fA-F]{4}|["\\/bfnrt])', {
      param($m)
      $e = $m.Groups[1].Value
      switch -CaseSensitive ($e[0]) {
        'u' { [string][char][Convert]::ToInt32($e.Substring(1), 16) }
        'n' { "`n" } 'r' { "`r" } 't' { "`t" } 'b' { [string][char]8 } 'f' { [string][char]12 }
        default { $e }
      }
    })
}

function Get-Template([string]$data) {
  $m = $TemplateRe.Match($data)
  if (-not $m.Success) { Stop-Script 'No __bundler/template block found.' }
  return $m
}

function Invoke-Extract {
  $data = Read-Text $Export
  $m = Get-Template $data
  $page = ConvertFrom-TemplateJson $m.Groups[2].Value
  if ((ConvertTo-TemplateJson $page) -ne $m.Groups[2].Value.Trim()) { Stop-Script "The template doesn't round-trip exactly; not safe to edit this way." }
  Write-Text $Target $page
  '{0} written ({1:N0} characters).' -f $Target, $page.Length
}

function Split-Spec([string]$spec, [string]$flag) {
  $i = $spec.IndexOf('=')
  if ($i -lt 1) { Stop-Script "$flag wants id=picture.png (got '$spec')." }
  $id = $spec.Substring(0, $i); $path = $spec.Substring($i + 1)
  $ext = [IO.Path]::GetExtension($path).ToLower()
  if ($id -notmatch $IdRe -or -not $Mime.ContainsKey($ext)) { Stop-Script "$flag wants id=picture.png (got '$spec')." }
  if (-not (Test-Path -LiteralPath $path)) { Stop-Script "$path not found." }
  return @{ Id = $id; Path = $path; Mime = $Mime[$ext]; B64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-AnyPath $path))) }
}

function Invoke-Pack {
  $data = Read-Text $Export
  $page = Read-Text $Target
  if (-not $page.TrimEnd().EndsWith('</html>')) { Stop-Script "The edited page doesn't end with </html>; nothing written." }
  $m = Get-Template $data
  $data = $data.Substring(0, $m.Groups[2].Index) + "`n" + (ConvertTo-TemplateJson $page) + "`n  " + $data.Substring($m.Groups[2].Index + $m.Groups[2].Length)

  foreach ($spec in $AddImage) {
    $img = Split-Spec $spec '-AddImage'
    if ($data.Contains('"' + $img.Id + '"')) { Stop-Script "$($img.Id) is already in the export; pick a new id (or use -ReplaceImage)." }
    if (-not $page.Contains($img.Id)) { Stop-Script "$($img.Id) isn't used anywhere in the page." }
    $entry = '"{0}": {{"mime": "{1}", "compressed": false, "data": "{2}"}}' -f $img.Id, $img.Mime, $img.B64
    $mm = $ManifestRe.Match($data)
    if (-not $mm.Success) { Stop-Script 'No __bundler/manifest block found.' }
    $at = $mm.Groups[2].Index + $mm.Groups[2].Length
    $data = $data.Substring(0, $at) + $entry + ',' + $data.Substring($at)
  }

  foreach ($spec in $ReplaceImage) {
    $img = Split-Spec $spec '-ReplaceImage'
    $re = New-Object Text.RegularExpressions.Regex ('"' + $img.Id + '"\s*:\s*\{[^{}]*\}')
    $found = $re.Matches($data)
    if ($found.Count -ne 1) { Stop-Script "$($img.Id) should appear once in the manifest (found $($found.Count))." }
    if ($found[0].Value -notmatch '"mime"\s*:\s*"image/') { Stop-Script "$($img.Id) is not a picture." }
    $entry = '"{0}":{{"mime":"{1}","compressed":false,"data":"{2}"}}' -f $img.Id, $img.Mime, $img.B64
    $data = $data.Substring(0, $found[0].Index) + $entry + $data.Substring($found[0].Index + $found[0].Length)
  }

  Write-Text $Export $data
  # Read it back the way the browser will.
  $check = ConvertFrom-TemplateJson (Get-Template (Read-Text $Export)).Groups[2].Value
  if ($check -ne $page) { Stop-Script 'Template did not read back identically.' }
  $n = $AddImage.Count + $ReplaceImage.Count
  "Packed $Target into $Export" + $(if ($n) { " with $($AddImage.Count) new and $($ReplaceImage.Count) replaced picture(s)." } else { '.' })
}

function Invoke-Images {
  Add-Type -AssemblyName System.Drawing
  $data = Read-Text $Export
  $page = ConvertFrom-TemplateJson (Get-Template $data).Groups[2].Value
  $out = Resolve-AnyPath $Target
  New-Item -ItemType Directory -Force $out | Out-Null
  $entries = [Text.RegularExpressions.Regex]::Matches($data, '"([0-9a-f-]{36})"\s*:\s*\{([^{}]*"mime"\s*:\s*"image/[^{}]*)\}')
  foreach ($e in $entries) {
    $id = $e.Groups[1].Value; $body = $e.Groups[2].Value
    $mime = [regex]::Match($body, '"mime"\s*:\s*"([^"]+)"').Groups[1].Value
    $bytes = [Convert]::FromBase64String([regex]::Match($body, '"data"\s*:\s*"([^"]*)"').Groups[1].Value)
    if ($body -match '"compressed"\s*:\s*true') {
      $gz = New-Object IO.Compression.GZipStream((New-Object IO.MemoryStream(, $bytes)), [IO.Compression.CompressionMode]::Decompress)
      $ms = New-Object IO.MemoryStream; $gz.CopyTo($ms); $bytes = $ms.ToArray()
    }
    $ext = @{ 'image/png' = '.png'; 'image/jpeg' = '.jpg'; 'image/webp' = '.webp'; 'image/svg+xml' = '.svg' }[$mime]
    if (-not $ext) { $ext = '.bin' }
    $file = Join-Path $out ($id + $ext)
    [IO.File]::WriteAllBytes($file, $bytes)
    $size = '?'
    try { $im = [Drawing.Image]::FromFile($file); $size = "$($im.Width)x$($im.Height)"; $im.Dispose() } catch {}
    $alts = [regex]::Matches($page, '<img[^>]*' + $id + '[^>]*>') | ForEach-Object { [regex]::Match($_.Value, 'alt="([^"]*)"').Groups[1].Value } | Select-Object -Unique
    $uses = ([regex]::Matches($page, $id)).Count
    [pscustomobject]@{ Id = $id; Size = $size; Uses = $uses; Alt = ($alts -join ' | ') }
  }
}

switch ($Command) {
  'extract' { Invoke-Extract }
  'pack' { Invoke-Pack }
  'images' { Invoke-Images | Format-Table -AutoSize -Wrap | Out-String -Width 220 }
}
