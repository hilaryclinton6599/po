<?php
// JWT Token Handler
class JWT {
    private static $secret_key = 'your-secret-key-change-this-in-production'; // Change this!
    private static $algorithm = 'HS256';
    private static $expiration = 86400; // 24 hours
    
    public static function encode($payload) {
        $header = [
            'alg' => self::$algorithm,
            'typ' => 'JWT'
        ];
        
        $payload['iat'] = time();
        $payload['exp'] = time() + self::$expiration;
        
        $header_encoded = self::base64url_encode(json_encode($header));
        $payload_encoded = self::base64url_encode(json_encode($payload));
        
        $signature = hash_hmac(
            'sha256',
            $header_encoded . '.' . $payload_encoded,
            self::$secret_key,
            true
        );
        $signature_encoded = self::base64url_encode($signature);
        
        return $header_encoded . '.' . $payload_encoded . '.' . $signature_encoded;
    }
    
    public static function decode($token) {
        $parts = explode('.', $token);
        
        if (count($parts) !== 3) {
            return null;
        }
        
        $header = json_decode(self::base64url_decode($parts[0]), true);
        $payload = json_decode(self::base64url_decode($parts[1]), true);
        $signature = $parts[2];
        
        $valid_signature = hash_hmac(
            'sha256',
            $parts[0] . '.' . $parts[1],
            self::$secret_key,
            true
        );
        $valid_signature_encoded = self::base64url_encode($valid_signature);
        
        if ($signature !== $valid_signature_encoded) {
            return null;
        }
        
        if (isset($payload['exp']) && $payload['exp'] < time()) {
            return null;
        }
        
        return $payload;
    }
    
    private static function base64url_encode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }
    
    private static function base64url_decode($data) {
        return base64_decode(strtr($data, '-_', '+/') . str_repeat('=', 4 - strlen($data) % 4));
    }
}
?>