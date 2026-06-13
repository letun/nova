<?php

define('SCRIPT_DEBUG', true);

/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'wordpress' );

/** Database username */
define( 'DB_USER', 'wordpress' );

/** Database password */
define( 'DB_PASSWORD', 'wordpress' );

/** Database hostname */
define( 'DB_HOST', 'db' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'Iy-N!`#Gb(sYn16BLnx1h}HzRI@8~++J@K5}7AMo@^KP]H~*NFiRp(>g3Cr(PzMJ' );
define( 'SECURE_AUTH_KEY',  'r-}fIB.9i+c5D$t%L}_Zu3xfn7vG*hpMzhVZ>M|mtA>qnnx#iE+$WE7<[na2_pns' );
define( 'LOGGED_IN_KEY',    '{ fflp54fy]JM3Niu*-}_xJQi=5l;sus*sla*.b6l*Mro{u-bQ^Ar},O(+Qw0*!5' );
define( 'NONCE_KEY',        '2H{$V&N4&+W2p/Im|V4nYVWZ`2tR~2#5P2:*!_!#?lezxJG1i!y!q,Nb*u.AlMk{' );
define( 'AUTH_SALT',        'D;lANNRxAzJSTW:bY}i`criI1?)IuVMQmgT.|N1?a>A$lvOFgN9HTOEy&|}nY3l-' );
define( 'SECURE_AUTH_SALT', 'aRpQC 9g]9:ExVg<cQ7~t8Zk#rC7R;l2no>Y+edwKo@>rdD~PV_k0Y@nUiR59+68' );
define( 'LOGGED_IN_SALT',   'Iz;3@}udf~s8E`0CG#mXaS+<QQuEKEv-QtgyOnH%:Wbk?k#<(B2E6v%:;S(^}Bk`' );
define( 'NONCE_SALT',       'vaJi|N~/{;We8&g/h$Jc5Q.CLAK@P:*-Au)MU.jmis d^s$h}Ibp2r5prbsaZ{3p' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
