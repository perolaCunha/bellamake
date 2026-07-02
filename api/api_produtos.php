<?php

header("Content-Type: application/json");

require_once "../db/conexao.php";

$sql = $pdo->query("SELECT * FROM produtos");

$produtos = $sql->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($produtos);

?>