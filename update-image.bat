@echo off
if exist "%~dp0images\cxe_face_cream.jpg" (
    copy /Y "%~dp0images\cxe_face_cream.jpg" "%~dp0images\cxe_face_cream.png"
)
if exist "C:\Users\pc\.gemini\antigravity-ide\brain\71bfa0f3-5dde-4b58-9919-42567584bd4b\media__1786027443668.jpg" (
    copy /Y "C:\Users\pc\.gemini\antigravity-ide\brain\71bfa0f3-5dde-4b58-9919-42567584bd4b\media__1786027443668.jpg" "%~dp0images\cxe_face_cream.png"
)
echo Image updated successfully!
pause
