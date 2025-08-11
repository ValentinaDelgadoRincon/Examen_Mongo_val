//Eliminar propiedad available de todos los documentos
db.albums.updateMany({},{$unset:{available:""}})

//Eliminar tag descuento del album M025
db.albums.updateOne({sku:"M025"},{$unset:{"tags.descuento":""}}) 

//Eliminar tags nuevo y popular del album M012
db.albums.updateOne({sku:"M012"},{$unset:{"tags.nuevo":"", "tags.popular":""}}) 

//Eliminar album M043
db.albums.deleteOne({sku:"M043"})

//Eliminar albums con stock 0
db.albums.deleteMany({stock:0})
