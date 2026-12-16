package com.qneruck.momentjournal;

final class VaultEntry72 {
    static void register(com.getcapacitor.BridgeActivity activity) {
        activity.registerPlugin(Vault72Plugin.class);
        activity.registerPlugin(Portable72Plugin.class);
        activity.registerPlugin(Periodic72.class);
    }
}
