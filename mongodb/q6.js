db.employees.find({ department: "HR" }, { name: 1 });

db.employees.find({ department: "HR" }, { name: 1, email: 1, salary: 0 });

db.employees.find().sort({ name: -1 });

//db.employees.find({},{id:0,name:1}).sort({name:1}).limit(3)

db.employees.find({}, { name: 1, _id: 0 }).sort({ name: 1 }).limit(3);

db.employees.find({ salary: 3000 });

db.employees.find({ salary: { $gte: 5000 } });

db.employees.find(
  { salary: { $lt: 3000 }, department: "HR" },
  { name: 1, email: 1 },
);

db.employees.find({
  department: {
    $ne: "HR",
  }
});
