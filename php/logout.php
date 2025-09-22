<?php
require_once __DIR__.'/db.php';
session_destroy();
header('Location: /blog-platform/index.php');
exit;
