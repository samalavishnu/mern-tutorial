function add(x,y){
     return (x*y)
}
let a = add(12,2)
console.log(a)

const b = function greet(){
     console.log("good morning")
}
b()


//arrow function
const c = () => {
    console.log("good after noon")
}
c()


const d = (name) => {
    console.log("good after noon "+name)
}
d(10)

