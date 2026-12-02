// Правит созданный Android-проект: горизонтальный экран, во весь экран, экран не гаснет.
const fs = require('fs');
const path = require('path');

// 1) Манифест: только горизонтальный экран
const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!manifest.includes('screenOrientation')) {
  manifest = manifest.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
}
fs.writeFileSync(manifestPath, manifest);

// 2) MainActivity: скрыть системные панели и не гасить экран
const javaDir = path.join('android', 'app', 'src', 'main', 'java', 'com', 'crazychess', 'game');
fs.mkdirSync(javaDir, { recursive: true });
const java = `package com.crazychess.game;

import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    private void hideBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
`;
fs.writeFileSync(path.join(javaDir, 'MainActivity.java'), java);
console.log('Android project patched');
