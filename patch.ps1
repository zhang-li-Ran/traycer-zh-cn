param([ValidateSet('Install','Check','Restore')][string]$Mode='Check',
 [string]$Root)
$ErrorActionPreference='Stop'
if(!$Root){
 $locations=@(
  'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*'
  'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*'
  'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*'
 )
 $installed=Get-ItemProperty -Path $locations -ErrorAction SilentlyContinue |
  Where-Object {$_.DisplayName -eq 'Traycer' -and $_.InstallLocation} |
  ForEach-Object {$_.InstallLocation}
 $candidates=@($installed)+@(
  "$env:LOCALAPPDATA\Programs\Traycer"
  "$env:LOCALAPPDATA\Programs\traycer-clients-desktop"
  "$env:ProgramFiles\Traycer"
 )
 foreach($path in $candidates){
  if($path -and (Test-Path -LiteralPath (Join-Path $path 'Traycer.exe') -PathType Leaf) -and
     (Test-Path -LiteralPath (Join-Path $path 'resources\renderer\index.html') -PathType Leaf)){
   $Root=Join-Path $path 'resources'
   break
  }
 }
 if(!$Root){throw '未找到 Traycer 安装目录，请使用 -Root 指定 resources 目录。'}
}
Write-Host "安装目录 $Root"
function Hash($file){(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash}
$manifest=Get-Content "$PSScriptRoot\patch.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$backup=Join-Path $Root 'traycer-zh-backup-public-v4'
$rows=foreach($item in $manifest.PSObject.Properties){
 $name=$item.Name
 if($name -notmatch '^renderer/(index\.html|assets/[A-Za-z0-9_.-]+\.js)$'){throw '清单路径无效'}
 $file=Join-Path $Root $name
 $saved=Join-Path $backup $name
 $info=$item.Value
 $current=Hash $file
 if($current -notin @($info.original,$info.v3,$info.v4)){throw "文件版本不匹配 $name"}
 if((Test-Path $saved) -and (Hash $saved) -notin @($info.original,$info.v3)){throw "备份校验失败 $name"}
 [pscustomobject]@{File=$file;Saved=$saved;Info=$info;Current=$current;Name=$name}
}
$pending=@($rows | Where-Object {$_.Current -ne $_.Info.v4})
Write-Host "已校验 $($rows.Count) 个文件，其中 $($pending.Count) 个待更新。"
if($Mode -eq 'Check'){return}
if($Mode -eq 'Restore'){
 if(!(Test-Path $backup)){throw '未找到公开版安装时的备份'}
 $pending=@($rows | Where-Object {(Test-Path $_.Saved) -and $_.Current -ne (Hash $_.Saved)})
}
if(!$pending.Count){return}
$stage=Join-Path $Root ('traycer-zh-stage-'+[guid]::NewGuid())
$done=@()
try{
 foreach($row in $pending){
  $target=Join-Path $stage $row.Name
  [IO.Directory]::CreateDirectory((Split-Path $target)) | Out-Null
  $stream=[IO.File]::Open($row.File,'Open','ReadWrite','None')
  $stream.Dispose()
  if($Mode -eq 'Restore'){
   [IO.File]::Copy($row.Saved,$target)
   continue
  }
  if(!(Test-Path $row.Saved)){
   [IO.Directory]::CreateDirectory((Split-Path $row.Saved)) | Out-Null
   [IO.File]::Copy($row.File,$row.Saved)
  }
  $source=[IO.File]::ReadAllBytes($row.File)
  $parts=$row.Info.delta
  if($row.Current -eq $row.Info.v3 -and $row.Info.upgrade){$parts=$row.Info.upgrade}
  $out=[IO.File]::Create($target)
  try{
   foreach($part in $parts){
    if($part -is [string]){
     $data=[Convert]::FromBase64String($part)
     $out.Write($data,0,$data.Length)
    }else{
     $out.Write($source,$part[0],$part[1])
    }
   }
  }finally{$out.Dispose()}
  if((Hash $target) -ne $row.Info.v4){throw "补丁校验失败 $($row.Name)"}
 }
 foreach($row in $pending){
  $target=Join-Path $stage $row.Name
  if((Hash $row.File) -ne $row.Current){throw '安装期间文件发生变化'}
  [IO.File]::Replace($target,$row.File,"$target.bak")
  $done+=$row
 }
}catch{
 foreach($row in $done){
  $target=Join-Path $stage $row.Name
  [IO.File]::Copy("$target.bak",$row.File,$true)
 }
 throw
}
[IO.Directory]::Delete($stage,$true)
Write-Host "操作完成，已处理 $($done.Count) 个文件。"
