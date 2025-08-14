<?php
session_start();
require 'config.php';

session_destroy();  // destroy session
echo 'Logged out successfully';
