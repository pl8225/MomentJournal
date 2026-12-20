package com.qneruck.momentjournal;

final class VaultEntry72 {
    static void register(com.getcapacitor.BridgeActivity activity) {
        // Keep legacy Android support; hardware key authorization requires API 30.
        if (android.os.Build.VERSION.SDK_INT >= 30) activity.registerPlugin(Vault72Plugin.class);
    }
}
