<?php
/*
Plugin Name: Custom Widget Plugin
Description: Elementor Widgets
Version: 1.0
Author: Ajay Singh
*/
namespace Elementorfenwoodfarm;

// Security Note: Blocks direct access to the plugin PHP files.
defined( 'ABSPATH' ) || die();

/**
 * Class Plugin
 *
 * Main Plugin class
 *
 * @since 1.0.0
 */
class Widgets {

	/**
	 * Instance
	 *
	 * @since 1.0.0
	 * @access private
	 * @static
	 *
	 * @var Plugin The single instance of the class.
	 */
	private static $instance = null;

	/**
	 * Instance
	 *
	 * Ensures only one instance of the class is loaded or can be loaded.
	 *
	 * @since 1.0.0
	 * @access public
	 *
	 * @return Plugin An instance of the class.
	 */
	public static function instance() {
		if ( is_null( self::$instance ) ) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Include Widgets files
	 *
	 * Load widgets files
	 *
	 * @since 1.0.0
	 * @access private
	 */
	private function include_widgets_files() {
		require_once 'widgets/class-custom.php';
	}

	/**
	 * Register Widgets
	 *
	 * Register new Elementor widgets.
	 *
	 * @since 1.0.0
	 * @access public
	 */
	public function register_widgets() {
		// It's now safe to include Widgets files.
		$this->include_widgets_files();

		// Register the plugin widget classes.
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Abouts());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Testimonials());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Shop_Saree());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Promise());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Header());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_gallery_filter());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Footer());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Categories());
		
		\Elementor\Plugin::instance()->widgets_manager->register_widget_type( new Widgets\Custom_Banner());
		
		
		
		
	
	}
    
	/**
	 *  Plugin class constructor
	 *
	 * Register plugin action hooks and filters
	 *
	 * @since 1.0.0
	 * @access public
	 */
	public function __construct() {
		// Register the widgets.
		add_action( 'elementor/widgets/widgets_registered', array( $this, 'register_widgets' ) );
	}
}
// Instantiate the Widgets class.
Widgets::instance();
