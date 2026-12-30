<?php $_SERVER['HTTP_HOST']='x';require '/tmp/wp/wp-load.php';foreach([2,3,4,5] as $i){if(!get_userdata($i))wp_insert_user(['user_login'=>"q$i",'user_pass'=>'skuska','user_email'=>"q$i@example.com",'display_name'=>"Hráč $i"]);}
global $wpdb;echo json_encode($wpdb->get_col('select ID from wp_users'));
