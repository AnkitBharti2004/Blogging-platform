<?php
// Debug settings - remove in production
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Include helper files
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/db.php';

// Check if user is logged in
$user = current_user();
if (!$user) {
    // Redirect to login if not logged in
    header('Location: /blog-platform/php/login.php');
    exit;
}

// Include header (navigation, etc.)
include __DIR__ . '/../includes/header.php';
?>

<div class="container">
    <h2>Dashboard</h2>
    <p>Welcome, <?= e($user['username']); ?>!</p>
    
    <p>Your Posts:</p>
    <?php
    // Fetch posts by this user
    $stmt = $pdo->prepare("SELECT id, title, status, published_at FROM posts WHERE user_id = ? ORDER BY created_at DESC");
    $stmt->execute([$user['id']]);
    $myPosts = $stmt->fetchAll();
    ?>
    
    <?php if (count($myPosts) == 0): ?>
        <p>You have not created any posts yet.</p>
    <?php else: ?>
        <ul>
        <?php foreach ($myPosts as $post): ?>
            <li>
                <?= e($post['title']); ?> — <?= e($post['status']); ?>
                (<?php if ($post['published_at']) echo e($post['published_at']); ?>)
                | <a href="/blog-platform/php/edit_post.php?id=<?= e($post['id']); ?>">Edit</a>
                | <a href="/blog-platform/php/view_post.php?id=<?= e($post['id']); ?>">View</a>
            </li>
        <?php endforeach; ?>
        </ul>
    <?php endif; ?>
    
    <p><a href="/blog-platform/php/create_post.php">Create a new post</a></p>
</div>

<?php
// Include footer
include __DIR__ . '/../includes/footer.php';
?>
