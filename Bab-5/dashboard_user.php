<?php
session_start();
include 'db_connect.php';

if (!isset($_SESSION['user']) || $_SESSION['role'] != 'warga') {
    header("Location: login.php");
    exit();
}

$pengumuman = mysqli_query($conn, "SELECT * FROM pengumuman ORDER BY tanggal DESC");
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Dashboard Warga</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
    <h1>Selamat Datang, <?php echo $_SESSION['user']; ?>!</h1>
    <p>Website RT 05 / RW 12 – Portal Informasi Warga 🌿</p>
</header>

<main>
    <section class="info-box">
        <h2>📢 Pengumuman Terbaru</h2>
        <?php while($row = mysqli_fetch_assoc($pengumuman)): ?>
        <div class="announce">
            <h3><?php echo $row['judul']; ?></h3>
            <p><?php echo $row['isi']; ?></p>
            <small><?php echo $row['tanggal']; ?></small>
        </div>
        <?php endwhile; ?>
    </section>

    <a href="logout.php" class="btn-primary">Logout</a>
</main>
</body>
</html>
