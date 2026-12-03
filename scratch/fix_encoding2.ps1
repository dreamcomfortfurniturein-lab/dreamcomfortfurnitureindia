$files = Get-ChildItem -Path 'c:/Users/User/Downloads/dreamcomfortfurnitureindia' -Recurse -File -Include *.tsx,*.ts,*.js,*.json,*.md,*.html
foreach ($file in $files) {
  $content = Get-Content $file.FullName -Raw
  $new = $content -replace '₹' -replace '•' -replace '—'
  if ($new -ne $content) {
    Set-Content -Path $file.FullName -Value $new -Encoding UTF8
  }
}
