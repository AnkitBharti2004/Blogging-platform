<?php
require_once __DIR__.'/../php/db.php';
require_once __DIR__.'/helpers.php';
$user = current_user();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Blog Platform</title>
  <link rel="stylesheet" href="/blog-platform/assets/css/style.css">
</head>
<body>
<header class="site-header">
  <div class="container">
    <a href="/blog-platform/index.php" class="logo">BlogPlatform</a>
    <nav>
      <a href="/blog-platform/index.php">Home</a>
      <a href="/blog-platform/about.php">About</a>
      <?php if($user): ?>
        <a href="/blog-platform/php/dashboard.php">Dashboard</a>
        <a href="/blog-platform/php/logout.php">Logout (<?=e($user['username'])?>)</a>
      <?php else: ?>
        <a href="/blog-platform/php/login.php">Login</a>
        <a href="/blog-platform/php/register.php">Register</a>
      <?php endif; ?>
    </nav>
  </div>
</header>
<main class="container">
<?php if($msg = flash('success')): ?>
  <div class="flash success"><?=e($msg)?></div>
<?php endif; ?>
<?php if($msg = flash('error')): ?>
  <div class="flash error"><?=e($msg)?></div>
<?php endif; ?>
