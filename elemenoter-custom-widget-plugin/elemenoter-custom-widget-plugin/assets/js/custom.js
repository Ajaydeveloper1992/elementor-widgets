/*
Copyright (c) 2017 
------------------------------------------------------------------


-------------------------------------------------------------------*/

 (function ($) {
	 "use strict";
	 var SP = {
		 initialised: false,
		 version: 1.0,
		 mobile: false,
		 init: function () {

			if(!this.initialised) {
				this.initialised = true;
			} else {
				return;
			}

			/*-------------- SP Functions Calling ---------------------------------------------------
			------------------------------------------------------------------------------------------------*/
			
			this.header();
			this.Wow();
		},
		
		/*-------------- SP Functions definition ---------------------------------------------------
		---------------------------------------------------------------------------------------------------*/

        	// wow animation

        	 header: function(){
						$('.rt_menu_btn').on('click' , function(e){
							$('.rt_menu').toggleClass('show');
							$('.rt_menu_btn').toggleClass('close');
				});
		 },
		 //Wow
        Wow: function() {
            new WOW().init();
        },
		 

		};

	SP.init();
	
	$('.rt_client_slider').owlCarousel({
				autoplayHoverPause:false,
				loop:true,
				margin:10,
				items:3,
				autoplay:true,
				slideSpeed : 200,
				//animateIn:"fadeIn",
				//animateOut:"fadeOut",
				dots:false,
				nav:false,
				//navText:["<img alt='' src='assets/images/arrow-left.png'>","<img alt='' src='assets/images/arrow-right.png'>"],
				responsiveClass:true,
				responsive:{
			0:{
				items:1
			},		
			464:{
				items:1    
			},
			767:{
				items:2
			},
			991:{
				items:2
			}
		}
		 });
		 
		 $('.rt_promise_slider').owlCarousel({
				autoplayHoverPause:false,
				loop:false,
				margin:20,
				items:5,
				autoplay:true,
				slideSpeed : 200,
				//animateIn:"fadeIn",
				//animateOut:"fadeOut",
				dots:false,
				nav:false,
				//navText:["<img alt='' src='assets/images/arrow-left.png'>","<img alt='' src='assets/images/arrow-right.png'>"],
				responsiveClass:true,
				responsive:{
			0:{
				items:1    
			},
			480:{
				items:2
			},
			768:{
				items:3
			},
			991:{
				items:5
			}
		}
		 });
		 
		 
		 $('.rt_saree_slider , .rt_cat1_slider , .rt_cat2_slider').owlCarousel({
				autoplayHoverPause:false,
				loop:true,
				margin:15,
				items:4,
				autoplay:true,
				slideSpeed : 200,
				//animateIn:"fadeIn",
				//animateOut:"fadeOut",
				dots:false,
				nav:true,
				navText:["<img alt='' src='assets/images/arrow-left.png'>","<img alt='' src='assets/images/arrow-right.png'>"],
				responsiveClass:true,
				responsive:{
			0:{
				items:1    
			},
			480:{
				items:2
			},
			768:{
				items:3
			},
			991:{
				items:4
			}
		}
		 });
		 
		 
		 
		// read more Button
		$('.moreless-button').click(function() {
		  $('.moretext').slideToggle();
		  if ($('.moreless-button').text() == "Read more") {
			$(this).text("Read less")
			$('.moreless-button-icon').addClass('up')
		  } else {
			$(this).text("Read more")
			$('.moreless-button-icon').removeClass('up')
		  }
		});
        

	   
}(jQuery));
