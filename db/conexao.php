<?php

header("Access-Control-Allow-Origin: *");

try{

    $pdo = new PDO(
        "mysql:host=localhost;dbname=bellamake;charset=utf8",
        "root",
        ""
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);

}catch(PDOException $e){

    die("Erro: ".$e->getMessage());

}

?>