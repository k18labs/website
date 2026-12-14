param(
  [string]$EdgePath = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
)

$ErrorActionPreference = 'Stop'
$websiteRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$brandingRoot = Join-Path $websiteRoot 'public\branding'
$outputRoot = Join-Path $websiteRoot 'public\social'
$tempRoot = Join-Path $env:TEMP ('k18-social-cards-' + [guid]::NewGuid().ToString('N'))
$profileRoot = Join-Path $tempRoot 'edge-profile'

if (-not (Test-Path -LiteralPath $EdgePath)) {
  throw "Microsoft Edge was not found at '$EdgePath'. Pass its path with -EdgePath."
}
New-Item -ItemType Directory -Force -Path $outputRoot, $tempRoot | Out-Null

function ConvertTo-FileUrl([string]$Path) {
  $absolute = [System.IO.Path]::GetFullPath($Path).Replace('\', '/')
  return 'file:///' + $absolute
}

function Escape-Html([string]$Value) {
  return [System.Net.WebUtility]::HtmlEncode($Value)
}

function Render-Card([string]$FileName, [string]$Title, [string]$Category, [string]$Summary, [string]$Accent, [string]$IconPath) {
  $safeTitle = Escape-Html $Title
  $safeCategory = Escape-Html $Category
  $safeSummary = Escape-Html $Summary
  $brandUrl = ConvertTo-FileUrl (Join-Path $brandingRoot 'organization\wordmark-on-dark.svg')
  $iconUrl = ConvertTo-FileUrl (Join-Path $brandingRoot $IconPath)
  $htmlPath = Join-Path $tempRoot ($FileName + '.html')
  $imagePath = Join-Path $outputRoot ($FileName + '.png')
  $html = @"
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;background:#09090b;color:#ededf1;font-family:Arial,Helvetica,sans-serif}
.card{width:1200px;height:630px;padding:34px 56px 32px;position:relative;overflow:hidden;background:#09090b}
.top{display:flex;align-items:center;justify-content:space-between;height:76px}.top img{width:270px;height:auto}.tag{font-size:14px;letter-spacing:2px;color:#a1a1aa}
.rule{height:1px;background:#33333b;margin-top:18px}.project{height:310px;display:grid;grid-template-columns:270px 1fr;align-items:center;gap:44px}
.icon{width:220px;height:220px;object-fit:contain;border:1px solid #303038;border-radius:16px;padding:28px;background:#111116}
.eyebrow{margin:0 0 18px;font-size:14px;letter-spacing:2px;color:$Accent}.name{margin:0 0 16px;font-size:68px;line-height:1;letter-spacing:-3px}
.summary{margin:0;max-width:730px;color:#b7b7c0;font-size:28px;line-height:1.35}.bottom{position:absolute;left:56px;right:56px;bottom:34px;display:flex;align-items:center;gap:14px;color:#a1a1aa;font-size:16px}
.bottom:before{content:'';width:44px;height:2px;background:$Accent}.bottom span:last-child{margin-left:auto;color:#ededf1}.accent{position:absolute;left:0;bottom:0;height:5px;width:100%;background:$Accent}
</style></head><body><main class="card"><header class="top"><img src="$brandUrl" alt="K18Labs"><span class="tag">K18LABS / $safeCategory</span></header><div class="rule"></div>
<section class="project"><img class="icon" src="$iconUrl" alt=""><div><p class="eyebrow">$safeCategory / OPEN SYSTEMS</p><h1 class="name">$safeTitle</h1><p class="summary">$safeSummary</p></div></section>
<footer class="bottom"><span>k18.systems</span><span>K18LABS / $safeCategory</span></footer><div class="accent"></div></main></body></html>
"@
  Set-Content -LiteralPath $htmlPath -Value $html -Encoding UTF8
  $arguments = @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=1500',
    "--user-data-dir=$profileRoot", "--screenshot=$imagePath", (ConvertTo-FileUrl $htmlPath)
  )
  $process = Start-Process -FilePath $EdgePath -ArgumentList $arguments -PassThru -Wait -WindowStyle Hidden
  if ($process.ExitCode -ne 0 -or -not (Test-Path -LiteralPath $imagePath)) {
    throw "Failed to render social card '$FileName' (Edge exit code $($process.ExitCode))."
  }
}

$homeHtml = @"
<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;background:#09090b;color:#ededf1;font-family:Arial,Helvetica,sans-serif}
.card{width:1200px;height:630px;padding:36px 56px 28px;position:relative;overflow:hidden;background:#09090b}
.head{height:76px;display:flex;justify-content:space-between;align-items:center}.head img{width:270px;height:auto}.head span{color:#a1a1aa;font-size:14px;letter-spacing:2px}
.rule{height:1px;background:#33333b;margin-top:14px}.copy{margin-top:60px}.eyebrow{margin:0 0 18px;color:#a78bfa;font-size:14px;letter-spacing:2px}
h1{margin:0;font-size:62px;line-height:1.02;letter-spacing:-3px}.intro{margin:18px 0 0;color:#b7b7c0;font-size:24px;line-height:1.4}
.projects{position:absolute;left:56px;right:56px;bottom:56px;display:grid;grid-template-columns:repeat(8,1fr);gap:8px}.project{text-align:center;color:#d9d9df;font-size:14px}
.project img{width:54px;height:54px;display:block;object-fit:contain;margin:0 auto 8px}.footer{position:absolute;left:56px;right:56px;bottom:26px;color:#8d8d98;font-size:13px}
.accent{position:absolute;left:0;bottom:0;height:5px;width:100%;background:linear-gradient(90deg,#4ade80 0 12.5%,#3b82f6 12.5% 37.5%,#f87171 37.5% 50%,#a78bfa 50% 62.5%,#fb923c 62.5% 87.5%,#eab308 87.5%)}
</style></head><body><main class="card"><header class="head"><img src="$(ConvertTo-FileUrl (Join-Path $brandingRoot 'organization\wordmark-on-dark.svg'))" alt="K18Labs"><span>INDEPENDENT SYSTEMS ENGINEERING</span></header><div class="rule"></div>
<section class="copy"><p class="eyebrow">OPEN SYSTEMS / BUILT IN THE OPEN</p><h1>Infrastructure built<br>on better foundations.</h1><p class="intro">Open-source software for secure computation, networking, and modern infrastructure.</p></section>
<div class="projects">
"@
$homeProjects = @(
  @{ Name='atomik'; Icon='atomik'; Accent='#4ADE80' }, @{ Name='vNET'; Icon='vNET'; Accent='#3B82F6' },
  @{ Name='relay'; Icon='relay'; Accent='#2DD4BF' }, @{ Name='memguard'; Icon='memguard'; Accent='#F87171' },
  @{ Name='seal'; Icon='seal'; Accent='#A78BFA' }, @{ Name='k18'; Icon='k18'; Accent='#FB923C' },
  @{ Name='k18-arm'; Icon='k18-arm'; Accent='#FB923C' }, @{ Name='nucleus'; Icon='nucleus'; Accent='#EAB308' }
)
foreach ($product in $homeProjects) {
  $icon = ConvertTo-FileUrl (Join-Path $brandingRoot "products\$($product.Icon)\icon.svg")
  $homeHtml += "<div class=`"project`"><img src=`"$icon`" alt=`"`"><span>$($product.Name)</span></div>"
}
$homeHtml += '</div><footer class="footer">k18.systems</footer><div class="accent"></div></main></body></html>'
$homeHtmlPath = Join-Path $tempRoot 'home.html'
$homeImagePath = Join-Path $outputRoot 'k18labs.png'
Set-Content -LiteralPath $homeHtmlPath -Value $homeHtml -Encoding UTF8
$homeArgs = @('--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--window-size=1200,630','--run-all-compositor-stages-before-draw','--virtual-time-budget=1500',"--user-data-dir=$profileRoot","--screenshot=$homeImagePath",(ConvertTo-FileUrl $homeHtmlPath))
$homeProcess = Start-Process -FilePath $EdgePath -ArgumentList $homeArgs -PassThru -Wait -WindowStyle Hidden
if ($homeProcess.ExitCode -ne 0 -or -not (Test-Path -LiteralPath $homeImagePath)) { throw 'Failed to render the K18Labs home social card.' }

$products = @(
  @{ Slug='atomik'; Name='atomik'; Category='Compute'; Accent='#4ADE80'; Icon='atomik\icon.svg'; Summary='Linux orchestration for native processes, optional OCI containers, and WASI Preview 1 guests.' },
  @{ Slug='vnet'; Name='vNET'; Category='Networking'; Accent='#3B82F6'; Icon='vNET\icon.svg'; Summary='Routed Linux networks with private DNS and default-deny firewall policy.' },
  @{ Slug='relay'; Name='relay'; Category='Networking'; Accent='#2DD4BF'; Icon='relay\icon.svg'; Summary='HTTP/1.1, HTTP/2, and HTTP/3 reverse proxying to configured origins.' },
  @{ Slug='memguard'; Name='memguard'; Category='Security'; Accent='#F87171'; Icon='memguard\icon.svg'; Summary='Native heap hardening and diagnostics for Linux and Windows applications.' },
  @{ Slug='seal'; Name='seal'; Category='Security'; Accent='#A78BFA'; Icon='seal\icon.svg'; Summary='Offline file hashing, encrypted-key signatures, and directory manifests.' },
  @{ Slug='k18'; Name='k18'; Category='Systems'; Accent='#FB923C'; Icon='k18\icon.svg'; Summary='A compact x86-64 system for serving bundled static sites over HTTPS.' },
  @{ Slug='k18-arm'; Name='k18-arm'; Category='Systems'; Accent='#FB923C'; Icon='k18-arm\icon.svg'; Summary='A design-stage AArch64 system port for k18.' },
  @{ Slug='nucleus'; Name='nucleus'; Category='Systems'; Accent='#EAB308'; Icon='nucleus\icon.svg'; Summary='A proposed self-hosted backend platform in the design stage.' }
)
foreach ($product in $products) {
  Render-Card "solution-$($product.Slug)" $product.Name $product.Category $product.Summary $product.Accent "products\$($product.Icon)"
}

Remove-Item -LiteralPath $tempRoot -Recurse -Force
Write-Output "Rendered $($products.Count + 1) 1200x630 social images to $outputRoot"
