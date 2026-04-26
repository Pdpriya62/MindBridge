-- Update all existing users to use password "password123"
-- Login with any of these emails and password "password123"

UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIj2o8oN9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu'
WHERE email = 'patient.ravi@gmail.com';

UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIj2o8oN9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu'
WHERE email = 'patient.ananya@gmail.com';

UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIj2o8oN9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu'
WHERE email = 'dr.arjun@mindbridge.com';

UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIj2o8oN9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu'
WHERE email = 'dr.priya@mindbridge.com';

UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIj2o8oN9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu'
WHERE email = 'admin@mindbridge.com';