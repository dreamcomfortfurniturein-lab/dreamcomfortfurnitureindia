$files = Get-ChildItem -Path 'c:/Users/User/Downloads/dreamcomfortfurnitureindia' -Recurse -File -Include *.tsx,*.ts,*.js,*.json,*.md,*.html
foreach ($file in $files) {
  $content = Get-Content $file.FullName -Raw
  $content = $content.Replace('₹').Replace('•').Replace('–').Replace('—').Replace('‘').Replace('’').Replace('“').Replace('”')
  Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}
