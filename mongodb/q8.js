db.employees.updateMany(
    {},
    {$set:{points:0}}
)


db.employees.updateMany(
    {department:"IT"},
    {$set:{points:5}}
)