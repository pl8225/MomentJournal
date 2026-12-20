# Standalone library pass. No app, Capacitor or Android classes go through this R8 run.
-dontoptimize
-dontobfuscate
-keep class org.bouncycastle.crypto.digests.SHA256Digest { *; }
-keep class org.bouncycastle.crypto.digests.GeneralDigest { *; }
-keep class org.bouncycastle.LICENSE { *; }
