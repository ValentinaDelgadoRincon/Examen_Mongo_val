//Mostrar albums con genero Jazz
db.albums.find({genre:"Jazz"})

//Mostrar albums con precio mayor a 50000
db.albums.find({price:{$gt:50000}})

//Mostrar albums que no sean de genero Rock
db.albums.find({genre:{$ne:"Rock"}})

//Mostrar sku, title, y tags de albums con calificacion mayor a 4.5
db.albums.find({sku:1,title:1,tags:1,_id:0}, {rating:{$gt:4.5}})

//Mostrar sku, title, y price de los albums con stock menor a 5
db.albums.find({sku:1,title:1,price:1,_id:0}, {stock:{$lt:5}})

