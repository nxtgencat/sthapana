// Rebuilds the site icons from the real brand mark, centred on a square with padding so
// the tall flame is not clipped by a browser's circular or squircle crop.
//
//   pnpm icons
//
//   public/favicon-32.png      classic tab icon
//   public/apple-touch-icon.png 180px, on white so iOS does not composite it on black
//   public/icon-192.png        Android home screen
//   public/icon-512.png        PWA install
//   public/site.webmanifest    names and colours for the two above
//
// Sharp is not a dependency here, so the raster work goes through PowerShell and .NET,
// which ship with Windows. Run it after replacing public/media/brand/mark.png.
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'

const SRC = 'public/media/brand/mark.png'

const ps = `
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile((Resolve-Path '${SRC}'))
function New-Icon([int]$size, [string]$path, [bool]$whiteBg) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  if ($whiteBg) { $g.Clear([System.Drawing.Color]::White) } else { $g.Clear([System.Drawing.Color]::Transparent) }

  # Small icons need less padding: at 32px a 10% margin leaves a flame only 26px tall.
  $pad = if ($size -le 48) { 0.02 } elseif ($size -le 200) { 0.07 } else { 0.10 }
  $margin = [Math]::Round($size * $pad)
  $targetH = $size - ($margin * 2)
  $scale = $targetH / $src.Height
  $w = [Math]::Round($src.Width * $scale)
  $x = [Math]::Round(($size - $w) / 2)
  $rect = New-Object System.Drawing.Rectangle($x, $margin, $w, $targetH)
  $g.DrawImage($src, $rect)
  $g.Dispose()
  $bmp.Save((Join-Path (Get-Location) $path), [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

New-Icon 32  'public/favicon-32.png'     $false
New-Icon 180 'public/apple-touch-icon.png' $true
New-Icon 192 'public/icon-192.png'       $false
New-Icon 512 'public/icon-512.png'       $false
$src.Dispose()
Write-Output 'icons drawn'
`

fs.writeFileSync('scripts/.icons.ps1', ps)
try {
  console.log(
    execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/.icons.ps1'], {
      encoding: 'utf8',
    }).trim(),
  )
} finally {
  fs.rmSync('scripts/.icons.ps1', { force: true })
}

// The invented SVG flame that shipped first is gone; these PNGs are the real mark.
fs.rmSync('public/favicon.svg', { force: true })

fs.writeFileSync(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: 'Srishti Artlier',
      short_name: 'Srishti',
      description: 'Divine temple art sculpted for your home.',
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#8E1618',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ) + '\n',
)

for (const f of ['favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  const { size } = fs.statSync(`public/${f}`)
  console.log(`${f}: ${Math.round(size / 1024)} KB`)
}
