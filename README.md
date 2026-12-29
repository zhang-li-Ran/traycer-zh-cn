# Traycer 简体中文汉化补丁 V4

适用于 Windows 版 Traycer 1.5.4.0。支持同一构建的英文原版和 V3 兼容修复版。模型名称保留英文，例如 `GPT-6.3-Astra`。

## 安装

1. [下载仓库 ZIP](https://github.com/zhang-li-Ran/traycer-zh-cn/archive/refs/heads/main.zip) 并完整解压。
2. 退出 Traycer 桌面应用，包括系统托盘。
3. 双击 `Check.cmd` 检查版本，再运行 `Install.cmd`。脚本优先读取 Windows 登记的 Traycer 安装位置，再检查 `%LOCALAPPDATA%\Programs\Traycer` 等常见安装目录。自动检测失败时，请在解压目录打开 PowerShell，指定实际路径。

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\patch.ps1 -Mode Install -Root "C:\实际安装目录\Traycer\resources"
   ```

4. 重新打开 Traycer。再次运行检查，显示 0 个待更新文件即表示补丁文件匹配。

## 恢复

退出应用后运行 `Restore.cmd`，自定义路径时使用上述命令并将 `Install` 改为 `Restore`。安装脚本会在资源目录下的 `traycer-zh-backup-public-v4` 保存首次安装前的文件。请保留备份。遇到未知版本时脚本会停止。

## 范围与限制

- 公开版包含增量数据、界面翻译脚本和安装工具。英文原版需更新 114 个文件，V3 需更新 3 个。两种副本均已通过安装、校验和恢复测试。
- 原生托盘、系统弹窗、可编辑指令、代码和部分动态文案仍可能显示英文。部分机译需要润色。
- 本项目为非官方社区汉化。应用更新后需重新核对版本和文件校验值。
