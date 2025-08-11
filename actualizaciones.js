//Agregar a todos los albums avaliable y origin
db.albums.updateMany({},{$set:{available:true, origin:"Importado"}})

//Actualizar M034 su stock a 15
db.albums.updateOne({sku:"M034"},{$inc:{stock:10}})

//Cambiar country de M018 a Colombia
db.albums.updateOne({sku:"M018"},{$set:{"label.country":"Colombia"}})

//Agregar tag oferta a M059
db.albums.updateOne({sku:"M059"},{$push:{tags:"oferta"}})

//Agregar tags nuevo y popular a M012
db.albums.updateOne({sku:"M012"},{$push:{tags:"nuevo"}},{$push:{tags:"popular"}} )

//Agregar tags descuento y outlet a M025
db.albums.updateOne({sku:"M025"},{$push:{tags:"descuento"}},{$push:{tags:"outlet"}})

//cambiar price al titulado Thriller a 80000
db.albums.updateOne({title:"Thriller"},{$set:{price:80000}})

//Renombrar origin a import_type
db.albums.updateMany({},{$rename:{"origin":"import_type"}})

//Cambiar import_type a "nacional" para los albums cuyo sello discografico sea Colombia
db.albums.updateMany({"label.country":"Colombia"},{$rename:{"import_type":"Nacional"}})
