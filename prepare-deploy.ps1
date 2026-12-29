<#
Builds the files to upload. It publishes nothing.
Example:
  powershell -ExecutionPolicy Bypass -File prepare-deploy.ps1 -SiteUrl https://my-site.pages.dev -ApiUrl https://my-api.runasp.net
#>
param(
    [Parameter(Mandatory)][ValidatePattern('^https://[^/\s"<>]+/?$')][string]$SiteUrl,
    [Parameter(Mandatory)][ValidatePattern('^https://[^/\s"<>]+/?$')][string]$ApiUrl
)
$ErrorActionPreference = 'Stop'
$SiteUrl = $SiteUrl.TrimEnd('/')
$ApiUrl = $ApiUrl.TrimEnd('/')
$out = Join-Path $PSScriptRoot 'deploy'
$utf8 = New-Object Text.UTF8Encoding $false

if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory $out | Out-Null

# Site, for Cloudflare Pages
Push-Location "$PSScriptRoot\frontend"
try { npm.cmd run build } finally { Pop-Location }
if ($LASTEXITCODE) { throw 'The site build failed.' }
Copy-Item "$PSScriptRoot\frontend\dist\frontend\browser" "$out\site" -Recurse
$index = "$out\site\index.html"
$html = [IO.File]::ReadAllText($index)
$tag = '<meta name="api-base-url" content(="")?>'
if ($html -notmatch $tag) { throw 'The api-base-url tag is missing from index.html.' }
[IO.File]::WriteAllText($index, ($html -replace $tag, "<meta name=`"api-base-url`" content=`"$ApiUrl`">"), $utf8)

# API, for MonsterASP.NET
dotnet publish "$PSScriptRoot\backend" -c Release -o "$out\api"
if ($LASTEXITCODE) { throw 'The API build failed.' }
Remove-Item "$out\api\appsettings.Development.json" -ErrorAction SilentlyContinue
$settings = [ordered]@{
    ConnectionStrings = @{ Portfolio = 'Data Source=App_Data/portfolio.db' }
    AllowedOrigins    = @($SiteUrl)
    Smtp              = [ordered]@{ Host = 'smtp.gmail.com'; Port = 587; Username = 'shivanshtiwaribbk06@gmail.com'; To = 'shivanshtiwaribbk06@gmail.com' }
} | ConvertTo-Json
[IO.File]::WriteAllText("$out\api\appsettings.Production.json", $settings, $utf8)

Write-Host "`nReady to upload:`n  $out\site  -> Cloudflare Pages ($SiteUrl)`n  $out\api   -> MonsterASP.NET ($ApiUrl)"
Write-Host 'Remember to set Smtp__Password in the MonsterASP.NET control panel.'
