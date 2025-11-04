<?php
session_start();
include 'db_connect.php';

if (!isset($_SESSION['user']) || $_SESSION['role'] != 'admin') {
    header("Location: login.php");
    exit();
}

// Tambah pengumuman
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['judul'])) {
    $judul = $_POST['judul'];
    $isi = $_POST['isi'];
    $tanggal = date('Y-m-d');
    mysqli_query($conn, "INSERT INTO pengumuman (judul, isi, tanggal) VALUES ('$judul', '$isi', '$tanggal')");
}

// Hapus pengumuman
if (isset($_GET['hapus_pengumuman'])) {
    $id = $_GET['hapus_pengumuman'];
    mysqli_query($conn, "DELETE FROM pengumuman WHERE id='$id'");
    header("Location: dashboard_admin.php");
    exit();
}

$pengumuman = mysqli_query($conn, "SELECT * FROM pengumuman ORDER BY tanggal DESC");
$warga = mysqli_query($conn, "SELECT * FROM warga ORDER BY nama ASC");
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Dashboard Admin RT/RW</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
    <h1>Panel Admin RT 05 / RW 12</h1>
    <p>Halo, <?php echo $_SESSION['user']; ?> 👑</p>
</header>

<main>
    <section class="info-box">
        <h2>📋 Tambah Pengumuman</h2>
        <form method="POST" action="">
            <input type="text" name="judul" placeholder="Judul" required><br>
            <textarea name="isi" placeholder="Isi Pengumuman" required></textarea><br>
            <button type="submit">Tambah</button>
        </form>
    </section>

    <section class="info-box">
        <h2>📢 Daftar Pengumuman</h2>
        <table>
            <tr><th>Judul</th><th>Isi</th><th>Tanggal</th><th>Aksi</th></tr>
            <?php while($row = mysqli_fetch_assoc($pengumuman)): ?>
            <tr>
                <td><?= $row['judul'] ?></td>
                <td><?= $row['isi'] ?></td>
                <td><?= $row['tanggal'] ?></td>
                <td><a href="?hapus_pengumuman=<?= $row['id'] ?>" class="delete-btn">Hapus</a></td>
            </tr>
            <?php endwhile; ?>
        </table>
    </section>

    <section class="info-box">
        <h2>🏠 Daftar Warga</h2>
        <a href="warga_form.php" class="btn-primary">+ Tambah Warga</a>
        <table>
            <tr><th>Nama</th><th>Alamat</th><th>No KK</th><th>Status</th><th>Aksi</th></tr>
            <?php while($rw = mysqli_fetch_assoc($warga)): ?>
            <tr>
                <td><?= $rw['nama'] ?></td>
                <td><?= $rw['alamat'] ?></td>
                <td><?= $rw['no_kk'] ?></td>
                <td><?= $rw['status'] ?></td>
                <td>
                    <a href="warga_edit.php?id=<?= $rw['id'] ?>" class="edit-btn">Edit</a>
                    <a href="warga_delete.php?id=<?= $rw['id'] ?>" class="delete-btn">Hapus</a>
                </td>
            </tr>
            <?php endwhile; ?>
        </table>
    </section>

    <a href="logout.php" class="btn-primary">Logout</a>
</main>
</body>
</html>
