package com.qneruck.momentjournal;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Arrays;
import javax.crypto.Cipher;

/** One foreground operation, one cryptographic proof, one redemption.
 * The approval key never encrypts a password, backup or journal key. */
final class Approval63 {
    enum Purpose { DISABLE_LOCK, EXPORT, EXPORT_ENCRYPTED, FULL_BACKUP, FULL_BACKUP_ENCRYPTED, BACKUP_CHECK, BACKUP_DECRYPT_LOCAL,
        RESTORE_PREVIEW, CONFIG_PREVIEW, LOCAL_BACKUP, BACKUP_ENCRYPT_COPY, BACKUP_DECRYPT_COPY, BACKUP_PREVIEW, BACKUP_DELETE, RESTORE_COMMIT, DESTINATION_ENCRYPTED, PROTECTION_CHANGE }
    private static final long TTL_MS = 10000;
    private Purpose purpose;
    private String binding;
    private byte[] proof;
    private long issuedAt;

    synchronized String issue(Cipher authenticated, Purpose action, String target, long now) throws Exception {
        clear();
        if (target==null || !target.matches("[0-9a-f]{64}")) throw new IllegalArgumentException("Missing context");
        byte[] nonce = new byte[32];
        new SecureRandom().nextBytes(nonce);
        authenticated.updateAAD(("MomentJournal:approval:v2:" + action.name() + ":" + target).getBytes(StandardCharsets.US_ASCII));
        byte[] result = authenticated.doFinal(nonce);
        if (result.length != 48) throw new IllegalStateException("Invalid approval result");
        StringBuilder token = new StringBuilder(96);
        for (byte value : result) {
            token.append(Character.forDigit((value >>> 4) & 15,16));
            token.append(Character.forDigit(value & 15,16));
        }
        proof = token.toString().getBytes(StandardCharsets.US_ASCII);
        purpose = action;
        binding = target;
        issuedAt = now;
        return token.toString();
    }

    synchronized boolean consume(String action, String token, String target, long now) {
        try {
            return proof != null && now >= issuedAt && now-issuedAt < TTL_MS
                && binding.equals(target) && purpose.name().equals(action) && token != null && token.length() == proof.length
                && MessageDigest.isEqual(proof, token.getBytes(StandardCharsets.US_ASCII));
        } finally {
            clear();
        }
    }

    synchronized void clear() {
        if (proof != null) Arrays.fill(proof, (byte)0);
        proof = null;
        purpose = null;
        binding = null;
        issuedAt = 0;
    }
}
