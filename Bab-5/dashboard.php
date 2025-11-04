<?php
session_start();
if(!isset($_SESSION['user'])){
    header("Location: login.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Dashboard RT/RW</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Selamat Datang, <?php echo $_SESSION['user']; ?>!</h1>
    </header>

    <main>
        <h2>Informasi Warga RT 05 / RW 12</h2>
        <p>📢 Pengumuman: Kerja bakti diadakan hari Minggu pukul 07.00 pagi.</p>
        <a href="logout.php" class="btn-primary">Keluar</a>
    </main>
</body>
</html>
